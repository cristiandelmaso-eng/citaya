# Plan 003

## Preparación
- Backend: `server.port=${PORT:8080}` (ya en la spec 000); verificar que
  `./mvnw package` genera el .jar. Railway detecta Maven y Java 21
  (si hace falta, archivo `system.properties` con `java.runtime.version=21`).
- Frontend: `npm run build` sin errores; `VITE_API_URL` se inyecta en el build.
- Worker: `wrangler.toml` con name = "citaya-notifier".
- .gitignore con .env, .dev.vars, target/, node_modules/, dist/.

## Orden de despliegue (comandos en docs/deployment.md)
1. Worker con `wrangler deploy` y sus secretos con `wrangler secret put`.
2. Proyecto de Railway, MySQL y servicio backend con `railway init`,
   `railway add`, `railway variables` y `railway up`; dominio con `railway domain`.
3. Frontend con `vercel env add` y `vercel --prod`.
4. Actualizar `FRONTEND_URL` del backend con la URL de Vercel.

## Pruebas
- Script `scripts/smoke-test.sh <backend-url>`:
  - GET /api/health → 200
  - POST /api/appointments con una cita de prueba → 201
  - PATCH /api/appointments/{id}/cancel → 200
- Antes de desplegar: `./mvnw test`, `npm test` (frontend) y `npm test` (worker).
