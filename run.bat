@echo off
title JobConnect - Full Stack Application
cls
echo ==============================================================
echo               JobConnect - Full Stack Portal
echo          Java REST Backend + SQLite + Web Frontend
echo ==============================================================
echo.

if not exist bin mkdir bin

echo [1/2] Compiling Java backend source files...
javac -cp "lib/*" -d bin src/com/jobconnect/model/*.java src/com/jobconnect/repository/*.java src/com/jobconnect/service/*.java src/com/jobconnect/exception/*.java src/com/jobconnect/util/*.java src/com/jobconnect/server/*.java src/com/jobconnect/Main.java

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Compilation failed! Please check for Java syntax errors.
    pause
    exit /b %ERRORLEVEL%
)

echo [2/2] Launching JobConnect at http://localhost:8080 ...
echo.
start http://localhost:8080/index.html
java -cp "bin;lib/*" com.jobconnect.server.JobConnectServer
