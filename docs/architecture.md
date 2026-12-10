# Arquitectura

```
[React (Vercel)] --HTTP--> [Spring Boot API (Railway)] --JPA--> [MySQL (Railway)]
                                    |
                                    +--HTTP POST /notify--> [Cloudflare Worker] --> [Resend] --> correo del cliente
```

## Carpetas
- /backend: API REST, puerto 8080, rutas bajo /api
  - controller/ → endpoints
  - service/ → reglas de negocio
  - repository/ → acceso a datos (JPA)
  - model/ → entidades
  - notification/ → cliente HTTP hacia el Worker
- /frontend: app React, puerto 5173
- /notifier: Cloudflare Worker, puerto 8787 en local

## Comunicación
- El frontend lee la URL de la API de `VITE_API_URL`.
- El backend permite CORS solo para el origen del frontend (`FRONTEND_URL`).
- El backend llama al Worker con la URL `NOTIFIER_URL` y el encabezado
  `X-Notify-Token` (secreto compartido `NOTIFY_TOKEN`).
- Si el Worker falla, la cita igual se guarda; el error solo se registra en el log.

## Variables de entorno
| Dónde | Variable | Para qué |
|---|---|---|
| Backend | MYSQLHOST, MYSQLPORT, MYSQLDATABASE, MYSQLUSER, MYSQLPASSWORD | Conexión a MySQL |
| Backend | FRONTEND_URL | Origen permitido por CORS |
| Backend | NOTIFIER_URL | URL del Worker |
| Backend | NOTIFY_TOKEN | Secreto compartido con el Worker |
| Frontend | VITE_API_URL | URL pública del backend |
| Worker | NOTIFY_TOKEN | Valida que la llamada viene del backend |
| Worker | RESEND_API_KEY | Clave de Resend |
| Worker | MAIL_FROM | Remitente de los correos |
