#!/bin/bash

# ============================================
# Script de inicio para desarrollo local
# Verifica dependencias, instala y arranca
# ambos servidores (backend y frontend)
# ============================================

# --- Verificar que Node.js esté instalado ---
if ! command -v node &> /dev/null; then
  echo "❌ Node.js no está instalado. Por favor instálalo desde https://nodejs.org"
  exit 1
fi

# --- Verificar que npm esté instalado ---
if ! command -v npm &> /dev/null; then
  echo "❌ npm no está instalado. Viene incluido con Node.js."
  exit 1
fi

# --- Mensaje de bienvenida con arte ASCII ---
echo ""
echo "  🐾 ================================== 🐾"
echo "       MASCOTAS VIRTUALES API"
echo "  🐾 ================================== 🐾"
echo ""
echo "       /\\_/\\"
echo "      ( o.o )"
echo "       > ^ <"
echo "      /|   |\\"
echo "     (_|   |_)"
echo ""
echo "  Iniciando entorno de desarrollo..."
echo ""

# --- Instalar dependencias del backend si no existen ---
if [ ! -d "Back/node_modules" ]; then
  echo "📦 Instalando dependencias del backend..."
  cd Back && npm install
  cd ..
else
  echo "✅ Dependencias del backend ya instaladas."
fi

# --- Instalar dependencias del frontend si no existen ---
if [ ! -d "Front/node_modules" ]; then
  echo "📦 Instalando dependencias del frontend..."
  cd Front && npm install
  cd ..
else
  echo "✅ Dependencias del frontend ya instaladas."
fi

echo ""
echo "🚀 Arrancando servidores de desarrollo..."
echo ""
echo "  📡 Backend:  http://localhost:3000"
echo "  🌐 Frontend: http://localhost:5173"
echo ""
echo "  Para detener ambos servidores presiona: Ctrl+C"
echo ""

# --- Lanzar ambos servidores en paralelo ---
# El backend se ejecuta con nodemon para recarga automática
# El frontend se ejecuta con Vite para hot module replacement
cd Back && npm run dev &
BACK_PID=$!

cd Front && npm run dev &
FRONT_PID=$!

# --- Esperar a que ambos procesos terminen (Ctrl+C los detiene) ---
wait $BACK_PID $FRONT_PID
