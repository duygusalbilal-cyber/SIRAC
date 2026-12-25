@echo off
cd /d "%~dp0"
where python >nul 2>&1 || (echo Existing Python not found & pause & exit /b 1)
python tools\local_ai_studio.py
if errorlevel 1 pause
