@echo off
chcp 65001
title 花店网站故障排除工具
echo ============================================
echo     花店网站故障排除工具
echo ============================================
echo.
echo 此工具将帮助诊断启动问题
echo.
pause

cls
echo ============================================
echo     步骤 1: 检查 Node.js 安装
echo ============================================
echo.
where node
if errorlevel 1 (
    echo [严重错误] Node.js 未安装！
    echo.
    echo 解决方法：
    echo 1. 访问 https://nodejs.org/
    echo 2. 下载 LTS 版本（推荐 18.x 或更高）
    echo 3. 运行安装程序
    echo 4. 重启电脑
) else (
    echo [通过] Node.js 已安装
    echo.
    node --version
)
echo.
pause

cls
echo ============================================
echo     步骤 2: 检查 npm 安装
echo ============================================
echo.
where npm
if errorlevel 1 (
    echo [错误] npm 未找到！
    echo 可能是 Node.js 安装不完整
) else (
    echo [通过] npm 已安装
    echo.
    npm --version
)
echo.
pause

cls
echo ============================================
echo     步骤 3: 检查项目目录
echo ============================================
echo.
echo 当前目录: %cd%
echo.
if exist "package.json" (
    echo [通过] package.json 存在
    type package.json | findstr "name"
) else (
    echo [错误] package.json 不存在！
    echo 请确保在正确的目录运行脚本
)
echo.
pause

cls
echo ============================================
echo     步骤 4: 检查端口占用
echo ============================================
echo.
echo 端口 3000 (开发服务器):
netstat -ano | findstr ":3000"
if errorlevel 1 (
    echo [通过] 端口 3000 可用
) else (
    echo [警告] 端口 3000 被占用！
    echo.
    echo 占用端口的进程：
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do (
        echo PID: %%a
        tasklist /FI "PID eq %%a" 2>nul | findstr /v "="
    )
)
echo.
echo 端口 3001 (生产服务器):
netstat -ano | findstr ":3001"
if errorlevel 1 (
    echo [通过] 端口 3001 可用
) else (
    echo [警告] 端口 3001 被占用！
)
echo.
pause

cls
echo ============================================
echo     步骤 5: 检查依赖包
echo ============================================
echo.
if exist "node_modules" (
    echo [通过] node_modules 目录存在
    dir node_modules | find "个文件" >nul 2>nul
    if errorlevel 1 (
        echo 目录内容可能不完整
    )
) else (
    echo [警告] node_modules 目录不存在
    echo 需要运行 npm install 安装依赖
)
echo.
pause

cls
echo ============================================
echo     诊断总结
echo ============================================
echo.
echo 已检查的项目：
echo.
echo 1. Node.js 安装: 
where node >nul && echo 已安装 || echo 未安装
echo.
echo 2. npm 安装: 
where npm >nul && echo 已安装 || echo 未安装
echo.
echo 3. 项目目录: 
if exist "package.json" (echo 正确) else (echo 错误)
echo.
echo 4. 端口 3000: 
netstat -ano | findstr ":3000" >nul && echo 被占用 || echo 可用
echo.
echo 5. 端口 3001: 
netstat -ano | findstr ":3001" >nul && echo 被占用 || echo 可用
echo.
echo 6. 依赖包: 
if exist "node_modules" (echo 已安装) else (echo 未安装)
echo.
echo ============================================
echo.
echo 推荐的启动脚本：
echo.
echo 1. launch.bat       - 最简单，直接启动开发服务器
echo 2. start-menu.bat   - 改进的菜单版本，更稳定
echo 3. start-server.bat - 功能完整的版本
echo.
echo 如果脚本一闪而过：
echo 1. 按 Win+R，输入 cmd，按回车
echo 2. 输入: cd "C:\Users\clondie\flower-shop"
echo 3. 输入: launch.bat
echo 4. 查看具体的错误信息
echo.
echo ============================================
echo.
pause

cls
echo ============================================
echo     快速修复选项
echo ============================================
echo.
echo 请选择要尝试的修复方法：
echo.
echo [1] 重新安装依赖包
echo [2] 测试最简单的启动脚本
echo [3] 检查脚本语法
echo [4] 退出
echo.
set /p fix_choice="请选择 (1-4): "

if "%fix_choice%"=="1" (
    cls
    echo 正在重新安装依赖包...
    echo 这可能需要几分钟...
    echo.
    if exist "node_modules" rmdir /s /q node_modules
    if exist "package-lock.json" del package-lock.json
    npm install
    echo.
    echo 安装完成！
    pause
)

if "%fix_choice%"=="2" (
    cls
    echo 正在测试最简单的启动脚本...
    echo.
    echo 如果这个脚本也一闪而过，可能是 Node.js 问题
    echo.
    echo 按任意键启动测试...
    pause >nul
    start "" "launch.bat"
    exit /b 0
)

if "%fix_choice%"=="3" (
    cls
    echo 检查脚本语法...
    echo.
    echo 主要脚本前几行内容：
    echo.
    echo === start.bat ===
    type start.bat | head -5
    echo.
    echo === launch.bat ===
    type launch.bat | head -5
    echo.
    echo === start-menu.bat ===
    type start-menu.bat | head -5
    echo.
    pause
)

echo.
echo 故障排除完成！
echo.
echo 建议操作：
echo 1. 双击 launch.bat 尝试启动
echo 2. 如果不行，按 Win+R 输入 cmd，然后手动运行
echo 3. 记录错误信息并寻求帮助
echo.
pause