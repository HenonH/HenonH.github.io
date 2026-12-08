@echo off
title Portfolio Editor
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;C:\Program Files\Git\cmd;%PATH%"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting the portfolio editor. Close this window to stop it.
call npm run edit
