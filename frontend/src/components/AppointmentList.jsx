const STATUS_LABELS = {
  SCHEDULED: 'Programada',
  CANCELLED: 'Cancelada',
}

function formatDate(value) {
  return new Date(value).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })
}

export default function AppointmentList({ appointments, onCancel }) {
  if (appointments.length === 0) {
    return <p>No hay citas agendadas.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Cliente</th>
          <th>Correo</th>
          <th>Motivo</th>
          <th>Estado</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {appointments.map((a) => (
          <tr key={a.id}>
            <td>{formatDate(a.scheduledAt)}</td>
            <td>{a.clientName}</td>
            <td>{a.clientEmail}</td>
            <td>{a.reason ?? ''}</td>
            <td>{STATUS_LABELS[a.status] ?? a.status}</td>
            <td>
              {a.status === 'SCHEDULED' && (
                <button type="button" onClick={() => onCancel(a.id)}>Cancelar</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
