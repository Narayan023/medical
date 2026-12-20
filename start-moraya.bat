@echo off
title Moraya Medical & Pathology Lab - Local Server
cd /d "%~dp0"

echo ==================================================
echo   Moraya Medical ^& Pathology Lab
echo   Starting local web app...
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies for the first time...
    call npm.cmd install
    if errorlevel 1 (
        echo.
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo Opening http://localhost:3000 in your browser...
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"

echo Starting Next.js server (keep this window open while using the app)...
echo Press Ctrl+C to stop the server.
echo.
call npm.cmd run dev

if errorlevel 1 (
    echo.
    echo [ERROR] Server stopped with an error.
    pause
)
