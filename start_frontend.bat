@echo off
echo ========================================
echo Starting Movie Recommendation Frontend
echo ========================================
cd frontend
echo.
echo Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    pause
    exit /b 1
)
echo.
echo Installing/updating dependencies...
call npm install
echo.
echo Starting development server...
echo Frontend will be available at: http://localhost:3000
echo.
call npm start
pause
