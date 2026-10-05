"""Apache Guacamole integration.

Guacamole is a clientless remote-desktop gateway: it turns RDP, VNC and SSH
sessions into a web page, so any browser (including a phone) can view and
operate a computer with nothing installed.  This module keeps one Guacamole
connection per (device, protocol) in sync with the hub's inventory.

Credentials for the target computers are never stored by the hub; Guacamole
prompts for them when a session starts.
"""

import base64
import json
import urllib.error
import urllib.parse
import urllib.request
from typing import Dict, List, Optional, Tuple

# protocol -> (service name reported by the scanner, default port)
PROTOCOLS = {
    "rdp": ("rdp", 3389),
    "vnc": ("vnc", 5900),
    "ssh": ("ssh", 22),
}

NAME_PREFIX = "[hub] "


class GuacError(Exception):
    pass


def client_link(base_url: str, identifier: str, data_source: str) -> str:
    """URL that opens a connection straight into Guacamole's client view."""
    raw = "%s\0c\0%s" % (identifier, data_source)
    token = base64.b64encode(raw.encode()).decode().rstrip("=")
    return "%s/#/client/%s" % (base_url.rstrip("/"), token)


def connection_specs(device: Dict) -> List[Tuple[str, str, Dict[str, str]]]:
    """(protocol, connection name, parameters) for each protocol the device offers."""
    specs = []
    label = device.get("nickname") or device.get("name") or device["ip"]
    open_ports = set(device.get("ports", []))
    for proto, (service, default_port) in PROTOCOLS.items():
        if service not in device.get("services", []):
            continue
        port = default_port
        if proto == "vnc":
            vnc_ports = [p for p in open_ports if 5900 <= p <= 5999]
            port = min(vnc_ports) if vnc_ports else default_port
        params = {"hostname": device["ip"], "port": str(port)}
        if proto == "rdp":
            params.update({
                "security": "any",
                "ignore-cert": "true",
                "resize-method": "display-update",
                "enable-font-smoothing": "true",
                "server-layout": device.get("keyboard_layout") or "en-us-qwerty",
            })
        elif proto == "vnc":
            params.update({"color-depth": "24", "cursor": "local"})
        elif proto == "ssh":
            if device.get("ssh_user"):
                params["username"] = device["ssh_user"]
            params.update({"color-scheme": "gray-black", "font-size": "11"})
        specs.append((proto, "%s%s (%s)" % (NAME_PREFIX, label, proto.upper()), params))
    return specs


class Guacamole:
    def __init__(self, url: str, username: str, password: str, timeout: float = 10):
        self.url = url.rstrip("/")
        self.username = username
        self.password = password
        self.timeout = timeout
        self.token: Optional[str] = None
        self.data_source: Optional[str] = None

    # -- HTTP helpers ------------------------------------------------------

    def _request(self, method: str, path: str, body=None, form=False):
        url = self.url + path
        if self.token:
            url += ("&" if "?" in url else "?") + "token=" + urllib.parse.quote(self.token)
        headers = {}
        data = None
        if body is not None:
            if form:
                data = urllib.parse.urlencode(body).encode()
                headers["Content-Type"] = "application/x-www-form-urlencoded"
            else:
                data = json.dumps(body).encode()
                headers["Content-Type"] = "application/json"
        req = urllib.request.Request(url, data=data, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                raw = resp.read()
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode(errors="replace")[:300]
            raise GuacError("Guacamole %s %s -> HTTP %s %s" % (method, path, exc.code, detail))
        except (urllib.error.URLError, OSError) as exc:
            raise GuacError("Cannot reach Guacamole at %s: %s" % (self.url, exc))
        return json.loads(raw) if raw.strip() else None

    def login(self) -> None:
        self.token = None
        res = self._request("POST", "/api/tokens",
                            {"username": self.username, "password": self.password}, form=True)
        self.token = res["authToken"]
        self.data_source = res["dataSource"]

    def logout(self) -> None:
        if self.token:
            try:
                self._request("DELETE", "/api/tokens/" + urllib.parse.quote(self.token))
            except GuacError:
                pass
            self.token = None

    # -- Connections -------------------------------------------------------

    def _conn_path(self, suffix: str = "") -> str:
        return "/api/session/data/%s/connections%s" % (
            urllib.parse.quote(self.data_source or ""), suffix)

    def list_connections(self) -> Dict[str, Dict]:
        return self._request("GET", self._conn_path()) or {}

    def upsert(self, name: str, protocol: str, params: Dict[str, str],
               existing: Dict[str, Dict]) -> str:
        body = {
            "parentIdentifier": "ROOT",
            "name": name,
            "protocol": protocol,
            "parameters": params,
            "attributes": {"max-connections": "", "max-connections-per-user": ""},
        }
        for ident, conn in existing.items():
            if conn.get("name") == name:
                body["identifier"] = ident
                self._request("PUT", self._conn_path("/" + urllib.parse.quote(ident)), body)
                return ident
        created = self._request("POST", self._conn_path(), body)
        return created["identifier"]

    def sync(self, devices: List[Dict], prune: bool = True) -> Dict[str, Dict[str, str]]:
        """Create/update connections for all devices.

        Returns {device_id: {protocol: client_link}}.  Connections this hub
        created earlier for devices that no longer offer the service are
        removed when `prune` is set; connections made by hand are untouched.
        """
        self.login()
        try:
            existing = self.list_connections()
            links: Dict[str, Dict[str, str]] = {}
            wanted = set()
            for dev in devices:
                if dev.get("hidden"):
                    continue
                for proto, name, params in connection_specs(dev):
                    ident = self.upsert(name, proto, params, existing)
                    existing[ident] = {"name": name}
                    wanted.add(ident)
                    links.setdefault(dev["id"], {})[proto] = client_link(
                        self.url, ident, self.data_source or "")
            if prune:
                for ident, conn in list(existing.items()):
                    if conn.get("name", "").startswith(NAME_PREFIX) and ident not in wanted:
                        self._request("DELETE", self._conn_path("/" + urllib.parse.quote(ident)))
            return links
        finally:
            self.logout()
