@echo off
chcp 65001 >nul
title 花店网站启动菜单

REM 首先检查 Node.js 是否安装
where node >nul 2>nul
if errorlevel 1 (
    cls
    echo ============================================
    echo     Node.js 未安装
    echo ============================================
    echo.
    echo 花店网站需要 Node.js 才能运行。
    echo.
    echo 请按以下步骤操作：
    echo.
    echo 1. 访问: https://nodejs.org/
    echo 2. 下载 LTS（长期支持）版本
    echo 3. 运行安装程序
    echo 4. 安装时勾选 "Add to PATH"
    echo 5. 安装完成后重启电脑
    echo.
    echo 然后重新运行此启动程序。
    echo.
    echo ============================================
    pause
    exit /b 1
)

REM 切换到脚本所在目录
cd /d "%~dp0"

:main_menu
cls
echo ============================================
echo     花店网站服务器启动菜单
echo ============================================
echo.
echo 当前目录: %cd%
echo Node.js 版本: 
node --version
echo.
echo ============================================
echo.
echo 请选择操作：
echo.
echo [1] 启动开发服务器 (端口 3000)
echo     - 热重载支持，修改代码自动刷新
echo     - 适合开发和测试
echo.
echo [2] 启动生产服务器 (端口 3001)
echo     - 性能优化，需要构建时间
echo     - 适合演示和最终测试
echo.
echo [3] 直接启动开发服务器（简化版）
echo     - 跳过菜单，直接启动
echo.
echo [4] 检查系统状态
echo     - 检查端口占用和依赖包
echo.
echo [5] 退出
echo.
echo ============================================
echo.

REM 尝试使用 choice 命令（Windows 8+ 支持）
choice /c 12345 /n /m "请选择 (1-5): " >nul 2>nul
if not errorlevel 1 (
    set choice=%errorlevel%
) else (
    REM 如果 choice 不可用，使用 set /p
    set /p choice="请输入选项 (1-5): "
)

if "%choice%"=="1" goto option1
if "%choice%"=="2" goto option2
if "%choice%"=="3" goto option3
if "%choice%"=="4" goto option4
if "%choice%"=="5" goto option5

echo.
echo 无效的选择，请重新输入
timeout /t 2 /nobreak >nul
goto main_menu

:option1
cls
echo ============================================
echo     启动开发服务器
echo ============================================
echo.
echo 正在检查端口 3000...
netstat -ano | findstr ":3000" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo [错误] 端口 3000 已被占用！
    echo.
    echo 请先关闭占用端口的程序。
    echo 或者尝试启动生产服务器（端口 3001）。
    echo.
    pause
    goto main_menu
)

echo 端口 3000 可用
echo.
echo 检查依赖包...
if not exist "node_modules" (
    echo 正在安装依赖包（首次运行需要时间）...
    npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败！
        echo 请检查网络连接。
        echo.
        pause
        goto main_menu
    )
)

echo.
echo ============================================
echo 正在启动开发服务器...
echo.
echo 访问地址: http://localhost:3000
echo.
echo 网站功能：
echo - 真实花艺图片展示
echo - 产品详情页面
echo - 完整购物车系统
echo - 5种主题切换（明亮/深色/浪漫/典雅/清新）
echo - 响应式设计
echo.
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.
npm run dev
echo.
echo 服务器已停止
pause
goto main_menu

:option2
cls
echo ============================================
echo     启动生产服务器
echo ============================================
echo.
echo 正在检查端口 3001...
netstat -ano | findstr ":3001" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo [错误] 端口 3001 已被占用！
    echo.
    echo 请先关闭占用端口的程序。
    echo 或者尝试启动开发服务器（端口 3000）。
    echo.
    pause
    goto main_menu
)

echo 端口 3001 可用
echo.
echo 检查依赖包...
if not exist "node_modules" (
    echo 正在安装依赖包（首次运行需要时间）...
    npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败！
        echo 请检查网络连接。
        echo.
        pause
        goto main_menu
    )
)

echo.
echo 正在构建生产版本...
echo 这需要 30-60 秒，请耐心等待...
echo.
npm run build
if errorlevel 1 (
    echo [错误] 构建失败！
    echo 请检查错误信息。
    echo.
    pause
    goto main_menu
)

echo.
echo 构建完成！
echo.
echo ============================================
echo 正在启动生产服务器...
echo.
echo 访问地址: http://localhost:3001
echo.
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.
set PORT=3001
npm start
echo.
echo 服务器已停止
pause
goto main_menu

:option3
cls
echo ============================================
echo     直接启动开发服务器
echo ============================================
echo.
echo 正在启动...
echo.
cd /d "%~dp0"
if not exist "node_modules" (
    echo 正在安装依赖包...
    npm install
)

echo.
echo 访问地址: http://localhost:3000
echo 按 Ctrl+C 停止服务器
echo ============================================
echo.
npm run dev
echo.
echo 服务器已停止
pause
goto main_menu

:option4
cls
echo ============================================
echo     系统状态检查
echo ============================================
echo.
echo 1. Node.js 版本:
node --version
echo.
echo 2. npm 版本:
npm --version
echo.
echo 3. 端口占用检查:
echo.
echo   端口 3000 (开发服务器):
netstat -ano | findstr ":3000" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo    状态: 已被占用
) else (
    echo    状态: 可用
)
echo.
echo   端口 3001 (生产服务器):
netstat -ano | findstr ":3001" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo    状态: 已被占用
) else (
    echo    状态: 可用
)
echo.
echo 4. 依赖包检查:
if exist "node_modules" (
    echo    状态: 已安装
) else (
    echo    状态: 未安装
)
echo.
echo 5. 项目目录:
echo    %cd%
echo.
echo ============================================
echo.
pause
goto main_menu

:option5
cls
echo ============================================
echo     感谢使用花店网站
echo ============================================
echo.
echo 网站已包含完整功能：
echo.
echo ✓ 真实花艺图片（Unsplash高清图）
echo ✓ 产品详情页面
echo ✓ 完整的购物车系统
echo ✓ 5种主题切换功能
echo ✓ 响应式设计（手机/平板/电脑）
echo ✓ 优雅浪漫的视觉风格
echo.
echo 启动方式：
echo - 开发服务器: http://localhost:3000
echo - 生产服务器: http://localhost:3001
echo.
echo 下次启动：
echo 1. 进入文件夹: C:\Users\clondie\flower-shop\
echo 2. 双击启动脚本
echo.
echo ============================================
echo.
pause
exit /b 0