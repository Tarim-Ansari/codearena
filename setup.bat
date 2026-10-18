@echo off
echo ========================================================
echo        CodeArena - One-Click Automatic Setup
echo ========================================================
echo.

echo [1/3] Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install frontend dependencies. Make sure Node.js is installed.
    pause
    exit /b %errorlevel%
)

echo.
echo [2/3] Installing backend dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install backend dependencies.
    cd ..
    pause
    exit /b %errorlevel%
)

echo.
echo [3/3] Initializing SQLite database and seeding challenges...
call npm run seed
if %errorlevel% neq 0 (
    echo Error: Failed to seed database.
    cd ..
    pause
    exit /b %errorlevel%
)

cd ..
echo.
echo ========================================================
echo        Setup Complete! You are ready to run CodeArena.
echo        To start: double-click run.bat or run: npm start
echo ========================================================
pause

