@echo off
rem Double-click to preview the site on this laptop (needs Node.js).
cd /d "%~dp0"
start "" http://localhost:8080/
node tools\serve.js 8080
pause
