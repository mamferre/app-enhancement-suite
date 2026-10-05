#!/usr/bin/env python3
"""Home Network Hub: a small web dashboard for every computer at home.

Run it on one always-on computer at home, then open http://<that-ip>:8765
from your phone.  It scans the network, lists every device with the remote
access it offers, and gives one-tap buttons to view and control each one.

    python hub.py                    # start (prints the password on first run)
    python hub.py --set-password     # change the dashboard password
"""

import argparse
import getpass
import hashlib
import hmac
import ipaddress
import json
import mimetypes
import os
import re
import secrets
import socket
import sys
import threading
import time
import urllib.parse
from http import cookies
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Dict, List, Optional

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import guac  # noqa: E402
import scanner  # noqa: E402

STATIC_DIR = os.path.join(HERE, "static")
DEFAULT_DATA_DIR = os.path.join(HERE, "..", "data")
SESSION_DAYS = 30
EDITABLE_FIELDS = {
    "nickname": str, "notes": str, "ssh_user": str, "kind_override": str,
    "hidden": bool, "favorite": bool, "keyboard_layout": str,
}
KINDS = {"windows", "mac", "linux", "server", "phone", "printer", "router",
         "appliance", "unknown"}

mimetypes.add_type("application/manifest+json", ".webmanifest")
mimetypes.add_type("image/svg+xml", ".svg")


# --------------------------------------------------------------------------
# Storage
# --------------------------------------------------------------------------

def _write_json(path: str, data) -> None:
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2, sort_keys=True)
    try:
        os.chmod(tmp, 0o600)
    except OSError:
        pass
    os.replace(tmp, path)


def _read_json(path: str, default):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return default


def hash_password(password: str, salt: Optional[str] = None) -> Dict[str, str]:
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 200_000)
    return {"salt": salt, "hash": digest.hex()}


def check_password(password: str, stored: Dict[str, str]) -> bool:
    if not stored.get("salt") or not stored.get("hash"):
        return False
    return hmac.compare_digest(hash_password(password, stored["salt"])["hash"], stored["hash"])


def device_id(mac: Optional[str], ip: str) -> str:
    return "mac-" + mac.replace(":", "") if mac else "ip-" + ip.replace(".", "-")


def merge_inventory(old: Dict, result: Dict, now: Optional[int] = None) -> Dict:
    """Fold a scan result into the saved inventory.

    Devices are matched by MAC address (stable across DHCP lease changes),
    falling back to IP for devices whose MAC is unknown.  User-entered fields
    (nickname, notes, ...) are always kept; devices that did not answer are
    kept but marked offline.
    """
    now = now or int(time.time())
    devices = {d["id"]: d for d in old.get("devices", [])}
    by_ip = {d["ip"]: d["id"] for d in devices.values()}
    seen = set()
    for found in result["devices"]:
        did = device_id(found.get("mac"), found["ip"])
        if did not in devices and not found.get("mac") and found["ip"] in by_ip:
            did = by_ip[found["ip"]]
        if did not in devices and found.get("mac"):
            # A device first seen without a MAC (e.g. the hub itself) and now
            # identified: carry its user fields across.
            legacy = device_id(None, found["ip"])
            if legacy in devices:
                devices[did] = devices.pop(legacy)
                devices[did]["id"] = did
        dev = devices.setdefault(did, {"id": did, "first_seen": now})
        user = {k: dev[k] for k in EDITABLE_FIELDS if k in dev}
        dev.update(found)
        dev.update(user)
        if dev.get("kind_override"):
            dev["kind"] = dev["kind_override"]
        dev["online"] = True
        dev["last_seen"] = now
        seen.add(did)
    for did, dev in devices.items():
        if did not in seen:
            dev["online"] = False
    return {
        "cidr": result.get("cidr"),
        "gateway": result.get("gateway"),
        "self_ip": result.get("self_ip"),
        "scanned_at": result.get("scanned_at", now),
        "duration_s": result.get("duration_s"),
        "devices": sorted(devices.values(), key=lambda d: (
            not d.get("favorite"), _ip_key(d.get("ip", "")))),
    }


def _ip_key(ip: str):
    try:
        return int(ipaddress.IPv4Address(ip))
    except ValueError:
        return 0


