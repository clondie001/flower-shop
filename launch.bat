@echo off
chcp 65001 >nul
title 花店网站启动器
echo ============================================
echo      Blooming Elegance 花店网站
echo ============================================
echo.

REM 检查 Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo [错误] 未找到 Node.js！
    echo 请先安装 Node.js 18+ 版本
    echo 下载地址: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo 正在启动开发服务器...
echo 请稍候...
echo.

REM 切换到脚本目录
cd /d "%~dp0"

REM 检查依赖
if not exist "node_modules" (
    echo 首次运行，正在安装依赖包...
    echo 这可能需要几分钟时间...
    echo.
    npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败
        echo 请检查网络连接后重试
        echo.
        pause
        exit /b 1
    )
)

echo.
echo ============================================
echo 服务器正在启动...
echo.
echo 访问地址: http://localhost:3000
echo.
echo 功能包括:
echo ✓ 真实花艺图片展示
echo ✓ 产品详情页面
echo ✓ 完整购物车系统
echo ✓ 5种主题切换功能
echo ✓ 响应式设计
echo.
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.

npm run dev

echo.
echo 服务器已停止
echo 按任意键退出...
pause