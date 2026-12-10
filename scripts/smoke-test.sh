#!/usr/bin/env bash
# Prueba rápida del backend desplegado (o local).
# Uso: ./scripts/smoke-test.sh https://<backend>.up.railway.app [correo-de-prueba]
# En Windows se corre desde Git Bash. Crea una cita de prueba y la cancela.
set -u

BASE="${1:?Uso: $0 <url-del-backend> [correo-de-prueba]}"
BASE="${BASE%/}"
EMAIL="${2:-smoke-test@example.com}"
FAILED=0

check() { # nombre, código esperado, código obtenido
  if [ "$3" = "$2" ]; then
    echo "OK    $1 → $3"
  else
    echo "FALLA $1 → se esperaba $2 y llegó $3"
    FAILED=1
  fi
}

# 1. Health
code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/api/health")
check "GET /api/health" 200 "$code"

# 2. Crear una cita para mañana a las 10:00
tomorrow=$(date -d tomorrow +%Y-%m-%d 2>/dev/null || date -v+1d +%Y-%m-%d)
body="{\"clientName\":\"Smoke Test\",\"clientEmail\":\"$EMAIL\",\"scheduledAt\":\"${tomorrow}T10:00\",\"reason\":\"Prueba automatica\"}"
response=$(curl -s -w '\n%{http_code}' -H 'Content-Type: application/json' -d "$body" "$BASE/api/appointments")
code=$(echo "$response" | tail -n 1)
check "POST /api/appointments" 201 "$code"
id=$(echo "$response" | head -n 1 | grep -o '"id":[0-9]*' | head -n 1 | cut -d: -f2)

# 3. Cancelarla
if [ -n "$id" ]; then
  code=$(curl -s -o /dev/null -w '%{http_code}' -X PATCH "$BASE/api/appointments/$id/cancel")
  check "PATCH /api/appointments/$id/cancel" 200 "$code"
else
  echo "FALLA no se obtuvo el id de la cita creada"
  FAILED=1
fi

if [ "$FAILED" = 0 ]; then echo "Smoke test OK"; else echo "Smoke test con fallas"; fi
exit "$FAILED"
