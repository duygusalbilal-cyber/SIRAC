@echo off
cd /d "%~dp0"
set PYTHONUTF8=1
set "PY=%USERPROFILE%\ILM-I-SIFA-AI\venv\Scripts\python.exe"
if not exist "%PY%" (
 echo Mevcut XTTS Python ortami bulunamadi.
 pause
 exit /b 1
)
"%PY%" server.py
pause
