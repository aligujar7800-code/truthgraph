@echo off
echo Starting your Vite web app...

REM Navigate to the project folder (update the path if needed)
cd /d "%~dp0"

REM Check if node_modules exist, if not install dependencies
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
)

REM Start the development server
echo Running Vite dev server...
npm run dev

pause