class Store:
    """Config, inventory and sessions, persisted as JSON under data/."""

    def __init__(self, data_dir: str):
        self.dir = os.path.abspath(data_dir)
        os.makedirs(self.dir, exist_ok=True)
        self.lock = threading.RLock()
        self.config_path = os.path.join(self.dir, "config.json")
        self.inventory_path = os.path.join(self.dir, "inventory.json")
        self.sessions_path = os.path.join(self.dir, "sessions.json")
        self.config = _read_json(self.config_path, {})
        self.inventory = _read_json(self.inventory_path, {"devices": []})
        self.sessions: Dict[str, float] = _read_json(self.sessions_path, {})
        self.config.setdefault("port", 8765)
        self.config.setdefault("scan_interval_min", 15)
        self.config.setdefault("cidr", "")
        self.config.setdefault("guacamole", {"url": "", "username": "", "password": ""})
        self.config.setdefault("guac_links", {})

    def save_config(self) -> None:
        with self.lock:
            _write_json(self.config_path, self.config)

    def save_inventory(self) -> None:
        with self.lock:
            _write_json(self.inventory_path, self.inventory)

    def new_session(self) -> str:
        token = secrets.token_urlsafe(32)
        with self.lock:
            now = time.time()
            self.sessions = {t: exp for t, exp in self.sessions.items() if exp > now}
            self.sessions[_token_key(token)] = now + SESSION_DAYS * 86400
            _write_json(self.sessions_path, self.sessions)
        return token

    def valid_session(self, token: Optional[str]) -> bool:
        if not token:
            return False
        with self.lock:
            exp = self.sessions.get(_token_key(token))
        return bool(exp and exp > time.time())

    def end_session(self, token: Optional[str]) -> None:
        if token:
            with self.lock:
                self.sessions.pop(_token_key(token), None)
                _write_json(self.sessions_path, self.sessions)

    def find(self, did: str) -> Optional[Dict]:
        for dev in self.inventory.get("devices", []):
            if dev["id"] == did:
                return dev
        return None


def _token_key(token: str) -> str:
    # Only a hash of each session token is written to disk.
    return hashlib.sha256(token.encode()).hexdigest()


# --------------------------------------------------------------------------
# Actions
# --------------------------------------------------------------------------

def magic_packet(mac: str) -> bytes:
    raw = bytes.fromhex(mac.replace(":", "").replace("-", ""))
    if len(raw) != 6:
        raise ValueError("bad MAC address")
    return b"\xff" * 6 + raw * 16


def wake_on_lan(mac: str, ip: Optional[str] = None, cidr: Optional[str] = None) -> None:
    packet = magic_packet(mac)
    targets = {"255.255.255.255"}
    if cidr:
        targets.add(str(ipaddress.IPv4Network(cidr, strict=False).broadcast_address))
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.setsockopt(socket.SOL_SOCKET, socket.SO_BROADCAST, 1)
    try:
        for target in targets:
            for port in (9, 7):
                try:
                    s.sendto(packet, (target, port))
                except OSError:
                    pass
    finally:
        s.close()


def rdp_file(dev: Dict) -> str:
    port = 3389
    lines = [
        "full address:s:%s:%d" % (dev["ip"], port),
        "prompt for credentials:i:1",
        "screen mode id:i:2",
        "smart sizing:i:1",
        "dynamic resolution:i:1",
        "audiomode:i:0",
        "redirectclipboard:i:1",
        "autoreconnection enabled:i:1",
    ]
    return "\r\n".join(lines) + "\r\n"


def app_links(dev: Dict) -> Dict[str, str]:
    """Deep links that open native remote-access apps on the phone."""
    links = {}
    svc = set(dev.get("services", []))
    ip = dev["ip"]
    if "rdp" in svc:
        links["rdp"] = "rdp://full%%20address=s:%s:3389" % ip
    if "vnc" in svc:
        vnc_ports = [p for p in dev.get("ports", []) if 5900 <= p <= 5999]
        links["vnc"] = "vnc://%s:%d" % (ip, vnc_ports[0] if vnc_ports else 5900)
    if "ssh" in svc:
        user = dev.get("ssh_user")
        links["ssh"] = "ssh://%s%s:22" % (urllib.parse.quote(user) + "@" if user else "", ip)
    if "smb" in svc:
        links["smb"] = "smb://%s/" % ip
    for svc_name, scheme, port in (("https", "https", 443), ("http", "http", 80),
                                   ("http-alt", "http", 8080), ("proxmox", "https", 8006),
                                   ("plex", "http", 32400)):
        if svc_name in svc:
            suffix = "" if port in (80, 443) else ":%d" % port
            path = "/web" if svc_name == "plex" else "/"
            links.setdefault("web", "%s://%s%s%s" % (scheme, ip, suffix, path))
    return links


