#!/bin/sh
set -e

echo "[Snakey] Starting Node.js backend..."
node /app/backend/index.js &
NODE_PID=$!

echo "[Snakey] Starting Nginx..."
nginx -g 'daemon off;' &
NGINX_PID=$!

# Gestione della terminazione pulita su SIGTERM / SIGINT (docker stop)
cleanup() {
  echo "[Snakey] Arresto dei servizi in corso..."
  kill -TERM "$NODE_PID" "$NGINX_PID" 2>/dev/null || true
  wait "$NODE_PID" 2>/dev/null || true
  wait "$NGINX_PID" 2>/dev/null || true
  exit 0
}

trap cleanup TERM INT

# Monitoraggio: se uno dei due processi termina, arresta il container così Docker può riavviarlo
while kill -0 "$NODE_PID" 2>/dev/null && kill -0 "$NGINX_PID" 2>/dev/null; do
  sleep 2
done

echo "[Snakey] Uno dei processi è terminato inaspettatamente."
cleanup
