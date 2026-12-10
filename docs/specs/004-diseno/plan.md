# Plan 004

## Estilos (src/index.css)
- Variables CSS para colores, radios y sombras; paleta clara por defecto y oscura con
  `@media (prefers-color-scheme: dark)`.
- Color principal índigo; verde para "Programada" y "API: ok"; gris/rojo para "Cancelada" y errores.
- Tipografía del sistema (`system-ui`), sin fuentes externas.
- Layout con CSS Grid: dos columnas desde 900 px de ancho (formulario 360 px + lista), una columna en celular.
- Estados `:focus-visible` en campos y botones.

## Componentes
- App.jsx: encabezado (`<header>`) con "CitaYa", subtítulo "Agenda de citas" y un indicador
  con punto de color y el texto "API: ok" / "API: error"; cuerpo en dos columnas.
- AppointmentForm.jsx: tarjeta con título, campos con etiqueta, botón principal "Agendar";
  mensaje de éxito "Cita agendada" (role="status") al crear; errores con role="alert".
- AppointmentList.jsx: resumen "N programadas · M canceladas"; lista de tarjetas (`<ul>`/`<li>`)
  en lugar de la tabla, con bloque de fecha (día y mes abreviado), hora, cliente, correo,
  motivo, etiqueta de estado y botón "Cancelar" solo si está programada; estado vacío con un mensaje.
- Sin dependencias nuevas.

## Pruebas
- AppointmentList.test.jsx (se mantienen las actuales y se agregan):
  - muestra el resumen "1 programada · 1 cancelada"
  - muestra el día y la hora de la cita
- AppointmentForm.test.jsx (se mantienen y se agrega):
  - al agendar con éxito muestra "Cita agendada" y limpia el nombre
- App.test.jsx: se mantienen ("CitaYa", "API: ok", "API: error").
- Revisión manual en el navegador: escritorio, celular (ancho 375 px) y modo oscuro.
