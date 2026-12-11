@echo off
title JobConnect - Automated OOP System Tests
cls
echo ==============================================================
echo         JobConnect - Automated Validation & Test Suite
echo ==============================================================
echo [INFO] Running OOP principles, custom exceptions, and DB tests...
echo.

if not exist bin mkdir bin

javac -cp "lib/*" -d bin src/com/jobconnect/model/*.java src/com/jobconnect/repository/*.java src/com/jobconnect/service/*.java src/com/jobconnect/exception/*.java src/com/jobconnect/util/*.java src/com/jobconnect/server/*.java src/com/jobconnect/Main.java

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Test compilation failed!
    pause
    exit /b %ERRORLEVEL%
)

echo.
java -cp "bin;lib/*" com.jobconnect.Main
echo.
echo ==============================================================
pause
