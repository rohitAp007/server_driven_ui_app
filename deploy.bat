@echo off
REM Quick Deployment Script for Vercel Backend
REM This script helps you quickly upload the backend to GitHub and Vercel

echo.
echo ========================================
echo Server-Driven UI Backend Deployment
echo ========================================
echo.

REM Check if git is installed
where git >nul 2>nul
IF %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com
    pause
    exit /b 1
)

REM Navigate to vercel_backend folder
cd /d "%~dp0"
echo Current directory: %cd%
echo.

REM Initialize git if not already done
IF NOT EXIST ".git" (
    echo Initializing Git repository...
    git init
    echo.
)

REM Add all files
echo Adding files to git...
git add .
echo.

REM Create commit
set /p message="Enter commit message (or press Enter for 'Deploy backend'): "
IF "%message%"=="" set message=Deploy backend

git commit -m "%message%"
echo.

REM Show next steps
echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo.
echo 1. Create a GitHub repository:
echo    - Go to https://github.com/new
echo    - Name it: server-driven-ui-backend
echo    - Copy the origin URL
echo.
echo 2. Run this command:
echo    git remote add origin YOUR_GITHUB_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3. Deploy to Vercel:
echo    - Go to https://vercel.com/dashboard
echo    - Click "New Project"
echo    - Paste your GitHub repo URL
echo    - Click Deploy!
echo.
echo 4. Update Flutter app:
echo    - Get your Vercel URL (looks like: https://your-project.vercel.app)
echo    - Update baseUrl in lib/core/constants/constants.dart
echo.
echo ========================================
echo.
pause
