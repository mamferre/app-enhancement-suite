#!/usr/bin/env python3
"""Home network discovery.

Finds every device on the local subnet and works out which remote-access
services each one offers (RDP, VNC, SSH, RustDesk, web UI, ...).

Standard library only, so it runs on Windows, macOS and Linux with nothing
to install.  It only scans private (RFC 1918) networks unless told otherwise.

    python scanner.py                 # auto-detect subnet, print a table
    python scanner.py --cidr 192.168.1.0/24 --json
"""

import argparse
import concurrent.futures as cf
import ipaddress
import json
import os
import platform
import random
import re
import socket
import struct
import subprocess
import sys
import time
import uuid
from typing import Callable, Dict, Iterable, List, Optional, Tuple

SYSTEM = platform.system()  # "Windows", "Darwin", "Linux"

# (port, service) pairs probed on every live host.
PORTS: List[Tuple[int, str]] = [
    (22, "ssh"),
    (80, "http"),
    (443, "https"),
    (135, "msrpc"),
    (139, "netbios"),
    (445, "smb"),
    (548, "afp"),
    (631, "ipp"),
    (3389, "rdp"),
    (5900, "vnc"),
    (5901, "vnc"),
    (5985, "winrm"),
    (8006, "proxmox"),
    (8080, "http-alt"),
    (9100, "jetdirect"),
    (21118, "rustdesk"),
    (32400, "plex"),
    (62078, "apple-mobile"),
]

# Small built-in vendor table: virtualisation and single-board computers that
# are worth recognising.  A full IEEE table is used when oui.txt is present
# (see --update-oui).
BUILTIN_OUI = {
    "B827EB": "Raspberry Pi",
    "DCA632": "Raspberry Pi",
    "E45F01": "Raspberry Pi",
    "28CDC1": "Raspberry Pi",
    "D83ADD": "Raspberry Pi",
    "2CCF67": "Raspberry Pi",
    "000C29": "VMware",
    "005056": "VMware",
    "080027": "VirtualBox",
    "525400": "QEMU/KVM",
    "00155D": "Microsoft Hyper-V",
}

OUI_URL = "https://standards-oui.ieee.org/oui/oui.txt"
HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_OUI_PATH = os.path.join(HERE, "..", "data", "oui.txt")

Progress = Callable[[str, int, int], None]


def _noop_progress(stage: str, done: int, total: int) -> None:
    pass


def _run(cmd: List[str], timeout: float = 5.0) -> str:
    """Run a command and return stdout, or "" if it is missing or fails."""
    try:
        kwargs = {}
        if SYSTEM == "Windows":
            kwargs["creationflags"] = 0x08000000  # CREATE_NO_WINDOW
        out = subprocess.run(
            cmd, capture_output=True, timeout=timeout, **kwargs
        ).stdout
        return out.decode(errors="replace")
    except (OSError, subprocess.SubprocessError):
        return ""


# --------------------------------------------------------------------------
# Local network detection
# --------------------------------------------------------------------------

