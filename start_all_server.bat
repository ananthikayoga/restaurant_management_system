@echo off
setlocal

set "ROOT=%~dp0"

start "RMS Backend"  cmd /k "cd /d "%ROOT%backend"  && call "%ROOT%rms-venv\Scripts\activate.bat" && python -m uvicorn src.main:app --host 0.0.0.0 --port 8000"
start "RMS Frontend" cmd /k "cd /d "%ROOT%frontend" && npm run dev"

endlocal
