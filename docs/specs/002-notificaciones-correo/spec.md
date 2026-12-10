# 002 - Notificaciones por correo

## Objetivo
Que el cliente reciba un correo cuando se agenda su cita y otro cuando se cancela.

## Historias
- Como cliente, quiero recibir un correo de confirmación con la fecha, hora y motivo de mi cita.
- Como cliente, quiero recibir un correo si mi cita se cancela.
- Como administrador, quiero que la cita se guarde aunque el correo falle.

## Criterios de aceptación
- [x] Al crear una cita, llega al correo del cliente un mensaje con asunto "Tu cita en CitaYa está confirmada" y la fecha, hora y motivo.
- [x] Al cancelar una cita, llega un mensaje con asunto "Tu cita en CitaYa fue cancelada".
- [x] Si el servicio de correo no responde, la cita igual se crea o cancela y el error queda en el log del backend.
- [x] El servicio de correos rechaza (401) las peticiones que no traen el token correcto.
- [x] Hay pruebas unitarias del envío en el backend y en el servicio de correos, y todas pasan.

## Fuera de alcance
- Recordatorios automáticos antes de la cita.
- Plantillas de correo con diseño elaborado.
- Reintentos o cola de correos pendientes.