def primary_ipv4() -> Optional[str]:
    """IP of the interface used for the default route (no packets are sent)."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("192.0.2.1", 9))  # TEST-NET-1, never actually contacted
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()


def parse_ipconfig_mask(text: str, ip: str) -> Optional[str]:
    """Subnet mask that follows `ip` in Windows ipconfig output (any language)."""
    seen_ip = False
    for line in text.splitlines():
        m = re.search(r"(\d+\.\d+\.\d+\.\d+)", line)
        if not m:
            continue
        if m.group(1) == ip:
            seen_ip = True
        elif seen_ip:
            # The line after the IPv4 address is the mask, whatever the locale.
            return m.group(1) if m.group(1).startswith("255.") else None
    return None


def _netmask_for(ip: str) -> Optional[str]:
    if SYSTEM == "Windows":
        return parse_ipconfig_mask(_run(["ipconfig"]), ip)
    if SYSTEM == "Darwin":
        out = _run(["ifconfig"])
        m = re.search(r"inet %s netmask (0x[0-9a-fA-F]+)" % re.escape(ip), out)
        if m:
            return str(ipaddress.IPv4Address(int(m.group(1), 16)))
        return None
    out = _run(["ip", "-o", "-4", "addr", "show"])
    m = re.search(r"inet %s/(\d+)" % re.escape(ip), out)
    if m:
        return str(ipaddress.IPv4Network("0.0.0.0/%s" % m.group(1)).netmask)
    return None


def detect_cidr() -> str:
    """Best guess of the home subnet, clamped to at most a /22."""
    ip = primary_ipv4()
    if not ip:
        raise RuntimeError("No network connection found; pass --cidr explicitly.")
    mask = _netmask_for(ip) or "255.255.255.0"
    net = ipaddress.IPv4Network("%s/%s" % (ip, mask), strict=False)
    if net.prefixlen < 22:
        # Some routers hand out /16s.  Scanning 65k addresses is slow and
        # pointless at home; the neighbourhood of our own address is enough.
        net = ipaddress.IPv4Network("%s/24" % ip, strict=False)
    return str(net)


def parse_linux_route(text: str) -> Optional[str]:
    for line in text.splitlines()[1:]:
        f = line.split()
        if len(f) >= 3 and f[1] == "00000000" and f[2] != "00000000":
            return socket.inet_ntoa(struct.pack("<L", int(f[2], 16)))
    return None


def default_gateway() -> Optional[str]:
    if SYSTEM == "Linux":
        try:
            with open("/proc/net/route") as fh:
                return parse_linux_route(fh.read())
        except OSError:
            return None
    if SYSTEM == "Darwin":
        m = re.search(r"gateway:\s*(\d+\.\d+\.\d+\.\d+)", _run(["route", "-n", "get", "default"]))
        return m.group(1) if m else None
    if SYSTEM == "Windows":
        out = _run(["route", "print", "-4", "0.0.0.0"])
        m = re.search(r"^\s*0\.0\.0\.0\s+0\.0\.0\.0\s+(\d+\.\d+\.\d+\.\d+)", out, re.M)
        return m.group(1) if m else None
    return None


# --------------------------------------------------------------------------
# ARP / neighbour table
# --------------------------------------------------------------------------

def normalize_mac(mac: str) -> Optional[str]:
    parts = re.split(r"[:\-.]", mac.strip())
    if len(parts) == 3 and all(len(p) == 4 for p in parts):  # Cisco aaaa.bbbb.cccc
        parts = [p[i:i + 2] for p in parts for i in (0, 2)]
    if len(parts) != 6:
        return None
    try:
        octets = [int(p, 16) for p in parts]
    except ValueError:
        return None
    if octets == [0] * 6 or octets == [255] * 6:
        return None
    if octets[0] & 1:  # multicast
        return None
    return ":".join("%02x" % o for o in octets)


def parse_arp(text: str) -> Dict[str, str]:
    """Parse /proc/net/arp, Windows `arp -a` or macOS/BSD `arp -an` output."""
    table: Dict[str, str] = {}
    for line in text.splitlines():
        ip_m = re.search(r"(\d{1,3}(?:\.\d{1,3}){3})", line)
        mac_m = re.search(r"((?:[0-9A-Fa-f]{1,2}[:\-]){5}[0-9A-Fa-f]{1,2})", line)
        if not ip_m or not mac_m:
            continue
        # /proc/net/arp marks incomplete entries with flags 0x0.
        fields = line.split()
        if len(fields) >= 4 and fields[2] == "0x0":
            continue
        mac = normalize_mac(mac_m.group(1))
        if mac:
            table[ip_m.group(1)] = mac
    return table


def read_arp_table() -> Dict[str, str]:
    if SYSTEM == "Linux":
        try:
            with open("/proc/net/arp") as fh:
                return parse_arp(fh.read())
        except OSError:
            pass
        return parse_arp(_run(["ip", "neigh"]))
    if SYSTEM == "Windows":
        return parse_arp(_run(["arp", "-a"]))
    return parse_arp(_run(["arp", "-an"]))


def own_mac() -> Optional[str]:
    node = uuid.getnode()
    if (node >> 40) & 1:  # uuid fell back to a random number
        return None
    return normalize_mac(":".join("%02x" % ((node >> s) & 0xFF) for s in range(40, -1, -8)))


# --------------------------------------------------------------------------
# Liveness and ports
# --------------------------------------------------------------------------

def ping(ip: str, timeout_ms: int = 800) -> Optional[int]:
    """Ping once.  Returns the reply TTL, 0 if TTL unknown, None if no reply."""
    if SYSTEM == "Windows":
        cmd = ["ping", "-n", "1", "-w", str(timeout_ms), ip]
    elif SYSTEM == "Darwin":
        cmd = ["ping", "-c", "1", "-W", str(timeout_ms), ip]
    else:
        cmd = ["ping", "-c", "1", "-W", str(max(1, timeout_ms // 1000)), ip]
    out = _run(cmd, timeout=timeout_ms / 1000 + 2)
    m = re.search(r"ttl[=:]\s*(\d+)", out, re.I)
    if m:
        return int(m.group(1))
    return None


def probe_port(ip: str, port: int, timeout: float = 0.6) -> Optional[bool]:
    """True = open, False = closed but host answered (RST), None = no answer."""
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(timeout)
    try:
        s.connect((ip, port))
        return True
    except ConnectionRefusedError:
        return False
    except OSError:
        return None
    finally:
        s.close()


# --------------------------------------------------------------------------
# Name lookups: reverse DNS, NetBIOS (Windows), mDNS (Apple/Linux/Android)
# --------------------------------------------------------------------------

def _encode_dns_name(name: str) -> bytes:
    out = b""
    for label in name.rstrip(".").split("."):
        raw = label.encode()
        out += bytes([len(raw)]) + raw
    return out + b"\x00"


def _read_dns_name(msg: bytes, off: int, depth: int = 0) -> Tuple[str, int]:
    """Decode a (possibly compressed) DNS name.  Returns (name, next offset)."""
    labels = []
    jumped_end = None
    while True:
        if off >= len(msg) or depth > 20:
            raise ValueError("bad dns name")
        length = msg[off]
        if length == 0:
            off += 1
            break
        if length & 0xC0 == 0xC0:
            ptr = struct.unpack("!H", msg[off:off + 2])[0] & 0x3FFF
            if jumped_end is None:
                jumped_end = off + 2
            off = ptr
            depth += 1
            continue
        labels.append(msg[off + 1:off + 1 + length].decode(errors="replace"))
        off += 1 + length
    return ".".join(labels), (jumped_end if jumped_end is not None else off)


def build_ptr_query(ip: str, txid: int) -> bytes:
    rev = ".".join(reversed(ip.split("."))) + ".in-addr.arpa"
    header = struct.pack("!HHHHHH", txid, 0, 1, 0, 0, 0)
    return header + _encode_dns_name(rev) + struct.pack("!HH", 12, 1)


def parse_ptr_response(msg: bytes) -> Optional[str]:
    try:
        _, _, qd, an, _, _ = struct.unpack("!HHHHHH", msg[:12])
        off = 12
        for _ in range(qd):
            _, off = _read_dns_name(msg, off)
            off += 4
        for _ in range(an):
            _, off = _read_dns_name(msg, off)
            rtype, _, _, rdlen = struct.unpack("!HHIH", msg[off:off + 10])
            off += 10
            if rtype == 12:
                name, _ = _read_dns_name(msg, off)
                return name
            off += rdlen
    except (ValueError, struct.error):
        return None
    return None


def mdns_name(ip: str, timeout: float = 0.8) -> Optional[str]:
    """Ask the host's own mDNS responder (unicast, RFC 6762 s6.7) for its name."""
    txid = random.randint(1, 0xFFFF)
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.settimeout(timeout)
    try:
        s.sendto(build_ptr_query(ip, txid), (ip, 5353))
        data, _ = s.recvfrom(2048)
    except OSError:
        return None
    finally:
        s.close()
    name = parse_ptr_response(data)
    if name and name.endswith(".local"):
        name = name[: -len(".local")]
    return name or None


