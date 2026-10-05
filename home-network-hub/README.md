# Home Network Hub

Find every computer on your home network and **view, control and wake any of
them from your phone** (built and tested for an ASUS ROG Phone 3, but any phone,
tablet or laptop with a browser works).

```
  ROG Phone 3 (Chrome)                     Your home network
 ┌──────────────────┐                ┌────────────────────────────────────────────┐
 │ Home Network Hub │──── Wi-Fi ────▶│ Hub computer (always on)                   │
 │ dashboard (PWA)  │   or Tailscale │  ├─ hub.py   :8765  scan · map · wake · UI │
 │                  │                │  └─ Guacamole :8080 RDP/VNC/SSH → browser  │
 └──────────────────┘                │        │                                   │
                                     │        ├──▶ Gaming PC   (RDP 3389)         │
                                     │        ├──▶ Mac         (VNC 5900)         │
                                     │        └──▶ Linux box   (SSH 22)           │
                                     └────────────────────────────────────────────┘
```

| Piece | What it does |
|---|---|
| `hub/scanner.py` | Discovers every device (ping + ARP + port probes), names it (NetBIOS, mDNS, DNS), identifies its vendor and type, and finds which remote-access services it offers. |
| `hub/hub.py` | Password-protected phone dashboard: device list, network map, nicknames, rescans every 15 min, Wake-on-LAN, `.rdp` downloads, app deep links. |
| `guacamole/` | [Apache Guacamole](https://guacamole.apache.org/) in Docker. It turns RDP/VNC/SSH into a web page, so you **view and operate computers inside the phone's browser with no app installed**. The hub creates a Guacamole connection for every computer automatically. |
| `scripts/` | One-shot scripts that switch on remote access on Windows and Linux computers. |

Everything except Guacamole is plain Python 3.8+ standard library: no `pip install`.

---

## Quick start (about 20 minutes)

### 1. Pick the hub computer
Use one computer that stays on: a desktop, a mini-PC, a NAS or a Raspberry Pi 4/5.
It needs **Python 3.8+**, and **Docker** for the in-browser control (step 4).
Wired Ethernet is best.

Copy this `home-network-hub` folder onto it (clone the repo, or download the ZIP from GitHub).

### 2. Start the hub
```bash
./start.sh            # macOS / Linux
start.bat             # Windows (double-click). Allow Python through the firewall on *Private* networks.
```
The first run prints your **dashboard password** and the address to open, for example:
```
 First run: your dashboard password is:  q3Vx9_kLm2Pa
Home Network Hub is running. Open one of these on your phone:
   http://192.168.1.10:8765
```
On the phone, open that address in **Chrome**, enter the password, and the first
scan starts on its own. You stay signed in for 30 days.

> Change the password any time with `python hub/hub.py --set-password` (this signs out every device).

### 3. Turn on remote access on each computer you want to control
The dashboard shows a hint on every computer that has no remote access enabled.

| Computer | What to do | Result in the hub |
|---|---|---|
| **Windows Pro / Enterprise / Education** | Admin PowerShell: `powershell -ExecutionPolicy Bypass -File scripts\enable-remote-windows.ps1 -WakeOnLan`  (add `-SSH` for a terminal too) | `RDP` → full desktop |
| **Windows Home** | Home edition cannot host RDP. Install **TightVNC** (`winget install GlavSoft.TightVNC`, set a password) to control it in the browser, **or** **RustDesk** (`winget install RustDesk.RustDesk`, then Settings → Security → *Enable direct IP access* + a permanent password) to use the RustDesk phone app. | `VNC` or `RUSTDESK` |
| **Mac** | System Settings → General → Sharing → **Screen Sharing** on → ⓘ → *Computer Settings* → tick **"VNC viewers may control screen with password"** and set one. Optionally also **Remote Login** (SSH). | `VNC` (+ `SSH`) |
| **Linux** | `sudo scripts/enable-remote-linux.sh` (SSH) or `sudo scripts/enable-remote-linux.sh --rdp` (SSH + full desktop via xrdp) | `SSH` (+ `RDP`) |

Then tap **Scan**.

### 4. View and control computers in the browser (Guacamole)
On the hub computer, with Docker running:
```bash
cd guacamole
python3 setup.py        # Windows: py -3 setup.py
```
This downloads Guacamole, creates its database, **replaces the default
`guacadmin/guacadmin` login with a random password** (printed and saved in
`guacamole/.env`), and configures the hub to use it. Restart the hub and tap
**Scan**. Every RDP/VNC/SSH computer now has a red **Control** /
**Terminal** button that opens it in a new browser tab. The first time, sign in
to Guacamole with the `guacadmin` password it printed.

Guacamole asks for the *target computer's* username and password when you
connect. The hub never stores those.

### 5. Set up the ROG Phone 3
1. In Chrome on the phone, open the hub address → ⋮ menu → **Add to Home screen**. It now opens full-screen like an app.
2. In a Guacamole session, **swipe right from the left edge** to open its menu. From there you can:
   - **Input method → Text input**, which uses the phone keyboard, or **On-screen keyboard**, which has Ctrl/Alt/Win/Esc/F-keys.
   - **Mouse emulation → Touchpad** (drag to move a pointer, tap to click) or **Touchscreen** (tap where you want to click).
   - Ctrl+Alt+Del, clipboard, disconnect.
3. Turn the phone sideways: the remote screen resizes to fit (RDP).
4. Optional native apps (the hub's **RDP app / VNC app / SSH app** buttons open them): Microsoft *Windows App*/*Remote Desktop*, *RealVNC Viewer* or *bVNC*, *Termius* or *JuiceSSH*, *RustDesk*. The **.rdp file** button is a fallback for the Microsoft app.

---

## Access from anywhere (outside the house)

**Never port-forward 3389, 5900, 8080 or 8765 on your router.** Exposed RDP and
VNC ports are attacked constantly. Use [Tailscale](https://tailscale.com) (free
for personal use, encrypted, no router changes):

1. Install Tailscale on the **hub computer** and sign in. Make it a *subnet router* for your home network:
   ```bash
   # Linux: enable IP forwarding first (see Tailscale's "subnet routers" docs), then:
   sudo tailscale up --advertise-routes=192.168.1.0/24     # use the subnet the hub shows
   # Windows/macOS: same `tailscale up --advertise-routes=...` from an admin terminal
   ```
2. In the Tailscale admin console → *Machines* → the hub → *Edit route settings* → approve the route.
3. Install **Tailscale** on the ROG Phone 3 from the Play Store and sign in with the same account.
4. Done: the exact same `http://192.168.1.10:8765` home-screen icon and all Control buttons now work on mobile data or any Wi-Fi.

Tailscale encrypts everything between the phone and home. Inside the house the
dashboard uses plain HTTP, which your Wi-Fi encryption protects. If you also want
HTTPS, `tailscale serve` can put a certificate in front of the hub.

---

## Keep the hub running after a reboot

**Windows** (admin Command Prompt; adjust both paths):
```bat
schtasks /Create /TN "Home Network Hub" /SC ONSTART /RU SYSTEM /RL HIGHEST ^
  /TR "\"C:\Program Files\Python312\pythonw.exe\" \"C:\home-network-hub\hub\hub.py\""
```

**Linux** (`/etc/systemd/system/home-network-hub.service`, then `sudo systemctl enable --now home-network-hub`):
```ini
[Unit]
Description=Home Network Hub
After=network-online.target
Wants=network-online.target

[Service]
ExecStart=/usr/bin/python3 /opt/home-network-hub/hub/hub.py
Restart=on-failure
User=YOUR_USER

[Install]
WantedBy=multi-user.target
```

**macOS:** System Settings → General → Login Items → add `start.sh`, or create a `launchd` agent.

Guacamole restarts on its own (`restart: unless-stopped`) whenever Docker starts.

---

## Wake-on-LAN
Every offline device with a known MAC address gets a **Wake** button. The hub
sends the magic packet from inside the house, so this also works over Tailscale.
For it to work:
- BIOS/UEFI: enable *Wake on LAN* / *Power On by PCI-E*. On ASUS boards this is usually under *Advanced → APM*.
- Windows: run the enable script with `-WakeOnLan`, which enables the adapter setting and turns off Fast Startup.
- Use **Ethernet**: most Wi-Fi adapters cannot wake a computer that is shut down.

---

## Security model
- **Scans only private networks** (192.168.x, 10.x, 172.16–31.x), at most a /22, unless you pass `--allow-public` to the command-line scanner. Only scan networks you own.
- Dashboard: password hashed with PBKDF2-SHA256 (200k rounds). Sessions use random tokens in `HttpOnly; SameSite=Strict` cookies, and only token hashes are stored on disk. Password guessing is throttled, and every change requires a JSON request (CSRF protection).
- The hub **never stores passwords for your computers**. Guacamole prompts for them, and you can choose to save them in Guacamole.
- The Windows/Linux scripts allow RDP/SSH **only from the local subnet and Tailscale** (100.64.0.0/10).
- `data/` (inventory, settings, Guacamole admin password) and `guacamole/.env` are git-ignored and written with owner-only permissions.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Phone can't open the dashboard | Phone and hub must be on the same network (guest Wi-Fi is usually isolated). Allow Python in the hub's firewall. Check the IP the hub printed. |
| A computer is missing | Make sure it's awake. On Windows, set the network to **Private**. Run the enable script, which allows ping. Phones and tablets often sleep their Wi-Fi, so tap Scan again. |
| Wrong subnet scanned (VPN, Docker, several adapters) | ⚙ Settings → Subnet, e.g. `192.168.1.0/24`. |
| RDP to Windows: "authentication error" | Use the Microsoft-account **e-mail and password** (not the PIN). On Windows 11, turn off *"only allow Windows Hello sign-in"*. |
| Guacamole "connection error" for a Mac | Enable *"VNC viewers may control screen with password"* (step 3). |
| Vendor names show as unknown | `python hub/scanner.py --update-oui` downloads the full IEEE vendor list. |
| Guacamole sync failed | Is Docker running? Try `docker compose ps` in `guacamole/`, and check the URL in ⚙ Settings. |

---

## Command-line scanner
```bash
python3 hub/scanner.py                      # auto-detect subnet, print a table
python3 hub/scanner.py --cidr 192.168.1.0/24 --json > network.json
python3 hub/scanner.py --update-oui         # better vendor names (downloads ~6 MB)
```

## Tests
```bash
python3 -m unittest discover tests
```
