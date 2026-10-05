"""Tests for the Home Network Hub.  Run: python -m unittest discover tests"""

import base64
import http.client
import json
import os
import socket
import struct
import sys
import tempfile
import threading
import unittest
from http.server import ThreadingHTTPServer

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "hub"))

import guac  # noqa: E402
import hub  # noqa: E402
import scanner  # noqa: E402


class ParserTests(unittest.TestCase):
    def test_parse_proc_net_arp_skips_incomplete(self):
        text = (
            "IP address       HW type     Flags       HW address            Mask     Device\n"
            "192.168.1.1      0x1         0x2         a4:2b:b0:11:22:33     *        eth0\n"
            "192.168.1.9      0x1         0x0         00:00:00:00:00:00     *        eth0\n"
        )
        self.assertEqual(scanner.parse_arp(text), {"192.168.1.1": "a4:2b:b0:11:22:33"})

    def test_parse_windows_arp(self):
        text = (
            "Interface: 192.168.1.50 --- 0xb\n"
            "  Internet Address      Physical Address      Type\n"
            "  192.168.1.1           a4-2b-b0-11-22-33     dynamic\n"
            "  192.168.1.255         ff-ff-ff-ff-ff-ff     static\n"
            "  224.0.0.22            01-00-5e-00-00-16     static\n"
        )
        self.assertEqual(scanner.parse_arp(text), {"192.168.1.1": "a4:2b:b0:11:22:33"})

    def test_parse_macos_arp_pads_octets(self):
        text = ("? (192.168.1.20) at 0:1c:42:a:b:c on en0 ifscope [ethernet]\n"
                "? (192.168.1.21) at (incomplete) on en0 ifscope [ethernet]\n")
        self.assertEqual(scanner.parse_arp(text), {"192.168.1.20": "00:1c:42:0a:0b:0c"})

    def test_ipconfig_mask_any_language(self):
        text = (
            "Ethernet adapter Ethernet:\n"
            "   Endereço IPv4. . . . . . . . . . . . . . : 192.168.0.23\n"
            "   Máscara de Sub-rede . . . . . . . . . . . : 255.255.255.0\n"
            "   Gateway Padrão. . . . . . . . . . . . . . : 192.168.0.1\n"
        )
        self.assertEqual(scanner.parse_ipconfig_mask(text, "192.168.0.23"), "255.255.255.0")

    def test_linux_default_route(self):
        text = ("Iface\tDestination\tGateway \tFlags\n"
                "eth0\t00000000\t0101A8C0\t0003\n")
        self.assertEqual(scanner.parse_linux_route(text), "192.168.1.1")

    def test_ptr_round_trip_with_compression(self):
        query = scanner.build_ptr_query("192.168.1.20", 7)
        answer_name = b"\xc0\x0c"  # pointer to the question name
        target = scanner._encode_dns_name("Office-Mac.local")
        answer = answer_name + struct.pack("!HHIH", 12, 1, 120, len(target)) + target
        header = struct.pack("!HHHHHH", 7, 0x8400, 1, 1, 0, 0)
        msg = header + query[12:] + answer
        self.assertEqual(scanner.parse_ptr_response(msg), "Office-Mac.local")

    def test_nbstat_query_and_response(self):
        q = scanner.build_nbstat_query(0x1234)
        self.assertEqual(len(q), 12 + 34 + 4)
        self.assertEqual(q[13:15], b"CK")  # "*" first-level encoded
        names = [(b"GAMING-PC", 0x00, 0x0400), (b"WORKGROUP", 0x00, 0x8400),
                 (b"GAMING-PC", 0x20, 0x0400)]
        rdata = bytes([len(names)]) + b"".join(
            n.ljust(15) + bytes([sfx]) + struct.pack("!H", fl) for n, sfx, fl in names)
        resp = (struct.pack("!HHHHHH", 0x1234, 0x8400, 0, 1, 0, 0) + q[12:46]
                + struct.pack("!HHIH", 0x21, 1, 0, len(rdata)) + rdata)
        self.assertEqual(scanner.parse_nbstat_response(resp), ("GAMING-PC", "WORKGROUP"))

    def test_vendor_and_randomized_mac(self):
        self.assertEqual(scanner.vendor_for("b8:27:eb:00:00:01"), "Raspberry Pi")
        self.assertEqual(scanner.vendor_for("5a:69:a8:64:24:23"), "Private (randomized MAC)")

    def test_classify(self):
        self.assertEqual(scanner.classify({"services": ["rdp"]}), "windows")
        self.assertEqual(scanner.classify({"services": ["ssh"]}), "linux")
        self.assertEqual(scanner.classify({"services": ["jetdirect", "http"]}), "printer")
        self.assertEqual(scanner.classify({"services": [], "is_gateway": True}), "router")
        self.assertEqual(scanner.classify({"services": ["apple-mobile"]}), "phone")

    def test_refuses_public_and_huge_ranges(self):
        with self.assertRaises(ValueError):
            scanner._validate_target("8.8.8.0/24", allow_public=False)
        with self.assertRaises(ValueError):
            scanner._validate_target("10.0.0.0/16", allow_public=False)
        scanner._validate_target("192.168.1.0/24", allow_public=False)


