# Stack

## Backend (/backend)
- Java 21 + Spring Boot 3.5 (Maven)
- Spring Web, Spring Data JPA, Bean Validation
- Base de datos: MySQL (local con XAMPP o Docker, en producción Railway)
- Migraciones: Flyway
- Pruebas: JUnit 5, Mockito, MockMvc; H2 en memoria (modo MySQL) solo para pruebas

## Frontend (/frontend)
- React 19 + Vite 8 (JavaScript)
- fetch nativo para llamar a la API (sin axios)
- Pruebas: Vitest 5 + React Testing Library + jsdom

## Notificaciones (/notifier)
- Cloudflare Worker (JavaScript) desplegado con Wrangler
- Envío de correos con la API de Resend (llamada HTTP desde el Worker)
- Pruebas: Vitest

## Despliegue (todo por CLI)
- Backend + MySQL: Railway CLI (`railway`)
- Frontend: Vercel CLI (`vercel`)
- Worker: Wrangler CLI (`wrangler`)
