@echo off
cd /d "%~dp0"
start "20902 Closet Local Server" /min py -3 -m http.server 8000 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" "http://localhost:8000/index.html"