class ScanTests(unittest.TestCase):
    def test_finds_open_ports_on_localhost(self):
        srv = socket.socket()
        srv.bind(("127.0.0.1", 0))
        srv.listen()
        port = srv.getsockname()[1]
        try:
            res = scanner.scan("127.0.0.1/32", ports=[(port, "rdp")], resolve_names=False)
        finally:
            srv.close()
        self.assertEqual(len(res["devices"]), 1)
        self.assertEqual(res["devices"][0]["services"], ["rdp"])
        self.assertEqual(res["devices"][0]["kind"], "windows")


class InventoryTests(unittest.TestCase):
    def scan_result(self, devices):
        return {"cidr": "192.168.1.0/24", "gateway": "192.168.1.1", "scanned_at": 100,
                "devices": devices}

    def dev(self, ip, mac, services=(), kind="linux"):
        return {"ip": ip, "mac": mac, "services": list(services), "ports": [], "kind": kind}

    def test_merge_keeps_user_fields_and_follows_mac(self):
        inv = hub.merge_inventory({}, self.scan_result([self.dev("192.168.1.5", "aa:bb:cc:00:00:01")]), now=1)
        inv["devices"][0]["nickname"] = "Office PC"
        inv["devices"][0]["kind_override"] = "windows"
        # DHCP moved it to a new address.
        inv = hub.merge_inventory(inv, self.scan_result([self.dev("192.168.1.77", "aa:bb:cc:00:00:01")]), now=2)
        self.assertEqual(len(inv["devices"]), 1)
        d = inv["devices"][0]
        self.assertEqual((d["ip"], d["nickname"], d["kind"], d["first_seen"]),
                         ("192.168.1.77", "Office PC", "windows", 1))

    def test_merge_marks_missing_devices_offline(self):
        inv = hub.merge_inventory({}, self.scan_result([self.dev("192.168.1.5", "aa:bb:cc:00:00:01")]), now=1)
        inv = hub.merge_inventory(inv, self.scan_result([]), now=2)
        self.assertFalse(inv["devices"][0]["online"])
        self.assertEqual(inv["devices"][0]["last_seen"], 1)


    def test_stale_device_on_reused_ip_is_not_synced(self):
        inv = hub.merge_inventory({}, self.scan_result([self.dev("192.168.1.5", "aa:bb:cc:00:00:01")]), now=1)
        inv = hub.merge_inventory(inv, self.scan_result([self.dev("192.168.1.5", "aa:bb:cc:00:00:02")]), now=2)
        synced = hub.syncable_devices(inv["devices"])
        self.assertEqual([d["mac"] for d in synced], ["aa:bb:cc:00:00:02"])


