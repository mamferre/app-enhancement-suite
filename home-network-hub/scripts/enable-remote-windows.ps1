<#
.SYNOPSIS
  Turns on remote access on this Windows PC so the Home Network Hub can
  connect to it.

.DESCRIPTION
  Run in an *Administrator* PowerShell:
      powershell -ExecutionPolicy Bypass -File enable-remote-windows.ps1 [-SSH] [-WakeOnLan]

  - Windows Pro/Enterprise/Education: enables Remote Desktop (RDP) with
    Network Level Authentication, limited to your home network and Tailscale.
  - Windows Home cannot host RDP; the script tells you how to use
    RustDesk or TightVNC instead.
  - Lets the PC answer ping on the home network so the scanner sees it.
  - -SSH        also installs and starts the built-in OpenSSH server.
  - -WakeOnLan  enables "wake on magic packet" on the network adapters and
                turns off Fast Startup (which blocks wake-from-shutdown).
                Wake-on-LAN must ALSO be enabled in the BIOS/UEFI.
#>
#Requires -RunAsAdministrator
param([switch]$SSH, [switch]$WakeOnLan)

$ErrorActionPreference = 'Stop'
# Home network + Tailscale's address range.  Nothing from the internet.
$allowed = @('LocalSubnet', '100.64.0.0/10')

function Say($msg, $color = 'Gray') { Write-Host $msg -ForegroundColor $color }

$edition = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion').EditionID
Say "Windows edition: $edition"

# --- Network profile ---------------------------------------------------------
$public = Get-NetConnectionProfile | Where-Object NetworkCategory -eq 'Public'
if ($public) {
    Say "WARNING: '$($public.Name -join ', ')' is set to a Public network. Windows blocks most" Yellow
    Say "incoming connections there. If this is your home network, switch it to Private:" Yellow
    Say "  Settings > Network & internet > (your connection) > Network profile type: Private" Yellow
}

# --- Ping (so the scanner can see this PC) ------------------------------------
foreach ($rule in 'FPS-ICMP4-ERQ-In', 'FPS-ICMP4-ERQ-In-NoScope') {
    try {
        Enable-NetFirewallRule -Name $rule -ErrorAction Stop
        Set-NetFirewallRule -Name $rule -RemoteAddress $allowed -ErrorAction Stop
    } catch { }
}
Say 'Ping replies enabled for the home network.' Green

# --- Remote Desktop ----------------------------------------------------------
if ($edition -like 'Core*') {
    Say ''
    Say 'This is Windows HOME, which cannot accept Remote Desktop connections.' Yellow
    Say 'Pick one of these instead (both work from your phone):' Yellow
    Say '  * RustDesk (easiest, free):  winget install RustDesk.RustDesk'
    Say '      then in RustDesk: Settings > Security > enable "Direct IP access" and set a'
    Say '      permanent password. The hub shows it with a RUSTDESK tag.'
    Say '  * TightVNC (works inside the hub''s browser view via Guacamole):'
    Say '      winget install GlavSoft.TightVNC   then set a VNC password in its settings.'
} else {
    Set-ItemProperty 'HKLM:\System\CurrentControlSet\Control\Terminal Server' -Name fDenyTSConnections -Value 0
    # Network Level Authentication: credentials are checked before a session starts.
    Set-ItemProperty 'HKLM:\System\CurrentControlSet\Control\Terminal Server\WinStations\RDP-Tcp' -Name UserAuthentication -Value 1
    # "@FirewallAPI.dll,-28752" is the language-independent name of the Remote Desktop rule group.
    Enable-NetFirewallRule -Group '@FirewallAPI.dll,-28752'
    Get-NetFirewallRule -Group '@FirewallAPI.dll,-28752' | Set-NetFirewallRule -RemoteAddress $allowed
    Say 'Remote Desktop enabled (home network and Tailscale only).' Green
    Say "  Sign in from the phone as: $env:USERNAME  (Microsoft account? use its e-mail + password, not your PIN)"
    Say '  If sign-in fails on Windows 11, turn OFF: Settings > Accounts > Sign-in options >'
    Say '  "For improved security, only allow Windows Hello sign-in for Microsoft accounts".'
}

# --- OpenSSH server ----------------------------------------------------------
if ($SSH) {
    $cap = Get-WindowsCapability -Online -Name 'OpenSSH.Server*' | Select-Object -First 1
    if ($cap.State -ne 'Installed') {
        Say 'Installing OpenSSH server (takes a minute)...'
        Add-WindowsCapability -Online -Name $cap.Name | Out-Null
    }
    Set-Service sshd -StartupType Automatic
    Start-Service sshd
    if (Get-NetFirewallRule -Name 'OpenSSH-Server-In-TCP' -ErrorAction SilentlyContinue) {
        Set-NetFirewallRule -Name 'OpenSSH-Server-In-TCP' -Enabled True -RemoteAddress $allowed
    } else {
        New-NetFirewallRule -Name 'OpenSSH-Server-In-TCP' -DisplayName 'OpenSSH Server (sshd)' `
            -Direction Inbound -Protocol TCP -LocalPort 22 -Action Allow -RemoteAddress $allowed | Out-Null
    }
    Say 'OpenSSH server running on port 22.' Green
}

# --- Wake-on-LAN -------------------------------------------------------------
if ($WakeOnLan) {
    Set-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power' -Name HiberbootEnabled -Value 0
    foreach ($nic in Get-NetAdapter -Physical | Where-Object Status -eq 'Up') {
        try {
            Set-NetAdapterPowerManagement -Name $nic.Name -WakeOnMagicPacket Enabled -ErrorAction Stop
            Say "Wake-on-LAN enabled on $($nic.Name) ($($nic.MacAddress))." Green
        } catch {
            Say "Could not set Wake-on-LAN on $($nic.Name); set it in Device Manager > adapter > Power Management." Yellow
        }
    }
    Say 'Fast Startup turned off. Also enable "Wake on LAN" / "Power on by PCI-E" in the BIOS.' Yellow
    Say 'Note: Wi-Fi adapters usually cannot wake a PC from shutdown; use Ethernet.' Yellow
}

Say ''
Say 'Done. Tap "Scan" in the Home Network Hub to see this PC''s new remote-access options.' Cyan
