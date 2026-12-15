@echo off
setlocal
cd /d "%~dp0"
title Full-Court Peek

node --version >nul 2>nul
if not errorlevel 1 (
  node tools\serve.mjs
  goto done
)
py -3 --version >nul 2>nul
if not errorlevel 1 (
  py -3 tools\serve.py
  goto done
)
python -c "import sys" >nul 2>nul
if not errorlevel 1 (
  python tools\serve.py
  goto done
)
echo.
echo Could not find Node.js or Python on this computer.
echo Install Node.js from https://nodejs.org/ then double-click run.bat again.

:done
echo.
pause
