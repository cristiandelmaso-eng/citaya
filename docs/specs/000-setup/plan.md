# Plan 000

## Base de datos local
- MySQL local en el puerto 3306, usuario root sin clave (XAMPP).
- La BD `citaya` se crea sola gracias a `createDatabaseIfNotExist=true` en la URL.
- Alternativa sin XAMPP: docker-compose.yml en la raíz con mysql:8.4 (root sin clave, puerto 3306).

## Backend
- Generar /backend con Spring Initializr: Maven, Java 21, Spring Boot 3.5,
  dependencias: Web, Data JPA, Validation, MySQL Driver, Flyway (flyway-mysql), H2 (test).
- application.properties:
  `spring.datasource.url=jdbc:mysql://${MYSQLHOST:localhost}:${MYSQLPORT:3306}/${MYSQLDATABASE:citaya}?createDatabaseIfNotExist=true`,
  usuario y clave con `${MYSQLUSER:root}` y `${MYSQLPASSWORD:}`,
  `server.port=${PORT:8080}` (Railway entrega PORT).
- application-test.properties con H2 en memoria (MODE=MySQL).
- HealthController: GET /api/health → { "status": "ok" }.
- WebConfig: CORS para `${FRONTEND_URL:http://localhost:5173}` en /api/**.

## Frontend
- `npm create vite@latest frontend -- --template react`
- src/api.js: `const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'`.
- App.jsx: título "CitaYa" y "API: ok" o "API: error" según /api/health.
- Instalar vitest, @testing-library/react, jsdom (dev); script "test": "vitest run".

## Worker
- `npm create cloudflare@latest notifier` (Hello World, JavaScript).
- src/index.js: GET /health → { "status": "ok" }; otras rutas → 404.
- Instalar vitest (dev); script "test": "vitest run".

## Pruebas
- Backend: HealthControllerTest (MockMvc) → GET /api/health devuelve 200 y status "ok".
- Frontend: App.test.jsx → muestra "CitaYa" y "API: ok" con fetch simulado.
- Worker: index.test.js → GET /health devuelve 200; GET /otra devuelve 404.
