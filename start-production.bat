@echo off
echo ========================================
echo    Blooming Elegance 花店网站 - 生产服务器
echo ========================================
echo.

REM 检查是否在正确目录
if not exist "package.json" (
    echo 错误：请在 flower-shop 目录中运行此脚本
    pause
    exit /b 1
)

REM 杀掉可能冲突的Node.js进程
echo [1/4] 清理现有进程...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

REM 检查是否已构建
if not exist ".next" (
    echo [2/4] 构建生产版本...
    call npm run build
    if errorlevel 1 (
        echo 构建失败！
        pause
        exit /b 1
    )
) else (
    echo [2/4] 使用现有构建...
)

REM 设置端口
set PORT=3000

REM 检查端口是否被占用
echo [3/4] 检查端口 %PORT%...
netstat -ano | findstr ":%PORT% " >nul
if %errorlevel% equ 0 (
    echo 端口 %PORT% 已被占用，尝试 3001...
    set PORT=3001
    netstat -ano | findstr ":%PORT% " >nul
    if %errorlevel% equ 0 (
        echo 端口 3001 也被占用，尝试 3002...
        set PORT=3002
    )
)

REM 启动生产服务器
echo [4/4] 启动服务器在端口 %PORT%...
echo.
echo ========================================
echo    服务器正在启动...
echo    请稍等10-15秒，然后访问：
echo.
echo    http://localhost:%PORT%
echo.
echo    按 Ctrl+C 停止服务器
echo ========================================
echo.

set PORT=%PORT%
call npx next start