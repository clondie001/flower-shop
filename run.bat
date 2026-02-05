@echo off
chcp 65001 >nul
title Flower Shop Website Launcher
echo ============================================
echo      Flower Shop Website Launcher
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js not found!
    echo Please install Node.js 18+ first
    echo Download from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Starting development server...
echo Please wait...
echo.

REM Change to script directory
cd /d "%~dp0"

REM Check dependencies
if not exist "node_modules" (
    echo Installing dependencies for first time...
    echo This may take a few minutes...
    echo.
    npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies
        echo Please check your internet connection
        echo.
        pause
        exit /b 1
    )
)

echo.
echo ============================================
echo Server is starting...
echo.
echo Website address: http://localhost:3000
echo.
echo Features:
echo - Real flower images display
echo - Product detail pages
echo - Complete shopping cart system
echo - 5 theme switching options
echo - Responsive design
echo.
echo Press Ctrl+C to stop server
echo ============================================
echo.

npm run dev

echo.
echo Server stopped
echo Press any key to exit...
pause