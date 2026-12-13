@echo off
cd /d "%~dp0"
if not exist "node_modules\.bin\vite.cmd" (
  call npm.cmd ci
  if errorlevel 1 goto failed
)
if not exist "dist\index.html" (
  call npm.cmd run build
  if errorlevel 1 goto failed
)
call npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort --open
if not errorlevel 1 exit /b 0
:failed
echo If Greenwood is already running, open http://127.0.0.1:4173/ in your browser.
pause
