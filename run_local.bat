@echo off
cd /d "%~dp0"
echo Starting Birdgame website at http://localhost:8000
start "" http://localhost:8000
python -m http.server 8000
pause
