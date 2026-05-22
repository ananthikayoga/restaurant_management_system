@echo off
call "%~dp0..\rms-venv\Scripts\activate.bat"
python -m uvicorn src.main:app --host 0.0.0.0 --port 8000
