param([string]$Dir)
$ErrorActionPreference = 'Stop'
$log = Join-Path $Dir 'instalar.log'
Start-Transcript -Path $log -Force | Out-Null
try {
  New-Item -ItemType Directory -Force 'C:\VirtualDisplayDriver' | Out-Null
  Copy-Item (Join-Path $Dir 'x\vdd_settings.xml') 'C:\VirtualDisplayDriver\vdd_settings.xml' -Force
  $inf = Join-Path $Dir 'x\MttVDD.inf'
  Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Text;
public static class Vdd {
  [StructLayout(LayoutKind.Sequential)] public struct SP_DEVINFO_DATA { public int cbSize; public Guid ClassGuid; public int DevInst; public IntPtr Reserved; }
  [DllImport("setupapi.dll", SetLastError=true)] static extern IntPtr SetupDiCreateDeviceInfoList(ref Guid g, IntPtr h);
  [DllImport("setupapi.dll", SetLastError=true, CharSet=CharSet.Unicode)] static extern bool SetupDiCreateDeviceInfoW(IntPtr s, string name, ref Guid g, string desc, IntPtr h, int flags, ref SP_DEVINFO_DATA d);
  [DllImport("setupapi.dll", SetLastError=true, CharSet=CharSet.Unicode)] static extern bool SetupDiSetDeviceRegistryPropertyW(IntPtr s, ref SP_DEVINFO_DATA d, int prop, byte[] buf, int size);
  [DllImport("setupapi.dll", SetLastError=true)] static extern bool SetupDiCallClassInstaller(int fn, IntPtr s, ref SP_DEVINFO_DATA d);
  [DllImport("newdev.dll", SetLastError=true, CharSet=CharSet.Unicode)] static extern bool UpdateDriverForPlugAndPlayDevicesW(IntPtr h, string hwid, string inf, int flags, out bool reboot);
  public static string Install(string inf) {
    Guid g = new Guid("4D36E968-E325-11CE-BFC1-08002BE10318");
    IntPtr s = SetupDiCreateDeviceInfoList(ref g, IntPtr.Zero);
    SP_DEVINFO_DATA d = new SP_DEVINFO_DATA(); d.cbSize = Marshal.SizeOf(d);
    if (!SetupDiCreateDeviceInfoW(s, "Display", ref g, null, IntPtr.Zero, 1, ref d)) return "create " + Marshal.GetLastWin32Error();
    byte[] hw = Encoding.Unicode.GetBytes("Root\\MttVDD\0\0");
    if (!SetupDiSetDeviceRegistryPropertyW(s, ref d, 1, hw, hw.Length)) return "prop " + Marshal.GetLastWin32Error();
    if (!SetupDiCallClassInstaller(0x19, s, ref d)) return "register " + Marshal.GetLastWin32Error();
    bool rb; if (!UpdateDriverForPlugAndPlayDevicesW(IntPtr.Zero, "Root\\MttVDD", inf, 1, out rb)) return "update " + Marshal.GetLastWin32Error();
    return "ok reboot=" + rb;
  }
}
'@
  if (Get-PnpDevice -ErrorAction SilentlyContinue | Where-Object { $_.HardwareID -contains 'Root\MttVDD' }) { 'ja instalado' }
  else { [Vdd]::Install($inf) }
} catch { "ERRO: $_" }
Stop-Transcript | Out-Null