class Scanner:
    """Runs scans in the background, one at a time, plus on a schedule."""

    def __init__(self, store: Store):
        self.store = store
        self.lock = threading.Lock()
        self.state = {"running": False, "stage": "", "done": 0, "total": 0,
                      "error": None, "finished_at": None}

    def start(self) -> bool:
        if not self.lock.acquire(blocking=False):
            return False
        self.state.update(running=True, stage="Starting", done=0, total=0, error=None)
        threading.Thread(target=self._run, daemon=True).start()
        return True

    def _progress(self, stage: str, done: int, total: int) -> None:
        self.state.update(stage=stage, done=done, total=total)

    def _run(self) -> None:
        try:
            cidr = self.store.config.get("cidr") or None
            result = scanner.scan(cidr, progress=self._progress)
            with self.store.lock:
                self.store.inventory = merge_inventory(self.store.inventory, result)
                self.store.save_inventory()
            if self.store.config["guacamole"].get("url"):
                try:
                    sync_guacamole(self.store)
                except guac.GuacError as exc:
                    self.state["error"] = "Scan OK, Guacamole sync failed: %s" % exc
        except Exception as exc:  # report anything to the UI, keep serving
            self.state["error"] = str(exc)
        finally:
            self.state.update(running=False, finished_at=int(time.time()))
            self.lock.release()

    def schedule_forever(self) -> None:
        def loop():
            while True:
                if not self.state["running"]:
                    self.start()
                interval = max(1, int(self.store.config.get("scan_interval_min") or 15))
                time.sleep(interval * 60)
        threading.Thread(target=loop, daemon=True).start()


def syncable_devices(devices: List[Dict]) -> List[Dict]:
    """Devices that should get Guacamole connections.

    An offline device keeps its connections (it may just be asleep) unless
    its old IP address now belongs to a different device that is online.
    """
    taken = {d["ip"] for d in devices if d.get("online")}
    return [d for d in devices if d.get("online") or d.get("ip") not in taken]


def sync_guacamole(store: Store) -> Dict[str, Dict[str, str]]:
    cfg = store.config["guacamole"]
    if not cfg.get("url"):
        raise guac.GuacError("Guacamole URL is not configured.")
    client = guac.Guacamole(cfg["url"], cfg.get("username", ""), cfg.get("password", ""))
    links = client.sync(syncable_devices(store.inventory.get("devices", [])))
    with store.lock:
        store.config["guac_links"] = links
        store.save_config()
    return links


def public_device(store: Store, dev: Dict) -> Dict:
    out = dict(dev)
    out["app_links"] = app_links(dev)
    out["guac_links"] = store.config.get("guac_links", {}).get(dev["id"], {})
    return out


# --------------------------------------------------------------------------
# HTTP
# --------------------------------------------------------------------------

class LoginThrottle:
    """Slows down password guessing: exponential delay per client address."""

    def __init__(self):
        self.failures: Dict[str, List[float]] = {}
        self.lock = threading.Lock()

    def wait_time(self, addr: str) -> float:
        with self.lock:
            recent = [t for t in self.failures.get(addr, []) if t > time.time() - 900]
            self.failures[addr] = recent
        return 0 if len(recent) < 5 else min(300, 2 ** (len(recent) - 4))

    def fail(self, addr: str) -> None:
        with self.lock:
            self.failures.setdefault(addr, []).append(time.time())

    def ok(self, addr: str) -> None:
        with self.lock:
            self.failures.pop(addr, None)


