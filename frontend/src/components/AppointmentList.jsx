const STATUS = {
  SCHEDULED: { label: 'Programada', className: 'status-scheduled' },
  CANCELLED: { label: 'Cancelada', className: 'status-cancelled' },
}

// La fecha llega sin zona ("2027-01-15T10:30:00"): se interpreta como hora local del negocio
function dateParts(value) {
  const date = new Date(value)
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: date.toLocaleString('es-CO', { month: 'short' }).replace('.', ''),
    time: date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: false }),
    full: date.toLocaleDateString('es-CO', { dateStyle: 'full' }),
  }
}

function plural(count, singular, pluralWord) {
  return `${count} ${count === 1 ? singular : pluralWord}`
}

export default function AppointmentList({ appointments, onCancel }) {
  const scheduled = appointments.filter((a) => a.status === 'SCHEDULED').length
  const cancelled = appointments.filter((a) => a.status === 'CANCELLED').length

  return (
    <>
      <div className="list-header">
        <h2>Citas</h2>
        {appointments.length > 0 && (
          <p className="summary">
            {plural(scheduled, 'programada', 'programadas')} · {plural(cancelled, 'cancelada', 'canceladas')}
          </p>
        )}
      </div>

      {appointments.length === 0 ? (
        <p className="empty">No hay citas agendadas. Crea la primera con el formulario.</p>
      ) : (
        <ul className="appointments">
          {appointments.map((a) => {
            const { day, month, time, full } = dateParts(a.scheduledAt)
            const status = STATUS[a.status] ?? { label: a.status, className: '' }
            const isScheduled = a.status === 'SCHEDULED'
            return (
              <li key={a.id} className={`appointment ${isScheduled ? '' : 'is-cancelled'}`}>
                <div className="date-badge" title={full}>
                  <span className="day">{day}</span>
                  <span className="month">{month}</span>
                </div>
                <div className="appointment-body">
                  <div className="appointment-top">
                    <span className="client">{a.clientName}</span>
                    <span className={`status ${status.className}`}>{status.label}</span>
                  </div>
                  <span className="meta">{time} · {a.clientEmail}</span>
                  <div className="appointment-bottom">
                    <span className="meta">{a.reason || 'Sin motivo'}</span>
                    {isScheduled && (
                      <button type="button" className="btn btn-ghost" onClick={() => onCancel(a.id)}>
                        Cancelar
                      </button>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
