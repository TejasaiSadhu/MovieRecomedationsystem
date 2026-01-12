@echo off
echo ========================================
echo Starting Movie Recommendation Backend
echo ========================================
cd backend
echo.
echo Checking Python installation...
python --version
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    pause
    exit /b 1
)
echo.
echo Activating virtual environment (if exists)...
if exist venv\Scripts\activate.bat (
    call venv\Scripts\activate.bat
)
echo.
echo Installing/updating dependencies...
pip install -r requirements.txt
echo.
echo Initializing database...
python init_db.py
echo.
echo Seeding movies...
python seed_movies.py
echo.
echo Starting server...
echo Backend will be available at: http://localhost:8000
echo API Docs will be available at: http://localhost:8000/docs
echo.
python run.py
pause
