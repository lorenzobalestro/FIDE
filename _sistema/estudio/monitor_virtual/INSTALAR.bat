@echo off
cd /d "%~dp0"
net session >nul 2>&1
if errorlevel 1 (
  echo Pedindo permissao de administrador...
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)
echo Instalando monitor virtual...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0instalar_vdd.ps1" -Dir "%~dp0."
echo.
type "%~dp0instalar.log"
echo.
echo PRONTO. Pode fechar.
pause
