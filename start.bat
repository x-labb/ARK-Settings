@echo off
rem Serves this folder locally and opens ARK Settings in the browser.
rem Needed because browsers block the app's ES modules when index.html is opened from disk.
cd /d "%~dp0"
set PORT=8080

where python >nul 2>nul && (set PY=python) || (
  where py >nul 2>nul && (set PY=py) || (
    echo Python was not found. Install it from https://www.python.org/ or serve this folder with any static server.
    pause
    exit /b 1
  )
)

echo ARK Settings is running at http://localhost:%PORT%  (close this window to stop it)
start "" "http://localhost:%PORT%"
%PY% -m http.server %PORT% --bind 127.0.0.1
