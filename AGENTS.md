# AGENTS.md

CitaYa: app web para agendar citas; envía correos de confirmación y cancelación.

## Documentación
- Producto: docs/product.md
- Stack: docs/tech-stack.md
- Arquitectura: docs/architecture.md
- Despliegue: docs/deployment.md
- Specs: docs/specs/NNN-nombre/ (spec.md, plan.md, tasks.md)

## Flujo de trabajo (SDD)
1. No escribas código sin una spec aprobada.
2. Antes de programar, escribe plan.md (con su sección de Pruebas) y tasks.md
   en la carpeta de la spec.
3. Haz una task a la vez, con sus pruebas, y márcala con [x] solo si las
   pruebas pasan.
4. Si algo cambia, primero se corrige la spec y después el código.

## Comandos
- Backend: cd backend && ./mvnw spring-boot:run (puerto 8080)
- Pruebas backend: cd backend && ./mvnw test
- Frontend: cd frontend && npm run dev (puerto 5173)
- Pruebas frontend: cd frontend && npm test
- Worker: cd notifier && npx wrangler dev (puerto 8787)
- Pruebas worker: cd notifier && npm test

## Reglas
- Toda spec debe tener pruebas unitarias.
- No agregues dependencias sin preguntar.
- Código y nombres en inglés, docs en español.
- Nunca subas secretos al repo (usa variables de entorno y `wrangler secret`).
- Trabajo en pareja: cada task la hace una persona y la revisa la otra
  (pull request) antes de marcarla como [x].
