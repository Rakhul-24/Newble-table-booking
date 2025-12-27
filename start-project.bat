@echo off
echo ========================================
echo   Table Booking System - Full Stack
echo ========================================
echo.

echo Starting MongoDB connection test...
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
if not exist "node_modules" (
    echo Installing backend dependencies...
    npm install
) else (
    echo Backend dependencies already installed.
)
echo.

echo [2/4] Installing Frontend Dependencies...
cd ..\client
if not exist "node_modules" (
    echo Installing frontend dependencies...
    npm install
) else (
    echo Frontend dependencies already installed.
)
echo.

echo [3/4] Setting up Environment...
cd ..\backend
if not exist ".env" (
    echo Creating .env file from template...
    copy env.example .env
    echo Please edit .env file with your MongoDB connection details
) else (
    echo .env file already exists.
)
echo.

echo [4/4] Seeding Database...
echo Running database seeder...
npm run seed
echo.

echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Open Terminal 1: cd backend && npm run dev
echo 2. Open Terminal 2: cd client && npm start
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Sample Accounts:
echo - Admin: admin@newble.com / admin123
echo - Customer: john@example.com / customer123
echo.
pause
