@echo off
title JobConnect - Frontend Web Portal
cls
echo ==============================================================
echo             JobConnect - Frontend Web Portal
echo ==============================================================
echo [INFO] Launching JobConnect Web Client in your default browser...
echo [INFO] Portal URL: http://localhost:8080/index.html
echo.
echo NOTE: Make sure 'run_backend.bat' is running in another terminal
echo       so that the SQLite database and REST APIs are active!
echo ==============================================================
echo.

start http://localhost:8080/index.html

echo [OK] Browser opened successfully. You may close this window.
timeout /t 5 >nul
