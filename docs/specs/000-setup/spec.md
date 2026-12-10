# 000 - Setup del proyecto

## Objetivo
Tener backend, base de datos, frontend y worker arrancando en local y
comunicándose.

## Historias
- Como desarrollador, quiero levantar cada parte con un solo comando.
- Como desarrollador, quiero ejecutar las pruebas de cada parte con un solo comando.

## Criterios de aceptación
- [x] GET http://localhost:8080/api/health responde { "status": "ok" }
- [x] El backend se conecta a una base de datos MySQL local
- [x] http://localhost:5173 muestra el texto "CitaYa"
- [x] La página muestra "API: ok" leyendo /api/health
- [x] GET http://localhost:8787/health del worker responde { "status": "ok" }
- [x] Backend, frontend y worker tienen al menos una prueba unitaria cada uno y pasan

## Fuera de alcance
- Citas, correos, estilos, despliegue.
