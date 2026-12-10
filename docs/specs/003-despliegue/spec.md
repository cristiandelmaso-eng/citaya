# 003 - Despliegue

## Objetivo
Tener la app completa funcionando en internet, desplegada solo con comandos de CLI.

## Historias
- Como administrador, quiero entrar a una URL pública y gestionar citas.
- Como equipo, queremos poder repetir el despliegue con los mismos comandos.

## Criterios de aceptación
- [x] El backend responde en una URL pública: /api/health → { "status": "ok" }.
- [x] La base de datos está en la nube y las citas siguen después de redesplegar el backend.
- [x] El frontend abre en una URL pública y puede crear, listar y cancelar citas.
- [x] El servicio de correos está publicado y los correos llegan desde la app desplegada.
- [x] Ningún secreto está escrito en el repositorio.
- [x] Todos los comandos usados están documentados en docs/deployment.md.
- [x] Las pruebas de las tres partes pasan antes de desplegar.

## Fuera de alcance
- Dominio propio, CI/CD automático, varios ambientes (staging).
