@echo off
chcp 65001 >nul
title 花店网站 - 生产服务器启动程序
echo ============================================
echo      Blooming Elegance 花店网站 - 生产服务器
echo ============================================
echo.

REM 检查 Node.js 是否安装
where node >nul 2>nul
if errorlevel 1 (
    echo [错误] 未找到 Node.js，请先安装 Node.js
    echo 访问 https://nodejs.org/ 下载并安装 Node.js
    pause
    exit /b 1
)

REM 检查 npm 是否安装
where npm >nul 2>nul
if errorlevel 1 (
    echo [错误] 未找到 npm，请确保 Node.js 正确安装
    pause
    exit /b 1
)

REM 获取脚本所在目录
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

echo 当前目录: %cd%
echo.

REM 检查端口 3001 是否被占用（生产服务器端口）
echo 检查端口 3001 状态...
netstat -ano | findstr :3001 >nul
if not errorlevel 1 (
    echo [警告] 端口 3001 已被占用！
    echo.
    echo 请选择操作：
    echo 1) 尝试强制终止占用端口的进程（需要管理员权限）
    echo 2) 手动关闭占用端口的程序后重试
    echo 3) 退出
    echo.
    set /p choice="请选择 (1/2/3): "
    
    if "%choice%"=="1" (
        echo 正在查找占用端口 3001 的进程...
        for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3001 ^| findstr LISTENING') do (
            set "PID=%%a"
        )
        
        if defined PID (
            echo 找到进程 PID: %PID%
            echo 正在终止进程...
            taskkill /F /PID %PID% >nul 2>nul
            if errorlevel 1 (
                echo [错误] 终止进程失败，可能需要管理员权限
                echo 请以管理员身份运行此脚本或手动关闭占用程序
                pause
                exit /b 1
            )
            echo 进程已终止
            timeout /t 2 /nobreak >nul
        ) else (
            echo 未找到明确的监听进程，可能不是node程序
            echo 请手动检查端口占用情况
            pause
            exit /b 1
        )
    ) else if "%choice%"=="2" (
        echo 请手动关闭占用端口 3001 的程序后重新运行此脚本
        pause
        exit /b 1
    ) else (
        echo 退出启动程序
        pause
        exit /b 1
    )
)

echo 端口 3001 可用 ✓
echo.

REM 检查 node_modules 是否存在
if not exist "node_modules" (
    echo 检测到 node_modules 目录不存在，正在安装依赖...
    echo 这可能需要几分钟时间，请耐心等待...
    echo.
    npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败
        pause
        exit /b 1
    )
    echo 依赖安装完成 ✓
    echo.
)

REM 检查是否需要重新构建
set "NEED_BUILD=1"
if exist ".next" (
    echo 检测到已存在的构建文件...
    echo 请选择操作：
    echo 1) 使用现有构建文件启动（快速启动）
    echo 2) 重新构建项目（确保代码最新）
    echo 3) 退出
    echo.
    set /p choice="请选择 (1/2/3): "
    
    if "%choice%"=="1" (
        set "NEED_BUILD=0"
        echo 使用现有构建文件启动...
    ) else if "%choice%"=="2" (
        set "NEED_BUILD=1"
        echo 重新构建项目...
    ) else (
        echo 退出启动程序
        pause
        exit /b 1
    )
    echo.
)

REM 构建项目（如果需要）
if "%NEED_BUILD%"=="1" (
    echo 正在构建生产版本...
    echo 这可能需要 30-60 秒，请耐心等待...
    echo.
    npm run build
    if errorlevel 1 (
        echo [错误] 构建失败！
        echo.
        echo 可能的原因：
        echo 1) TypeScript 编译错误
        echo 2) 依赖包版本冲突
        echo 3) 内存不足
        echo.
        echo 建议解决方案：
        echo 1) 检查控制台输出的具体错误信息
        echo 2) 删除 node_modules 和 package-lock.json 后重新安装
        echo 3) 运行 "npm update" 更新依赖包
        pause
        exit /b 1
    )
    echo 构建完成 ✓
    echo.
)

REM 启动生产服务器
echo 正在启动 Next.js 生产服务器...
echo 服务器地址: http://localhost:3001
echo 网络地址:   http://%COMPUTERNAME%:3001 (局域网)
echo.
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.

set PORT=3001
npm start

if errorlevel 1 (
    echo [错误] 服务器启动失败
    echo 可能的原因：
    echo 1) 端口被其他程序占用
    echo 2) 构建文件损坏
    echo 3) 内存不足
    echo.
    echo 建议解决方案：
    echo 1) 重新构建项目
    echo 2) 检查端口占用情况
    echo 3) 重启电脑后重试
    pause
    exit /b 1
)

pause