# 004 - Diseño de la interfaz

## Objetivo
Que la app se vea moderna y ordenada, y sea cómoda de usar en computador y en celular,
sin cambiar lo que hace.

## Historias
- Como administrador, quiero ver de un vistazo las próximas citas y su estado.
- Como administrador, quiero un formulario claro que me avise si la cita se agendó o si hay un error.
- Como administrador, quiero usar la app desde el celular.

## Criterios de aceptación
- [x] Encabezado con el nombre "CitaYa", un subtítulo y un indicador del estado de la API (verde si "API: ok", rojo si "API: error").
- [x] En pantallas anchas, el formulario y la lista se ven en dos columnas; en el celular, en una sola.
- [x] Cada cita se muestra como una tarjeta con la fecha destacada (día y mes), la hora, el cliente, el correo, el motivo y una etiqueta de color con el estado ("Programada" o "Cancelada").
- [x] Sobre la lista se ve cuántas citas hay programadas y cuántas canceladas.
- [x] Al agendar con éxito se muestra el mensaje "Cita agendada" y el formulario se limpia.
- [x] Los campos y botones tienen estilos de foco visibles (se puede usar con teclado) y el contraste del texto es legible.
- [x] Si el sistema está en modo oscuro, la app usa colores oscuros.
- [x] Todo lo que ya funcionaba sigue funcionando, y las pruebas existentes y las nuevas pasan.

## Fuera de alcance
- Calendario visual, filtros o búsqueda.
- Logo o imágenes propias.
- Librerías de componentes o de estilos (todo con CSS propio).
