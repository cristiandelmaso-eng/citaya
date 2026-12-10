# Plan 001

## Datos
- Migración Flyway `V1__create_appointments.sql`:
  tabla `appointments` (id bigint auto_increment PK, client_name varchar(100) not null,
  client_email varchar(150) not null, scheduled_at datetime(6) not null,
  reason varchar(255), status varchar(20) not null, created_at datetime(6) not null).
- model/Appointment.java (entidad JPA) y enum AppointmentStatus { SCHEDULED, CANCELLED }.
- repository/AppointmentRepository extends JpaRepository, con
  `findAllByOrderByScheduledAtAsc()`.

## API
- dto/CreateAppointmentRequest (record) con @NotBlank clientName,
  @Email @NotBlank clientEmail, @NotNull @Future scheduledAt, reason opcional.
- service/AppointmentService: list(), create(req), cancel(id).
  - cancel lanza NotFoundException (404) si no existe y
    ConflictException (409) si ya está cancelada.
- controller/AppointmentController:
  - GET /api/appointments → 200, lista ordenada
  - POST /api/appointments → 201 con la cita; 400 si la validación falla
  - PATCH /api/appointments/{id}/cancel → 200; 404; 409
- GlobalExceptionHandler (@RestControllerAdvice) → JSON { "error": "mensaje" }.

## Frontend
- src/api.js: listAppointments(), createAppointment(data), cancelAppointment(id).
- components/AppointmentForm.jsx: nombre, correo, fecha y hora (datetime-local),
  motivo y botón "Agendar"; valida campos vacíos antes de enviar y muestra el error de la API.
- components/AppointmentList.jsx: tabla con fecha, cliente, correo, motivo,
  estado ("Programada" o "Cancelada") y botón "Cancelar" solo si está programada.
- App.jsx carga la lista al iniciar y la recarga después de crear o cancelar.

## Pruebas
- Backend, repositorio (AppointmentRepositoryTest con @DataJpaTest + H2):
  - guarda una cita y la recupera con estado SCHEDULED
  - findAllByOrderByScheduledAtAsc devuelve las citas de la más próxima a la más lejana
- Backend, servicio (AppointmentServiceTest con Mockito):
  - create guarda con estado SCHEDULED
  - cancel cambia a CANCELLED; id inexistente → NotFoundException; ya cancelada → ConflictException
- Backend, API (AppointmentControllerTest con MockMvc + H2):
  - POST válido → 201; correo inválido → 400; fecha pasada → 400; nombre vacío → 400
  - GET devuelve las citas ordenadas por fecha
  - PATCH cancel → 200; inexistente → 404
- Frontend:
  - api.test.js: cada función usa la URL y el método correctos
  - AppointmentForm.test.jsx: con el nombre vacío, "Agendar" no llama a la API
  - AppointmentList.test.jsx: el botón "Cancelar" no aparece en citas canceladas
