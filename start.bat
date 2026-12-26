@echo off
rem This file runs the whole project: database check, backend, then frontend.
rem Just double click on it.
cd /d "%~dp0"

rem the first time only: take the project files out of project.zip
if not exist backend (
  echo === Extracting the project files ===
  powershell -Command "Expand-Archive -Path project.zip -DestinationPath . -Force"
)
if not exist backend (
  echo Could not extract project.zip. Extract it here by hand and try again.
  pause
  exit /b
)

echo === 1) Checking Node.js ===
node -v
if errorlevel 1 (
  echo Node.js was not found. Install it from nodejs.org
  pause
  exit /b
)

echo === 2) Checking MongoDB ===
sc query MongoDB | find "RUNNING" >nul
if errorlevel 1 (
  echo MongoDB is not running, trying to start it. Click Yes if Windows asks.
  powershell -Command "Start-Process net -ArgumentList 'start MongoDB' -Verb RunAs -Wait"
)
sc query MongoDB | find "RUNNING" >nul
if errorlevel 1 (
  echo MongoDB did not start. Open "Services" in Windows and start "MongoDB Server".
  pause
  exit /b
)
echo MongoDB is running

echo === 3) Installing packages (only the first time, takes some minutes) ===
if not exist backend\node_modules (
  cd backend
  call npm install
  cd ..
)
if not exist frontend\node_modules (
  cd frontend
  call npm install
  cd ..
)

echo === 4) Starting the project ===
start "Backend" cmd /k "cd backend && npm start"
start "Frontend" cmd /k "cd frontend && npm start"

echo The browser will open http://localhost:3000 after a moment.
echo To stop the project, close the Backend and Frontend windows.
pause