class LinkTests(unittest.TestCase):
    def test_magic_packet(self):
        pkt = hub.magic_packet("aa:bb:cc:dd:ee:ff")
        self.assertEqual(len(pkt), 102)
        self.assertEqual(pkt[:6], b"\xff" * 6)
        self.assertEqual(pkt[6:12], bytes.fromhex("aabbccddeeff"))

    def test_guac_client_link(self):
        link = guac.client_link("http://h:8080/guacamole/", "12", "postgresql")
        token = link.rsplit("/", 1)[1]
        raw = base64.b64decode(token + "=" * (-len(token) % 4))
        self.assertEqual(raw, b"12\x00c\x00postgresql")
        self.assertTrue(link.startswith("http://h:8080/guacamole/#/client/"))

    def test_connection_specs(self):
        dev = {"ip": "10.0.0.5", "services": ["rdp", "ssh", "vnc"], "ports": [22, 3389, 5901],
               "nickname": "Box", "ssh_user": "pi"}
        specs = {p: (n, params) for p, n, params in guac.connection_specs(dev)}
        self.assertEqual(specs["vnc"][1]["port"], "5901")
        self.assertEqual(specs["ssh"][1]["username"], "pi")
        self.assertEqual(specs["rdp"][0], "[hub] Box (RDP)")

    def test_app_links(self):
        links = hub.app_links({"ip": "10.0.0.5", "services": ["rdp", "ssh", "http"], "ports": [],
                               "ssh_user": "me"})
        self.assertEqual(links["rdp"], "rdp://full%20address=s:10.0.0.5:3389")
        self.assertEqual(links["ssh"], "ssh://me@10.0.0.5:22")
        self.assertEqual(links["web"], "http://10.0.0.5/")


class HttpTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.store = hub.Store(cls.tmp.name)
        cls.store.config["password"] = hub.hash_password("correct horse")
        cls.store.inventory = hub.merge_inventory({}, {
            "cidr": "192.168.1.0/24", "gateway": "192.168.1.1", "scanned_at": 1,
            "devices": [{"ip": "192.168.1.5", "mac": "aa:bb:cc:00:00:01", "services": ["rdp"],
                         "ports": [3389], "kind": "windows", "name": "GAMING-PC"}]})
        handler = hub.make_handler(cls.store, hub.Scanner(cls.store), hub.LoginThrottle())
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.port = cls.server.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.tmp.cleanup()

    def req(self, method, path, body=None, cookie=None, ctype="application/json"):
        conn = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        headers = {}
        if cookie:
            headers["Cookie"] = cookie
        data = None
        if body is not None:
            data = json.dumps(body).encode()
            headers["Content-Type"] = ctype
        conn.request(method, path, body=data, headers=headers)
        resp = conn.getresponse()
        raw = resp.read()
        return resp, raw

    def login(self):
        resp, _ = self.req("POST", "/api/login", {"password": "correct horse"})
        self.assertEqual(resp.status, 200)
        return resp.getheader("Set-Cookie").split(";")[0]

    def test_requires_login(self):
        resp, _ = self.req("GET", "/api/devices")
        self.assertEqual(resp.status, 401)
        resp, _ = self.req("POST", "/api/login", {"password": "nope"})
        self.assertEqual(resp.status, 401)

    def test_static_and_traversal(self):
        resp, raw = self.req("GET", "/")
        self.assertEqual(resp.status, 200)
        self.assertIn(b"Home Network Hub", raw)
        resp, _ = self.req("GET", "/../hub.py")
        self.assertEqual(resp.status, 404)

    def test_devices_edit_and_rdp(self):
        cookie = self.login()
        resp, raw = self.req("GET", "/api/devices", cookie=cookie)
        dev = json.loads(raw)["devices"][0]
        self.assertEqual(dev["app_links"]["rdp"], "rdp://full%20address=s:192.168.1.5:3389")
        resp, raw = self.req("PATCH", "/api/devices/%s" % dev["id"],
                             {"nickname": "Gaming PC", "favorite": True}, cookie=cookie)
        self.assertEqual(resp.status, 200)
        self.assertEqual(json.loads(raw)["nickname"], "Gaming PC")
        resp, _ = self.req("PATCH", "/api/devices/%s" % dev["id"], {"ip": "1.2.3.4"}, cookie=cookie)
        self.assertEqual(resp.status, 400)
        resp, raw = self.req("GET", "/api/devices/%s/connect.rdp" % dev["id"], cookie=cookie)
        self.assertEqual(resp.status, 200)
        self.assertIn(b"full address:s:192.168.1.5:3389", raw)
        self.assertIn("Gaming_PC.rdp", resp.getheader("Content-Disposition"))

    def test_post_needs_json_content_type(self):
        cookie = self.login()
        resp, _ = self.req("POST", "/api/scan", {}, cookie=cookie, ctype="text/plain")
        self.assertEqual(resp.status, 400)

    def test_settings_reject_public_subnet(self):
        cookie = self.login()
        resp, _ = self.req("PATCH", "/api/settings", {"cidr": "8.8.8.0/24"}, cookie=cookie)
        self.assertEqual(resp.status, 400)


if __name__ == "__main__":
    unittest.main()
