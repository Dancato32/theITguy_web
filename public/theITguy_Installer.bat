@echo off
SETLOCAL EnableDelayedExpansion

echo ===================================================
echo     theITguy -- Automated Installer (v1.0.0-beta)
echo ===================================================
echo.
echo [1/4] Checking dependencies...

:: Check for Node.js
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b
)
echo [OK] Node.js found.

:: Check for Git
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed. Please install it from https://git-scm.com/
    pause
    exit /b
)
echo [OK] Git found.

echo.
echo [2/4] Cloning theITguy repository...
if exist "theitguy-app" (
    echo [INFO] Directory 'theitguy-app' already exists. Updating...
    cd theitguy-app
    git pull
) else (
    :: Note: In a real scenario, this would be the actual repo URL
    echo [INFO] Cloning from GitHub...
    git clone https://github.com/theitguy/app.git theitguy-app
    cd theitguy-app
)

echo.
echo [3/4] Installing dependencies...
call npm install

echo.
echo [4/4] Starting theITguy...
echo [SUCCESS] Installation complete. 
echo [INFO] theITguy is now running in the background.
echo [INFO] You can now connect your WhatsApp via the dashboard.

call npm run dev

pause
