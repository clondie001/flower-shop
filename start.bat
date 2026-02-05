@echo off
chcp 65001 >nul
title 花店网站 - 服务器启动器
echo ============================================
echo      Blooming Elegance 花店网站启动程序
echo ============================================
echo.
echo 请选择要启动的服务器类型：
echo.
echo 1) 开发服务器 (端口: 3000)
echo     - 支持热重载，修改代码自动刷新
echo     - 适合开发和调试
echo.
echo 2) 生产服务器 (端口: 3001) 
echo     - 经过优化，性能更好
echo     - 需要构建时间，适合演示和测试
echo.
echo 3) 退出
echo.
echo ============================================

:menu
set /p choice="请选择 (1/2/3): "

if "%choice%"=="1" (
    echo 正在启动开发服务器...
    timeout /t 1 /nobreak >nul
    start "" "start-dev.bat"
) else if "%choice%"=="2" (
    echo 正在启动生产服务器...
    timeout /t 1 /nobreak >nul
    start "" "start-prod.bat"
) else if "%choice%"=="3" (
    echo 退出启动程序
    timeout /t 1 /nobreak >nul
    exit /b 0
) else (
    echo 无效选择，请重新输入
    goto menu
)

echo 启动器将在 5 秒后自动关闭...
timeout /t 5 /nobreak >nul
exit