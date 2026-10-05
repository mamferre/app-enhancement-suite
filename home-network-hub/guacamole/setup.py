#!/usr/bin/env python3
"""One-time setup for the Guacamole remote-desktop gateway.

    python setup.py

1. Generates the database schema and a random database password.
2. Starts Guacamole with Docker Compose.
3. Replaces the default guacadmin/guacadmin login with a random password.
4. Saves the Guacamole URL and login into the hub's settings, so the hub can
   create a connection for every computer it finds.

Needs Docker (Docker Desktop on Windows/macOS).  Safe to run again: steps
that are already done are skipped.
"""

import json
import os
import secrets
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "hub"))

import scanner  # noqa: E402  (for the LAN address)

IMAGE = "guacamole/guacamole:1.5.5"
HUB_CONFIG = os.path.join(HERE, "..", "data", "config.json")
ENV_FILE = os.path.join(HERE, ".env")
INITDB = os.path.join(HERE, "initdb", "001-schema.sql")


def run(cmd, **kw):
    print("  $ " + " ".join(cmd))
    return subprocess.run(cmd, check=True, **kw)


def compose_cmd():
    for cmd in (["docker", "compose"], ["docker-compose"]):
        try:
            subprocess.run(cmd + ["version"], check=True, capture_output=True)
            return cmd
        except (OSError, subprocess.CalledProcessError):
            continue
    sys.exit("Docker Compose not found. Install Docker Desktop (Windows/macOS) or "
             "docker + the compose plugin (Linux), then run this again.")


def read_env():
    env = {}
    if os.path.exists(ENV_FILE):
        with open(ENV_FILE) as fh:
            for line in fh:
                if "=" in line and not line.startswith("#"):
                    k, v = line.strip().split("=", 1)
                    env[k] = v
    return env


def write_env(env):
    with open(ENV_FILE, "w") as fh:
        for k, v in env.items():
            fh.write("%s=%s\n" % (k, v))
    try:
        os.chmod(ENV_FILE, 0o600)
    except OSError:
        pass


def api(base, method, path, data=None, token=None, form=False):
    url = base + path + (("?token=" + urllib.parse.quote(token)) if token else "")
    headers = {}
    body = None
    if data is not None:
        if form:
            body = urllib.parse.urlencode(data).encode()
            headers["Content-Type"] = "application/x-www-form-urlencoded"
        else:
            body = json.dumps(data).encode()
            headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=body, method=method, headers=headers)
    with urllib.request.urlopen(req, timeout=10) as resp:
        raw = resp.read()
    return json.loads(raw) if raw.strip() else None


def login(base, user, password):
    try:
        return api(base, "POST", "/api/tokens", {"username": user, "password": password}, form=True)
    except urllib.error.HTTPError:
        return None


def wait_until_up(base, seconds=180):
    print("Waiting for Guacamole to start (first start can take a minute)...")
    deadline = time.time() + seconds
    while time.time() < deadline:
        try:
            urllib.request.urlopen(base + "/", timeout=5).read()
            return
        except (urllib.error.URLError, OSError):
            time.sleep(3)
    sys.exit("Guacamole did not come up. Check: docker compose logs guacamole")


def save_hub_config(url, user, password):
    os.makedirs(os.path.dirname(HUB_CONFIG), exist_ok=True)
    cfg = {}
    if os.path.exists(HUB_CONFIG):
        with open(HUB_CONFIG) as fh:
            cfg = json.load(fh)
    cfg["guacamole"] = {"url": url, "username": user, "password": password}
    with open(HUB_CONFIG, "w") as fh:
        json.dump(cfg, fh, indent=2, sort_keys=True)
    try:
        os.chmod(HUB_CONFIG, 0o600)
    except OSError:
        pass


def main():
    os.chdir(HERE)
    compose = compose_cmd()
    env = read_env()

    if not os.path.exists(INITDB):
        print("Generating the Guacamole database schema...")
        os.makedirs(os.path.dirname(INITDB), exist_ok=True)
        out = run(["docker", "run", "--rm", IMAGE, "/opt/guacamole/bin/initdb.sh", "--postgresql"],
                  capture_output=True).stdout
        with open(INITDB, "wb") as fh:
            fh.write(out)

    env.setdefault("GUAC_DB_PASSWORD", secrets.token_urlsafe(24))
    env.setdefault("GUAC_PORT", "8080")
    write_env(env)

    print("Starting Guacamole...")
    run(compose + ["up", "-d"])

    local = "http://127.0.0.1:%s/guacamole" % env["GUAC_PORT"]
    wait_until_up(local)

    admin_pw = env.get("GUAC_ADMIN_PASSWORD")
    # Retry login for a while: the web app answers before the DB is ready.
    session = None
    for _ in range(40):
        session = login(local, "guacadmin", admin_pw) if admin_pw else None
        if not session:
            session = login(local, "guacadmin", "guacadmin")
            if session:
                new_pw = admin_pw or secrets.token_urlsafe(18)
                api(local, "PUT", "/api/session/data/%s/users/guacadmin/password" % session["dataSource"],
                    {"oldPassword": "guacadmin", "newPassword": new_pw}, token=session["authToken"])
                env["GUAC_ADMIN_PASSWORD"] = admin_pw = new_pw
                write_env(env)
                print("Replaced the default guacadmin password.")
        if session:
            break
        time.sleep(3)
    if not session:
        sys.exit("Could not log in to Guacamole as guacadmin. If you changed its password "
                 "yourself, put it in guacamole/.env as GUAC_ADMIN_PASSWORD=... and rerun.")

    lan_ip = scanner.primary_ipv4() or "127.0.0.1"
    url = "http://%s:%s/guacamole" % (lan_ip, env["GUAC_PORT"])
    save_hub_config(url, "guacadmin", admin_pw)

    print()
    print("Guacamole is ready:  %s" % url)
    print("  username: guacadmin")
    print("  password: %s   (also saved in guacamole/.env)" % admin_pw)
    print("The hub has been configured to use it. Restart the hub if it is running,")
    print("then tap Scan: every RDP/VNC/SSH computer gets a 'Control' button.")


if __name__ == "__main__":
    main()