def make_handler(store: Store, scans: Scanner, throttle: LoginThrottle):
    class Handler(BaseHTTPRequestHandler):
        server_version = "HomeNetworkHub/1.0"

        def log_message(self, fmt, *args):  # quieter console
            if os.environ.get("HUB_DEBUG"):
                super().log_message(fmt, *args)

        # -- plumbing ------------------------------------------------------

        def _send(self, status: int, body: bytes, ctype: str, extra: Optional[Dict] = None):
            self.send_response(status)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("X-Frame-Options", "DENY")
            self.send_header("Referrer-Policy", "no-referrer")
            self.send_header("Cache-Control", "no-store")
            for k, v in (extra or {}).items():
                self.send_header(k, v)
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)

        def _json(self, status: int, data, extra: Optional[Dict] = None):
            self._send(status, json.dumps(data).encode(), "application/json", extra)

        def _token(self) -> Optional[str]:
            jar = cookies.SimpleCookie()
            try:
                jar.load(self.headers.get("Cookie", ""))
            except cookies.CookieError:
                return None
            morsel = jar.get("hub_session")
            return morsel.value if morsel else None

        def _authed(self) -> bool:
            return store.valid_session(self._token())

        def _body(self) -> Dict:
            if "application/json" not in self.headers.get("Content-Type", ""):
                raise ValueError("expected application/json")
            length = int(self.headers.get("Content-Length") or 0)
            if length > 64 * 1024:
                raise ValueError("request too large")
            raw = self.rfile.read(length) if length else b"{}"
            data = json.loads(raw or b"{}")
            if not isinstance(data, dict):
                raise ValueError("expected a JSON object")
            return data

        # -- routing -------------------------------------------------------

        def do_HEAD(self):
            self.do_GET()

        def do_GET(self):
            path = urllib.parse.urlparse(self.path).path
            if not path.startswith("/api/"):
                return self._static(path)
            if path == "/api/session":
                return self._json(200, {"authenticated": self._authed()})
            if not self._authed():
                return self._json(401, {"error": "login required"})
            if path == "/api/devices":
                with store.lock:
                    inv = dict(store.inventory)
                    inv["devices"] = [public_device(store, d) for d in inv.get("devices", [])]
                return self._json(200, inv)
            if path == "/api/scan":
                return self._json(200, scans.state)
            if path == "/api/settings":
                return self._json(200, self._settings_view())
            m = re.fullmatch(r"/api/devices/([\w\-]+)/connect\.rdp", path)
            if m:
                dev = store.find(m.group(1))
                if not dev:
                    return self._json(404, {"error": "no such device"})
                name = re.sub(r"[^\w\-]+", "_", dev.get("nickname") or dev.get("name") or dev["ip"])
                return self._send(200, rdp_file(dev).encode(), "application/x-rdp", {
                    "Content-Disposition": 'attachment; filename="%s.rdp"' % name})
            return self._json(404, {"error": "not found"})

        def do_POST(self):
            path = urllib.parse.urlparse(self.path).path
            try:
                body = self._body()
            except ValueError as exc:
                return self._json(400, {"error": str(exc)})
            if path == "/api/login":
                return self._login(body)
            if path == "/api/logout":
                store.end_session(self._token())
                return self._json(200, {"ok": True}, {
                    "Set-Cookie": "hub_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict"})
            if not self._authed():
                return self._json(401, {"error": "login required"})
            if path == "/api/scan":
                started = scans.start()
                return self._json(202 if started else 409, scans.state)
            if path == "/api/guacamole/sync":
                try:
                    links = sync_guacamole(store)
                except guac.GuacError as exc:
                    return self._json(502, {"error": str(exc)})
                return self._json(200, {"ok": True, "devices": len(links)})
            m = re.fullmatch(r"/api/devices/([\w\-]+)/wake", path)
            if m:
                dev = store.find(m.group(1))
                if not dev or not dev.get("mac"):
                    return self._json(404, {"error": "device has no known MAC address"})
                wake_on_lan(dev["mac"], dev.get("ip"), store.inventory.get("cidr"))
                return self._json(200, {"ok": True})
            return self._json(404, {"error": "not found"})

        def do_PATCH(self):
            path = urllib.parse.urlparse(self.path).path
            if not self._authed():
                return self._json(401, {"error": "login required"})
            try:
                body = self._body()
            except ValueError as exc:
                return self._json(400, {"error": str(exc)})
            if path == "/api/settings":
                return self._update_settings(body)
            m = re.fullmatch(r"/api/devices/([\w\-]+)", path)
            if not m:
                return self._json(404, {"error": "not found"})
            with store.lock:
                dev = store.find(m.group(1))
                if not dev:
                    return self._json(404, {"error": "no such device"})
                clean = {}
                for key, value in body.items():
                    typ = EDITABLE_FIELDS.get(key)
                    if typ is None or not isinstance(value, typ):
                        return self._json(400, {"error": "bad field %s" % key})
                    if typ is str:
                        value = value.strip()[:200]
                    if key == "kind_override" and value and value not in KINDS:
                        return self._json(400, {"error": "unknown kind"})
                    clean[key] = value
                for key, value in clean.items():
                    if EDITABLE_FIELDS[key] is str and not value:
                        dev.pop(key, None)
                    else:
                        dev[key] = value
                if "kind_override" in body:
                    dev["kind"] = dev.get("kind_override") or scanner.classify(dev)
                store.save_inventory()
                return self._json(200, public_device(store, dev))

        # -- handlers ------------------------------------------------------

        def _login(self, body: Dict):
            addr = self.client_address[0]
            delay = throttle.wait_time(addr)
            if delay:
                return self._json(429, {"error": "Too many attempts. Try again in %ds." % delay})
            if not check_password(str(body.get("password", "")), store.config.get("password", {})):
                throttle.fail(addr)
                time.sleep(0.5)
                return self._json(401, {"error": "Wrong password"})
            throttle.ok(addr)
            token = store.new_session()
            cookie = "hub_session=%s; Path=/; Max-Age=%d; HttpOnly; SameSite=Strict" % (
                token, SESSION_DAYS * 86400)
            return self._json(200, {"ok": True}, {"Set-Cookie": cookie})

        def _settings_view(self) -> Dict:
            g = store.config["guacamole"]
            return {
                "cidr": store.config.get("cidr", ""),
                "detected_cidr": store.inventory.get("cidr"),
                "scan_interval_min": store.config.get("scan_interval_min"),
                "guacamole": {"url": g.get("url", ""), "username": g.get("username", ""),
                              "password_set": bool(g.get("password"))},
            }

        def _update_settings(self, body: Dict):
            with store.lock:
                if "cidr" in body:
                    cidr = str(body["cidr"]).strip()
                    if cidr:
                        try:
                            scanner._validate_target(cidr, allow_public=False)
                        except ValueError as exc:
                            return self._json(400, {"error": str(exc)})
                    store.config["cidr"] = cidr
                if "scan_interval_min" in body:
                    try:
                        store.config["scan_interval_min"] = max(1, min(1440, int(body["scan_interval_min"])))
                    except (TypeError, ValueError):
                        return self._json(400, {"error": "scan interval must be a number"})
                g = body.get("guacamole")
                if isinstance(g, dict):
                    cfg = store.config["guacamole"]
                    for key in ("url", "username"):
                        if key in g:
                            cfg[key] = str(g[key]).strip()
                    if g.get("password"):
                        cfg["password"] = str(g["password"])
                    if cfg.get("url") and not re.match(r"^https?://", cfg["url"]):
                        return self._json(400, {"error": "Guacamole URL must start with http:// or https://"})
                store.save_config()
            return self._json(200, self._settings_view())

        def _static(self, path: str):
            if path in ("", "/"):
                path = "/index.html"
            full = os.path.realpath(os.path.join(STATIC_DIR, path.lstrip("/")))
            if not full.startswith(os.path.realpath(STATIC_DIR) + os.sep) or not os.path.isfile(full):
                return self._json(404, {"error": "not found"})
            ctype = mimetypes.guess_type(full)[0] or "application/octet-stream"
            with open(full, "rb") as fh:
                return self._send(200, fh.read(), ctype)

    return Handler


