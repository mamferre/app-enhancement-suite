#!/usr/bin/env bash
# Turns on remote access on a Linux computer so the Home Network Hub can
# connect to it.
#
#   sudo ./enable-remote-linux.sh          # SSH (terminal)
#   sudo ./enable-remote-linux.sh --rdp    # SSH + xrdp (full desktop over RDP)
set -euo pipefail

if [[ $EUID -ne 0 ]]; then
  echo "Run with sudo: sudo $0 $*" >&2
  exit 1
fi

WANT_RDP=0
[[ "${1:-}" == "--rdp" ]] && WANT_RDP=1

if command -v apt-get >/dev/null; then
  PKG_INSTALL="apt-get install -y"; apt-get update -qq; SSH_PKG=openssh-server
elif command -v dnf >/dev/null; then
  PKG_INSTALL="dnf install -y"; SSH_PKG=openssh-server
elif command -v pacman >/dev/null; then
  PKG_INSTALL="pacman -S --noconfirm --needed"; SSH_PKG=openssh
elif command -v zypper >/dev/null; then
  PKG_INSTALL="zypper install -y"; SSH_PKG=openssh
else
  echo "Unknown package manager; install an SSH server (and xrdp) manually." >&2
  exit 1
fi

$PKG_INSTALL "$SSH_PKG"
# The service is "ssh" on Debian/Ubuntu and "sshd" elsewhere.
systemctl enable --now ssh 2>/dev/null || systemctl enable --now sshd
echo "SSH server running on port 22."

if [[ $WANT_RDP == 1 ]]; then
  $PKG_INSTALL xrdp
  systemctl enable --now xrdp
  # Debian/Ubuntu: xrdp needs to read the TLS key.
  getent group ssl-cert >/dev/null && adduser xrdp ssl-cert >/dev/null 2>&1 || true
  echo "xrdp running on port 3389. Log OUT of the desktop locally before connecting"
  echo "over RDP: most desktops refuse a second session for the same user."
fi

# Open the firewall for the home network only.
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  for net in 10.0.0.0/8 172.16.0.0/12 192.168.0.0/16 100.64.0.0/10; do
    ufw allow from "$net" to any port 22 proto tcp >/dev/null
    [[ $WANT_RDP == 1 ]] && ufw allow from "$net" to any port 3389 proto tcp >/dev/null
  done
  echo "ufw: allowed from private networks and Tailscale."
elif command -v firewall-cmd >/dev/null && firewall-cmd --state >/dev/null 2>&1; then
  firewall-cmd --permanent --add-service=ssh >/dev/null
  [[ $WANT_RDP == 1 ]] && firewall-cmd --permanent --add-port=3389/tcp >/dev/null
  firewall-cmd --reload >/dev/null
  if [[ $WANT_RDP == 1 ]]; then echo "firewalld: opened SSH and RDP."; else echo "firewalld: opened SSH."; fi
fi

echo
echo "Done. Tap Scan in the Home Network Hub to see this computer's new options."
echo "Tip: set its SSH username in the hub (Edit) so the terminal opens ready to log in."
