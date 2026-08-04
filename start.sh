#!/bin/bash

# ─── WebMarket starter ───────────────────────────────────────────────────────

ROOT="$(cd "$(dirname "$0")" && pwd)"
BACKEND="$ROOT/backend"
FRONTEND="$ROOT/frontend"

echo ""
echo "  🛒  WebMarket — iniciando..."
echo ""

# ── Backend ──────────────────────────────────────────────────────────────────
if [ ! -d "$BACKEND/venv" ]; then
  echo "  [backend] Creando entorno virtual..."
  python3 -m venv "$BACKEND/venv"
fi

echo "  [backend] Instalando dependencias..."
"$BACKEND/venv/bin/pip" install -q -r "$BACKEND/requirements.txt"

echo "  [backend] Iniciando FastAPI en http://localhost:8000"
cd "$BACKEND" && "$BACKEND/venv/bin/python" -m uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!

# ── Frontend ─────────────────────────────────────────────────────────────────
if [ ! -d "$FRONTEND/node_modules" ]; then
  echo "  [frontend] Instalando dependencias npm..."
  cd "$FRONTEND" && npm install --silent
fi

echo "  [frontend] Iniciando React en http://localhost:5173"
cd "$FRONTEND" && npm run dev &
FRONTEND_PID=$!

echo ""
echo "  ✓ Backend  → http://localhost:8000"
echo "  ✓ Frontend → http://localhost:5173"
echo ""
echo "  Presioná Ctrl+C para detener todo."
echo ""

# Detiene ambos procesos al hacer Ctrl+C
trap "echo ''; echo '  Cerrando...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT

wait
