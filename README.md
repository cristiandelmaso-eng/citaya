# CitaYa

App para agendar citas con notificaciones por correo.
Proyecto de trimestre desarrollado con Spec Driven Development (ver AGENTS.md y docs/).

## Estructura
- backend/ → API REST en Spring Boot + MySQL
- frontend/ → React + Vite
- notifier/ → Cloudflare Worker que envía los correos
- docs/ → producto, stack, arquitectura, despliegue y specs

## Arranque local
```bash
# 1. Base de datos: encender MySQL en XAMPP (puerto 3306, root sin clave)
#    o, sin XAMPP: docker compose up -d

# 2. Backend (la BD citaya se crea sola)
cd backend
./mvnw spring-boot:run          # http://localhost:8080/api/health

# 3. Frontend
cd frontend
npm install
npm run dev                     # http://localhost:5173

# 4. Worker
cd notifier
npm install
cp .dev.vars.example .dev.vars
npx wrangler dev                # http://localhost:8787/health
```

### Backend enviando correos por el Worker local (PowerShell)
Sin `NOTIFIER_URL`, el backend no envía correos: solo los anota en el log.
Para enviarlos, arranca el Worker primero y luego el backend así, con el mismo
`NOTIFY_TOKEN` que pusiste en `notifier/.dev.vars`:
```powershell
cd backend
$env:NOTIFIER_URL = "http://localhost:8787/notify"
$env:NOTIFY_TOKEN = "<el NOTIFY_TOKEN de notifier/.dev.vars>"
./mvnw spring-boot:run
```
Sin dominio verificado en Resend, el remitente `onboarding@resend.dev` solo puede
enviar al correo con el que creaste la cuenta de Resend: úsalo como correo del cliente.

## Pruebas
```bash
cd backend && ./mvnw test
cd frontend && npm test
cd notifier && npm test
```

## URLs desplegadas
- Frontend: https://citaya-blond.vercel.app
- Backend: https://backend-production-d5e82da0.up.railway.app (salud: /api/health)
- Worker: https://citaya-notifier.citaya-notifier.workers.dev (salud: /health)