def build_nbstat_query(txid: int) -> bytes:
    name = b"*" + b"\x00" * 15
    encoded = b"".join(bytes([0x41 + (c >> 4), 0x41 + (c & 0x0F)]) for c in name)
    return (struct.pack("!HHHHHH", txid, 0, 1, 0, 0, 0)
            + b"\x20" + encoded + b"\x00" + struct.pack("!HH", 0x21, 1))


def parse_nbstat_response(msg: bytes) -> Tuple[Optional[str], Optional[str]]:
    """Returns (computer name, workgroup) from a NetBIOS node-status reply."""
    try:
        off = 12
        if msg[off] & 0xC0 == 0xC0:
            off += 2
        else:
            off += 1 + msg[off] + 1
        off += 10  # type, class, ttl, rdlength
        count = msg[off]
        off += 1
        host = group = None
        for i in range(count):
            entry = msg[off + i * 18: off + i * 18 + 18]
            if len(entry) < 18:
                break
            name = entry[:15].decode("ascii", "replace").strip()
            suffix = entry[15]
            flags = struct.unpack("!H", entry[16:18])[0]
            is_group = bool(flags & 0x8000)
            if suffix == 0x00 and not is_group and host is None:
                host = name
            elif suffix == 0x00 and is_group and group is None:
                group = name
        return host, group
    except (IndexError, struct.error):
        return None, None


