# Despliegue (por CLI)

Orden: Worker → Backend + BD → Frontend → ajustar CORS.

## 1. Worker (Cloudflare)
```bash
cd notifier
npx wrangler login
npx wrangler deploy                     # la primera vez registra el subdominio *.workers.dev
npx wrangler secret put NOTIFY_TOKEN    # un secreto largo y nuevo, distinto del local
npx wrangler secret put RESEND_API_KEY
```
URL actual: https://citaya-notifier.citaya-notifier.workers.dev

## 2. Backend + MySQL (Railway)
```bash
npm i -g @railway/cli
cd backend
railway login
railway init --name citaya        # crea el proyecto y enlaza la carpeta
railway add --database mysql      # crea la base de datos
railway add --service backend     # crea el servicio del backend
railway variables --service backend --skip-deploys \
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
URL actual: https://backend-production-d5e82da0.up.railway.app

## 3. Frontend (Vercel)
```bash
npm i -g vercel
cd frontend
vercel login
vercel link --yes --project citaya
vercel env add VITE_API_URL production   # pega la URL del backend
vercel --prod --yes                       # anota la URL pública
```
URL actual: https://citaya-blond.vercel.app

## 4. CORS
```bash
cd backend
railway variables --service backend --set "FRONTEND_URL=https://citaya-blond.vercel.app"
```
(Railway vuelve a desplegar al cambiar variables.)

## 5. Redesplegar el backend
```bash
cd backend
railway up --service backend --ci   # sube el código nuevo
railway redeploy --service backend --yes   # o vuelve a desplegar el mismo código
```

## Verificación
- `curl https://<backend>/api/health` → `{"status":"ok"}`
- Smoke test (desde Git Bash): `./scripts/smoke-test.sh https://<backend>` → crea y cancela una cita de prueba;
  termina con "Smoke test OK".
- Abrir la URL de Vercel, crear una cita con un correo real y revisar la bandeja.

Notas:
- Railway: la cuenta debe tener un plan o prueba activa; si vence, el backend y MySQL se detienen.
- Resend sin dominio propio solo entrega al correo de la cuenta de Resend (remitente onboarding@resend.dev).
- La sintaxis exacta de algunos flags de la CLI puede variar por versión;
revisar con `railway --help` y `vercel --help` antes de la presentación.
