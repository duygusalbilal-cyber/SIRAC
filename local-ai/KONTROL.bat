@echo off
cd /d "%~dp0"
set PYTHONUTF8=1
set "PY=%USERPROFILE%\ILM-I-SIFA-AI\venv\Scripts\python.exe"
if not exist "%PY%" (
 echo XTTS Python ortami bulunamadi.
 pause
 exit /b 1
)
"%PY%" -c "import torch, importlib.util; print('CUDA:',torch.cuda.is_available()); print('GPU:',torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'YOK'); print('TTS:',bool(importlib.util.find_spec('TTS'))); print('Diffusers:',bool(importlib.util.find_spec('diffusers'))); print('Accelerate:',bool(importlib.util.find_spec('accelerate')))"
ollama list
echo SDXL klasoru: %SIRAC_SDXL_PATH%
pause
