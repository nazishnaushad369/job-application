@echo off
title JobConnect - Backend Server (Java & SQLite REST API)
cls
echo ==============================================================
echo              JobConnect - Backend REST API Server
echo ==============================================================
echo [INFO] Technology: Java SE 17+ / SQLite via JDBC
echo [INFO] Database:   jobconnect.db
echo [INFO] Server Port: 8080
echo ==============================================================
echo.

if not exist bin mkdir bin

echo [1/2] Compiling Java backend classes...
javac -cp "lib/*" -d bin src/com/jobconnect/model/*.java src/com/jobconnect/repository/*.java src/com/jobconnect/service/*.java src/com/jobconnect/exception/*.java src/com/jobconnect/util/*.java src/com/jobconnect/server/*.java src/com/jobconnect/Main.java

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Backend compilation failed! Please verify Java JDK installation.
    pause
    exit /b %ERRORLEVEL%
)

echo [2/2] Compilation successful.
echo.
echo ==============================================================
echo [SUCCESS] Backend server listening at: http://localhost:8080
echo [INFO] REST API Endpoint: http://localhost:8080/api/
echo [INFO] Health Check:      http://localhost:8080/api/health
echo ==============================================================
echo Keep this terminal window OPEN while using the application.
echo Press Ctrl+C anytime to stop the server.
echo.
java -cp "bin;lib/*" com.jobconnect.server.JobConnectServer