def netbios_name(ip: str, timeout: float = 0.8) -> Tuple[Optional[str], Optional[str]]:
    txid = random.randint(1, 0xFFFF)
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.settimeout(timeout)
    try:
        s.sendto(build_nbstat_query(txid), (ip, 137))
        data, _ = s.recvfrom(2048)
    except OSError:
        return None, None
    finally:
        s.close()
    return parse_nbstat_response(data)


def reverse_dns(ip: str) -> Optional[str]:
    try:
        name = socket.gethostbyaddr(ip)[0]
    except OSError:
        return None
    if name == ip:
        return None
    # Strip home-router search domains such as ".lan", ".home", ".local".
    return re.sub(r"\.(lan|home|local|localdomain|home\.arpa|router)$", "", name, flags=re.I)


# --------------------------------------------------------------------------
# Vendor lookup and classification
# --------------------------------------------------------------------------

_oui_cache: Optional[Dict[str, str]] = None


def load_oui(path: str = DEFAULT_OUI_PATH) -> Dict[str, str]:
    global _oui_cache
    if _oui_cache is not None:
        return _oui_cache
    table = dict(BUILTIN_OUI)
    try:
        with open(path, encoding="utf-8", errors="replace") as fh:
            for line in fh:
                m = re.match(r"^([0-9A-F]{6})\s+\(base 16\)\s+(.+)$", line.strip())
                if m:
                    table[m.group(1)] = m.group(2).strip()
    except OSError:
        pass
    _oui_cache = table
    return table


def vendor_for(mac: Optional[str]) -> Optional[str]:
    if not mac:
        return None
    first = int(mac[:2], 16)
    if first & 0x02:
        return "Private (randomized MAC)"
    return load_oui().get(mac.replace(":", "")[:6].upper())


def classify(dev: Dict) -> str:
    """Rough device type from open services, TTL, vendor and name."""
    svc = set(dev.get("services", []))
    vendor = (dev.get("vendor") or "").lower()
    name = (dev.get("name") or "").lower()
    ttl = dev.get("ttl") or 0
    if dev.get("is_gateway"):
        return "router"
    if svc & {"ipp", "jetdirect"}:
        return "printer"
    if "apple-mobile" in svc or re.search(r"iphone|ipad|android|galaxy|pixel|rog-?phone", name):
        return "phone"
    if "rdp" in svc or {"msrpc", "smb"} <= svc or (64 < ttl <= 128 and svc & {"smb", "netbios"}):
        return "windows"
    if "afp" in svc or "apple" in vendor or re.search(r"macbook|imac|mac-?mini|mac-?studio", name):
        return "mac"
    if "proxmox" in svc:
        return "server"
    if "plex" in svc:
        return "server"
    if "raspberry" in vendor or "ssh" in svc or "vnc" in svc:
        return "linux"
    if "randomized" in vendor and not svc:
        return "phone"
    if svc & {"http", "https", "http-alt"}:
        return "appliance"
    return "unknown"


