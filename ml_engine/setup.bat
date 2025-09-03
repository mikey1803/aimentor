@echo off
echo 🤖 Setting up Python ML Engine for CareerPath AI...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python 3.8+ and try again
    pause
    exit /b 1
)

echo ✅ Python found
echo.

REM Install required packages
echo 📦 Installing Python packages...
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo ❌ Failed to install packages
    pause
    exit /b 1
)

echo.
echo ✅ All packages installed successfully!
echo.
echo 🚀 You can now start the ML engine with:
echo    python app.py
echo.
echo 🌐 The ML API will run on http://localhost:5001
echo.
pause
