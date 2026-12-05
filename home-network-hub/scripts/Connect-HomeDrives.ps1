<#
.SYNOPSIS
  Reconnects the MediaVault network drives, at home or away.

.DESCRIPTION
  Run from a normal (NOT administrator) PowerShell window:

      powershell -ExecutionPolicy Bypass -File Connect-HomeDrives.ps1

  It checks that Tailscale is signed in (and opens the sign-in page if not),
  warns when ProtonVPN is in the way, picks the route that works (Tailscale
  name, or MediaVault's home address when you are on the home Wi-Fi), and
  reconnects every drive in $Drives. Drives already connected are left alone.

  -InstallAtLogon   also run it automatically, quietly, every time you log in.
  -UninstallAtLogon remove that automatic run.
  -Quiet            no pauses or prompts (used by the logon task).
#>
param([switch]$InstallAtLogon, [switch]$UninstallAtLogon, [switch]$Quiet)

# --- Your setup ---------------------------------------------------------------
$TailscaleHost = 'mediavault.tail6eef3f.ts.net'   # works anywhere via Tailscale
$HomeAddress   = '192.168.50.165'                 # works only on the home Wi-Fi
$Drives = [ordered]@{
    'F' = 'Family-Photos'
    'L' = 'EBookConstructionLibrary'
    'M' = 'SDD3T'
    'P' = 'SDF5T'
    'S' = 'SharePoint'
    'U' = 'Software'
    'V' = 'VM'
    'W' = 'Work'
    'Y' = 'Claude'
}
$TaskName = 'Connect MediaVault drives'
# -------------------------------------------------------------------------------

function Say($msg, $color = 'Gray') { Write-Host $msg -ForegroundColor $color }

function Test-Port($hostName, $port = 445) {
    try {
        $client = New-Object System.Net.Sockets.TcpClient
        $task = $client.ConnectAsync($hostName, $port)
        $ok = $task.Wait(3000) -and $client.Connected
        $client.Close()
        return $ok
    } catch { return $false }
}

function Get-TailscaleExe {
    $cmd = Get-Command tailscale -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    $default = Join-Path $env:ProgramFiles 'Tailscale\tailscale.exe'
    if (Test-Path $default) { return $default }
    return $null
}

function Get-TailscaleState($exe) {
    try {
        return ((& $exe status --json 2>$null) | Out-String | ConvertFrom-Json).BackendState
    } catch { return 'Unknown' }
}

# --- Logon task install / uninstall --------------------------------------------
if ($UninstallAtLogon) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
    Say "Removed the automatic logon task." Green
    return
}
if ($InstallAtLogon) {
    $script = $MyInvocation.MyCommand.Path
    $action = New-ScheduledTaskAction -Execute 'powershell.exe' `
        -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`" -Quiet"
    $trigger = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
    $trigger.Delay = 'PT45S'   # give Wi-Fi and Tailscale time to come up
    $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
        -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 5)
    $principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
    Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings `
        -Principal $principal -Force | Out-Null
    Say "Installed: the drives will reconnect automatically 45 seconds after each login." Green
}

# --- Administrator check ---------------------------------------------------------
$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()
           ).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if ($isAdmin) {
    Say "WARNING: this window is running as Administrator." Yellow
    Say "Drives mapped here will NOT show up in File Explorer. Close it and run the script" Yellow
    Say "from a normal PowerShell window (Start > type PowerShell > Enter, not 'Run as administrator')." Yellow
    if (-not $Quiet) { Read-Host 'Press Enter to continue anyway, or Ctrl+C to stop' | Out-Null }
}

# --- 1. Tailscale -----------------------------------------------------------------
$ts = Get-TailscaleExe
$proton = Get-NetAdapter -Name 'ProtonVPN' -ErrorAction SilentlyContinue | Where-Object Status -eq 'Up'
if (-not $ts) {
    Say "Tailscale is not installed; only the home Wi-Fi route can work." Yellow
} else {
    $state = Get-TailscaleState $ts
    if ($state -eq 'Stopped') {
        Say "Tailscale is switched off - turning it on..."
        & $ts up 2>&1 | Out-Null
        Start-Sleep -Seconds 5
        $state = Get-TailscaleState $ts
    }
    if ($state -eq 'NeedsLogin' -or $state -eq 'NoState') {
        Say "Tailscale is signed out." Yellow
        if ($proton) {
            Say "ProtonVPN is connected and has blocked Tailscale's sign-in before." Yellow
            Say "Disconnect ProtonVPN now, then press Enter (you can reconnect it afterwards)." Yellow
        }
        if (-not $Quiet) {
            if ($proton) { Read-Host 'Press Enter when ProtonVPN is disconnected' | Out-Null }
            Say "Opening the Tailscale sign-in page: choose 'Sign in with Google' as marcelo.amf@gmail.com"
            Start-Process $ts -ArgumentList 'login' -WindowStyle Hidden
            for ($i = 0; $i -lt 60 -and $state -ne 'Running'; $i++) {
                Start-Sleep -Seconds 3
                $state = Get-TailscaleState $ts
            }
        }
    }
    if ($state -eq 'Running') { Say "Tailscale: connected." Green }
    else { Say "Tailscale: not connected (state: $state)." Yellow }
}

# --- 2. Pick the route to MediaVault ------------------------------------------------
$server = $null
if (Test-Port $TailscaleHost) {
    $server = $TailscaleHost
    Say "MediaVault reachable through Tailscale." Green
} elseif (Test-Port $HomeAddress) {
    $server = $HomeAddress
    Say "MediaVault reachable on the home Wi-Fi ($HomeAddress); Tailscale route is down." Yellow
} else {
    Say "Cannot reach MediaVault by either route." Red
    if ($proton) {
        Say " - ProtonVPN is connected: check Settings > Split tunneling is ON, Exclude mode," Red
        Say "   with the 2 Tailscale apps and 100.64.0.0/10. Or disconnect ProtonVPN and run this again." Red
    }
    if ($ts -and (Get-TailscaleState $ts) -eq 'Running') {
        Say " - Tailscale is connected, so MediaVault itself may be off. Check 'tailscale status'." Red
    }
    if (-not $Quiet) { Read-Host 'Press Enter to close' | Out-Null }
    exit 1
}

# --- 3. Reconnect the drives ----------------------------------------------------------
$existing = @{}
foreach ($m in Get-SmbMapping -ErrorAction SilentlyContinue) {
    $existing[$m.LocalPath.TrimEnd(':').ToUpper()] = $m
}
$askedForLogin = $false
$results = @()
foreach ($letter in $Drives.Keys) {
    $want = "\\$server\$($Drives[$letter])"
    $have = $existing[$letter]
    if ($have -and $have.RemotePath -eq $want -and $have.Status -eq 'OK') {
        $results += [pscustomobject]@{ Drive = "${letter}:"; Share = $want; Result = 'already connected' }
        continue
    }
    if ($have) { net use "${letter}:" /delete /y 2>&1 | Out-Null }   # only this letter
    $out = net use "${letter}:" $want /persistent:yes 2>&1 | Out-String
    if ($LASTEXITCODE -ne 0 -and $out -match 'System error (5|86|1326)\b' -and -not $askedForLogin -and -not $Quiet) {
        # Wrong or missing credentials: ask once, save in Windows Credential Manager, retry.
        $askedForLogin = $true
        $cred = Get-Credential -Message "MediaVault username and password (saved in Windows Credential Manager)"
        if ($cred) {
            cmdkey /add:$server /user:$($cred.UserName) /pass:$($cred.GetNetworkCredential().Password) | Out-Null
            $out = net use "${letter}:" $want /persistent:yes 2>&1 | Out-String
        }
    }
    $results += [pscustomobject]@{
        Drive  = "${letter}:"
        Share  = $want
        Result = $(if ($LASTEXITCODE -eq 0) { 'connected' } else { ($out -split "`r?`n" | Where-Object { $_ } | Select-Object -First 1) })
    }
}

$results | Format-Table -AutoSize
$failed = @($results | Where-Object { $_.Result -notin 'connected', 'already connected' })
if ($failed.Count -eq 0) {
    Say "All $($Drives.Count) drives are connected." Green
} else {
    Say "$($failed.Count) drive(s) failed - see the Result column above." Red
}
if ($server -eq $HomeAddress) {
    Say "Note: these mappings use the home address and will not work away from home." Yellow
    Say "Run this script again once Tailscale is signed in to switch them back." Yellow
}
if (-not $Quiet) { Read-Host 'Press Enter to close' | Out-Null }