# --------------------------------------------------------------------------
# The scan itself
# --------------------------------------------------------------------------

def _validate_target(cidr: str, allow_public: bool) -> ipaddress.IPv4Network:
    net = ipaddress.IPv4Network(cidr, strict=False)
    if not allow_public and not net.is_private:
        raise ValueError("%s is not a private network; refusing to scan it." % cidr)
    if net.num_addresses > 1024:
        raise ValueError("%s has %d addresses; limit is 1024 (/22)." % (cidr, net.num_addresses))
    return net


def _hosts(net: ipaddress.IPv4Network) -> List[str]:
    hosts = [str(h) for h in net.hosts()]
    return hosts or [str(net.network_address)]


def scan(
    cidr: Optional[str] = None,
    ports: Iterable[Tuple[int, str]] = PORTS,
    workers: int = 128,
    allow_public: bool = False,
    progress: Progress = _noop_progress,
    resolve_names: bool = True,
) -> Dict:
    """Scan a subnet.  Returns {"cidr", "gateway", "scanned_at", "devices": [...]}."""
    cidr = cidr or detect_cidr()
    net = _validate_target(cidr, allow_public)
    hosts = _hosts(net)
    ports = list(ports)
    my_ip = primary_ipv4()
    gateway = default_gateway()
    started = time.time()

    # Phase 1: liveness.  Each ping also forces an ARP lookup, so devices that
    # drop ICMP (Windows by default) still land in the neighbour table.  A
    # quick TCP probe catches hosts when the ping binary is unavailable.
    alive: Dict[str, Dict] = {}
    quick_ports = [p for p in PORTS if p[0] in (22, 80, 445, 3389, 5900, 62078)]

    def liveness(ip: str) -> Optional[Dict]:
        ttl = ping(ip)
        info = {"ip": ip, "ttl": ttl, "open": {}}
        if ttl is not None:
            return info
        for port, svc in quick_ports:
            res = probe_port(ip, port, timeout=0.4)
            if res is not None:  # open, or refused: either way the host answered
                if res and (port, svc) in ports:
                    info["open"][port] = svc
                return info
        return None

    done = 0
    with cf.ThreadPoolExecutor(max_workers=workers) as pool:
        for res in pool.map(liveness, hosts):
            done += 1
            if done % 8 == 0 or done == len(hosts):
                progress("Finding devices", done, len(hosts))
            if res:
                alive[res["ip"]] = res

    arp = read_arp_table()
    in_net = {ip: mac for ip, mac in arp.items()
              if ipaddress.IPv4Address(ip) in net}
    for ip in in_net:
        alive.setdefault(ip, {"ip": ip, "ttl": None, "open": {}})
    if my_ip and ipaddress.IPv4Address(my_ip) in net:
        alive.setdefault(my_ip, {"ip": my_ip, "ttl": 64, "open": {}})

    # Phase 2: services on every live host.
    tasks = [(ip, port, svc) for ip in alive for port, svc in ports
             if port not in alive[ip]["open"]]
    done = 0
    with cf.ThreadPoolExecutor(max_workers=workers) as pool:
        futs = {pool.submit(probe_port, ip, port): (ip, port, svc)
                for ip, port, svc in tasks}
        for fut in cf.as_completed(futs):
            ip, port, svc = futs[fut]
            if fut.result():
                alive[ip]["open"][port] = svc
            done += 1
            if done % 32 == 0 or done == len(tasks):
                progress("Checking services", done, len(tasks))

    # Phase 3: names.
    def names(ip: str) -> Dict:
        out = {}
        if not resolve_names:
            return out
        nb, wg = netbios_name(ip)
        out["netbios"] = nb
        out["workgroup"] = wg
        out["mdns"] = mdns_name(ip)
        out["dns"] = reverse_dns(ip)
        return out

    name_info: Dict[str, Dict] = {}
    done = 0
    with cf.ThreadPoolExecutor(max_workers=min(64, workers)) as pool:
        futs = {pool.submit(names, ip): ip for ip in alive}
        for fut in cf.as_completed(futs):
            name_info[futs[fut]] = fut.result()
            done += 1
            progress("Looking up names", done, len(alive))

    me_mac = own_mac()
    devices = []
    for ip in sorted(alive, key=lambda a: ipaddress.IPv4Address(a)):
        info = alive[ip]
        nm = name_info.get(ip, {})
        mac = in_net.get(ip) or (me_mac if ip == my_ip else None)
        open_ports = sorted(info["open"])
        dev = {
            "ip": ip,
            "mac": mac,
            "vendor": vendor_for(mac),
            "name": nm.get("netbios") or nm.get("mdns") or nm.get("dns"),
            "names": {k: v for k, v in nm.items() if v},
            "ttl": info["ttl"],
            "ports": open_ports,
            "services": sorted({info["open"][p] for p in open_ports}),
            "is_gateway": ip == gateway,
            "is_self": ip == my_ip,
        }
        dev["kind"] = classify(dev)
        devices.append(dev)

    return {
        "cidr": str(net),
        "gateway": gateway,
        "self_ip": my_ip,
        "scanned_at": int(time.time()),
        "duration_s": round(time.time() - started, 1),
        "devices": devices,
    }


