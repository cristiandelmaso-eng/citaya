# Despliegue (por CLI)

Orden: Worker → Backend + BD → Frontend → ajustar CORS.

## 1. Worker (Cloudflare)
```bash
npm i -g wrangler
cd notifier
wrangler login
wrangler secret put NOTIFY_TOKEN
wrangler secret put RESEND_API_KEY
wrangler deploy        # anota la URL *.workers.dev
```

## 2. Backend + MySQL (Railway)
```bash
npm i -g @railway/cli
cd backend
railway login
railway init                      # crea el proyecto "citaya"
railway add --database mysql      # crea la base de datos
railway add --service backend     # crea el servicio del backend
railway variables --service backend \
  --set "NOTIFIER_URL=https://<worker>.workers.dev/notify" \
  --set "NOTIFY_TOKEN=<mismo-secreto>" \
  --set 'MYSQLHOST=${{MySQL.MYSQLHOST}}' \
  --set 'MYSQLPORT=${{MySQL.MYSQLPORT}}' \
  --set 'MYSQLDATABASE=${{MySQL.MYSQLDATABASE}}' \
  --set 'MYSQLUSER=${{MySQL.MYSQLUSER}}' \
  --set 'MYSQLPASSWORD=${{MySQL.MYSQLPASSWORD}}'
# Ojo: Spring necesita una URL jdbc:mysql://…, por eso usamos las variables
# MYSQL* sueltas y no MYSQL_URL (que viene como mysql://…).
railway up --service backend
railway domain --service backend  # anota la URL pública
```

## 3. Frontend (Vercel)
```bash
npm i -g vercel
cd frontend
vercel login
vercel link
vercel env add VITE_API_URL production   # pega la URL del backend
vercel --prod                             # anota la URL pública
```

## 4. CORS
```bash
cd backend
railway variables --service backend --set "FRONTEND_URL=https://<app>.vercel.app"
```
(Railway vuelve a desplegar al cambiar variables.)

## Verificación
- `curl https://<backend>/api/health` → `{"status":"ok"}`
- Smoke test (desde Git Bash): `./scripts/smoke-test.sh https://<backend>` → crea y cancela una cita de prueba;
  termina con "Smoke test OK".
- Abrir la URL de Vercel, crear una cita con un correo real y revisar la bandeja.

Nota: la sintaxis exacta de algunos flags de la CLI puede variar por versión;
revisar con `railway --help` y `vercel --help` antes de la presentación.