def lan_addresses() -> List[str]:
    ips = []
    ip = scanner.primary_ipv4()
    if ip:
        ips.append(ip)
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            if info[4][0] not in ips and not info[4][0].startswith("127."):
                ips.append(info[4][0])
    except OSError:
        pass
    return ips


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data-dir", default=os.environ.get("HUB_DATA_DIR", DEFAULT_DATA_DIR))
    ap.add_argument("--port", type=int, help="port to listen on (default 8765)")
    ap.add_argument("--bind", default=os.environ.get("HUB_BIND", "0.0.0.0"))
    ap.add_argument("--set-password", action="store_true", help="choose a new dashboard password")
    ap.add_argument("--no-autoscan", action="store_true", help="only scan when asked")
    args = ap.parse_args(argv)

    store = Store(args.data_dir)
    if args.set_password:
        pw = getpass.getpass("New dashboard password: ")
        if len(pw) < 8 or pw != getpass.getpass("Repeat: "):
            print("Passwords must match and be at least 8 characters.")
            return 1
        store.config["password"] = hash_password(pw)
        store.sessions = {}
        _write_json(store.sessions_path, {})
        store.save_config()
        print("Password updated; all devices have been logged out.")
        return 0

    if not store.config.get("password"):
        pw = os.environ.get("HUB_PASSWORD") or secrets.token_urlsafe(9)
        store.config["password"] = hash_password(pw)
        store.save_config()
        if not os.environ.get("HUB_PASSWORD"):
            print("=" * 60)
            print(" First run: your dashboard password is:  %s" % pw)
            print(" (change it any time with: python hub.py --set-password)")
            print("=" * 60)

    if args.port:
        store.config["port"] = args.port
    port = int(store.config["port"])

    scans = Scanner(store)
    server = ThreadingHTTPServer((args.bind, port), make_handler(store, scans, LoginThrottle()))
    server.daemon_threads = True
    if not args.no_autoscan:
        scans.schedule_forever()

    print("Home Network Hub is running. Open one of these on your phone:")
    for ip in lan_addresses() or ["<this-computer's-ip>"]:
        print("   http://%s:%d" % (ip, port))
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