def update_oui(path: str = DEFAULT_OUI_PATH) -> int:
    """Download the IEEE vendor table (about 6 MB) for better vendor names."""
    import urllib.request
    os.makedirs(os.path.dirname(path), exist_ok=True)
    req = urllib.request.Request(OUI_URL, headers={"User-Agent": "home-network-hub"})
    with urllib.request.urlopen(req, timeout=60) as resp, open(path, "wb") as fh:
        fh.write(resp.read())
    global _oui_cache
    _oui_cache = None
    return len(load_oui(path))


def _print_table(result: Dict) -> None:
    print("Network %s  gateway %s  (%d devices, %.1fs)\n" % (
        result["cidr"], result["gateway"], len(result["devices"]), result["duration_s"]))
    fmt = "%-15s %-17s %-10s %-24s %s"
    print(fmt % ("IP", "MAC", "TYPE", "NAME", "SERVICES"))
    print("-" * 100)
    for d in result["devices"]:
        tags = []
        if d["is_self"]:
            tags.append("[this computer]")
        if d["is_gateway"]:
            tags.append("[router]")
        print(fmt % (d["ip"], d["mac"] or "?", d["kind"], (d["name"] or "")[:24],
                     " ".join(d["services"] + tags)))


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--cidr", help="subnet to scan, e.g. 192.168.1.0/24 (default: auto)")
    ap.add_argument("--json", action="store_true", help="print JSON instead of a table")
    ap.add_argument("--workers", type=int, default=128)
    ap.add_argument("--no-names", action="store_true", help="skip hostname lookups")
    ap.add_argument("--allow-public", action="store_true",
                    help="allow scanning non-private ranges (only networks you own!)")
    ap.add_argument("--update-oui", action="store_true",
                    help="download the IEEE vendor database and exit")
    args = ap.parse_args(argv)

    if args.update_oui:
        print("Loaded %d vendor prefixes." % update_oui())
        return 0

    def progress(stage: str, done: int, total: int) -> None:
        if not args.json:
            sys.stderr.write("\r%-20s %4d/%-4d" % (stage, done, total))
            sys.stderr.flush()

    try:
        result = scan(args.cidr, workers=args.workers, allow_public=args.allow_public,
                      progress=progress, resolve_names=not args.no_names)
    except (ValueError, RuntimeError) as exc:
        print("error: %s" % exc, file=sys.stderr)
        return 2
    if not args.json:
        sys.stderr.write("\r" + " " * 40 + "\r")
        _print_table(result)
    else:
        print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
