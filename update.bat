@echo off
cd /d "%~dp0"
echo Updating Birdgame from GitHub...
git pull
echo.
echo Update finished. If there were no changes, you already have the latest version.
pause
