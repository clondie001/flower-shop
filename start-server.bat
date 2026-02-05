@echo off
chcp 65001 >nul
title 花店网站服务器启动程序

REM 检查 Node.js 是否安装
where node >nul 2>nul
if errorlevel 1 (
    echo [错误] 未找到 Node.js！
    echo.
    echo 请先安装 Node.js 才能运行花店网站。
    echo.
    echo 安装步骤：
    echo 1. 访问 https://nodejs.org/ 
    echo 2. 下载 LTS（长期支持）版本
    echo 3. 运行安装程序，安装时勾选"Add to PATH"
    echo 4. 安装完成后重启电脑
    echo.
    echo 按任意键退出...
    pause >nul
    exit /b 1
)

REM 检查 npm 是否安装
where npm >nul 2>nul
if errorlevel 1 (
    echo [错误] 未找到 npm！
    echo.
    echo Node.js 可能未正确安装，或环境变量未配置。
    echo.
    echo 请尝试：
    echo 1. 重新安装 Node.js
    echo 2. 重启电脑更新环境变量
    echo.
    echo 按任意键退出...
    pause >nul
    exit /b 1
)

REM 获取脚本所在目录并切换到该目录
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

:main_menu
cls
echo ============================================
echo      Blooming Elegance 花店网站启动程序
echo ============================================
echo.
echo 当前目录: %cd%
echo Node.js 版本: 
node --version
echo.
echo ============================================
echo.
echo 请选择要启动的服务器类型：
echo.
echo [1] 开发服务器 (端口: 3000)
echo     支持热重载，修改代码自动刷新
echo     适合开发和调试
echo.
echo [2] 生产服务器 (端口: 3001) 
echo     经过优化，性能更好
echo     需要构建时间，适合演示和测试
echo.
echo [3] 检查端口占用情况
echo.
echo [4] 重新安装依赖包
echo.
echo [5] 退出
echo.
echo ============================================

:get_choice
set /p choice="请输入选项数字 (1-5): "

if "%choice%"=="1" goto start_dev
if "%choice%"=="2" goto start_prod
if "%choice%"=="3" goto check_ports
if "%choice%"=="4" goto install_deps
if "%choice%"=="5" goto exit_script

echo.
echo [错误] 无效的选择: %choice%
echo 请输入 1-5 之间的数字
echo.
pause
goto main_menu

:start_dev
cls
echo ============================================
echo     启动开发服务器
echo ============================================
echo.
echo 正在检查端口 3000...
netstat -ano | findstr :3000 >nul
if not errorlevel 1 (
    echo [警告] 端口 3000 已被占用！
    echo.
    echo 请先关闭占用端口 3000 的程序，或选择其他端口。
    echo.
    echo 按任意键返回主菜单...
    pause >nul
    goto main_menu
)

echo 端口 3000 可用 ✓
echo.
echo 检查依赖包...
if not exist "node_modules" (
    echo 依赖包不存在，正在安装...
    call npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败！
        echo.
        echo 按任意键返回主菜单...
        pause >nul
        goto main_menu
    )
)

echo.
echo 正在启动开发服务器...
echo.
echo 服务器地址: http://localhost:3000
echo.
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.
call npm run dev
echo.
echo 服务器已停止
echo 按任意键返回主菜单...
pause >nul
goto main_menu

:start_prod
cls
echo ============================================
echo     启动生产服务器
echo ============================================
echo.
echo 正在检查端口 3001...
netstat -ano | findstr :3001 >nul
if not errorlevel 1 (
    echo [警告] 端口 3001 已被占用！
    echo.
    echo 请先关闭占用端口 3001 的程序，或选择其他端口。
    echo.
    echo 按任意键返回主菜单...
    pause >nul
    goto main_menu
)

echo 端口 3001 可用 ✓
echo.
echo 检查依赖包...
if not exist "node_modules" (
    echo 依赖包不存在，正在安装...
    call npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败！
        echo.
        echo 按任意键返回主菜单...
        pause >nul
        goto main_menu
    )
)

echo.
echo 正在构建生产版本（这需要一些时间）...
call npm run build
if errorlevel 1 (
    echo [错误] 构建失败！
    echo.
    echo 按任意键返回主菜单...
    pause >nul
    goto main_menu
)

echo.
echo 构建完成！正在启动生产服务器...
echo.
echo 服务器地址: http://localhost:3001
echo.
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.
set PORT=3001
call npm start
echo.
echo 服务器已停止
echo 按任意键返回主菜单...
pause >nul
goto main_menu

:check_ports
cls
echo ============================================
echo     端口占用检查
echo ============================================
echo.
echo 检查常用端口：
echo.
echo [端口 3000] - 开发服务器
netstat -ano | findstr :3000 >nul
if not errorlevel 1 (
    echo    状态: 已被占用
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
        echo    进程PID: %%a
        tasklist /FI "PID eq %%a" 2>nul | findstr /v "="
    )
) else (
    echo    状态: 可用
)
echo.
echo [端口 3001] - 生产服务器
netstat -ano | findstr :3001 >nul
if not errorlevel 1 (
    echo    状态: 已被占用
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3001 ^| findstr LISTENING') do (
        echo    进程PID: %%a
        tasklist /FI "PID eq %%a" 2>nul | findstr /v "="
    )
) else (
    echo    状态: 可用
)
echo.
echo ============================================
echo.
echo 按任意键返回主菜单...
pause >nul
goto main_menu

:install_deps
cls
echo ============================================
echo     重新安装依赖包
echo ============================================
echo.
echo 警告：这将重新安装所有依赖包
echo 可能需要几分钟时间，请确保网络连接正常
echo.
set /p confirm="确定要重新安装依赖包吗？(y/n): "

if /i not "%confirm%"=="y" (
    echo 操作已取消
    echo 按任意键返回主菜单...
    pause >nul
    goto main_menu
)

echo.
echo 正在删除现有依赖包...
if exist "node_modules" (
    rmdir /s /q node_modules 2>nul
    echo node_modules 目录已删除
)

if exist "package-lock.json" (
    del package-lock.json 2>nul
    echo package-lock.json 已删除
)

echo.
echo 正在安装依赖包...
call npm install
if errorlevel 1 (
    echo [错误] 依赖安装失败！
    echo.
    echo 按任意键返回主菜单...
    pause >nul
    goto main_menu
)

echo.
echo 依赖包安装完成！
echo.
echo 按任意键返回主菜单...
pause >nul
goto main_menu

:exit_script
cls
echo ============================================
echo     感谢使用花店网站启动程序
echo ============================================
echo.
echo 网站功能摘要：
echo ✓ 真实花艺图片展示
echo ✓ 产品详情页面
echo ✓ 完整购物车系统
echo ✓ 5种主题切换（明亮/深色/浪漫/典雅/清新）
echo ✓ 响应式设计支持
echo.
echo 访问地址：
echo 开发服务器: http://localhost:3000
echo 生产服务器: http://localhost:3001
echo.
echo 按任意键退出...
pause >nul
exit /b 0