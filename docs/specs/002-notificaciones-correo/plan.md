# Plan 002

## Worker (/notifier)
- Ruta POST /notify con cuerpo JSON:
  `{ "type": "CONFIRMED" | "CANCELLED", "to": "...", "clientName": "...", "scheduledAt": "ISO", "reason": "..." }`
- Si el encabezado `X-Notify-Token` no es igual a `env.NOTIFY_TOKEN` → 401.
- Si falta `type` o `to` → 400.
- src/templates.js: `buildEmail(payload)` → { subject, html } según el tipo.
- src/index.js llama a `https://api.resend.com/emails` con
  `Authorization: Bearer ${env.RESEND_API_KEY}` y `from: env.MAIL_FROM`.
  Responde 202 si Resend acepta y 502 si falla.
- wrangler.toml: `MAIL_FROM` en [vars]; NOTIFY_TOKEN y RESEND_API_KEY como secretos.
- Para pruebas sin dominio propio: Resend permite enviar desde
  `onboarding@resend.dev`, pero solo al correo de la cuenta de Resend.
  Para la demo, verificar un dominio o usar ese correo como cliente.

## Backend
- notification/NotificationClient (interfaz) con
  `send(NotificationType type, Appointment a)`.
- notification/HttpNotificationClient usa RestClient de Spring:
  POST a `${NOTIFIER_URL}` con el encabezado `X-Notify-Token: ${NOTIFY_TOKEN}`,
  timeout de 5 s; captura cualquier excepción y la registra con log.warn (no la relanza).
- AppointmentService llama a `notificationClient.send(...)` después de
  guardar en create() y en cancel().
- En local, si NOTIFIER_URL está vacío, se usa un NoOpNotificationClient que solo escribe en el log.

## Pruebas
- Worker (index.test.js, con fetch de Resend simulado):
  - sin token → 401; token incorrecto → 401
  - cuerpo sin `to` → 400
  - CONFIRMED válido → 202 y se llamó a Resend con el asunto correcto
  - Resend responde error → 502
- Worker (templates.test.js): asunto correcto para CONFIRMED y CANCELLED.
- Backend (AppointmentServiceTest, ampliado):
  - create llama a send con CONFIRMED; cancel llama a send con CANCELLED
- Backend (HttpNotificationClientTest con MockRestServiceServer):
  - envía el token y el JSON esperados
  - si el Worker responde 500, no lanza excepción
