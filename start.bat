@echo off
setlocal

set ROOT=%~dp0
set BACKEND=%ROOT%backend
set FRONTEND=%ROOT%frontend

echo.
echo   WebMarket -- iniciando...
echo.

:: ── Backend ─────────────────────────────────────────────────────────────────
if not exist "%BACKEND%\venv" (
  echo   [backend] Creando entorno virtual...
  python -m venv "%BACKEND%\venv"
)

echo   [backend] Instalando dependencias...
"%BACKEND%\venv\Scripts\pip" install -q -r "%BACKEND%\requirements.txt"

echo   [backend] Iniciando FastAPI en http://localhost:8000
start "WebMarket - Backend" /min cmd /c "cd /d "%BACKEND%" && "%BACKEND%\venv\Scripts\python" -m uvicorn main:app --reload --port 8000"

:: ── Frontend ─────────────────────────────────────────────────────────────────
if not exist "%FRONTEND%\node_modules" (
  echo   [frontend] Instalando dependencias npm...
  cd /d "%FRONTEND%" && npm install --silent
)

echo   [frontend] Iniciando React en http://localhost:5173
start "WebMarket - Frontend" /min cmd /c "cd /d "%FRONTEND%" && npm run dev"

echo.
echo   OK Backend  --^> http://localhost:8000
echo   OK Frontend --^> http://localhost:5173
echo.
echo   Cerrá las ventanas de backend y frontend para detener la app.
echo.
pause
