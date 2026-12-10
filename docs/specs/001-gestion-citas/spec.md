# 001 - Gestión de citas

## Objetivo
Que el administrador pueda agendar, ver y cancelar citas, y que queden
guardadas aunque se reinicie la app.

## Historias
- Como administrador, quiero crear una cita con nombre del cliente, correo,
  fecha y hora, y motivo.
- Como administrador, quiero ver todas las citas ordenadas por fecha.
- Como administrador, quiero cancelar una cita.

## Criterios de aceptación
- [x] Al llenar el formulario y pulsar "Agendar", la cita aparece en la lista con estado "Programada".
- [x] No se puede agendar si falta el nombre, el correo no es válido o la fecha ya pasó; se muestra un mensaje de error.
- [x] La lista se muestra ordenada de la cita más próxima a la más lejana.
- [x] Al pulsar "Cancelar", la cita queda con estado "Cancelada" y ya no se puede cancelar otra vez.
- [x] Al reiniciar el backend, las citas siguen ahí.
- [x] Hay pruebas unitarias para crear, validar, listar y cancelar, y todas pasan.

## Fuera de alcance
- Editar citas, borrarlas definitivamente, filtrar o buscar.
- Evitar citas a la misma hora.
- Correos (van en la spec 002).
