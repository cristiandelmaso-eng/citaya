export const SUBJECTS = {
  CONFIRMED: 'Tu cita en CitaYa está confirmada',
  CANCELLED: 'Tu cita en CitaYa fue cancelada',
}

// Escapa el texto del usuario antes de meterlo en el HTML del correo
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

// "2027-01-15T10:30:00" → "15/01/2027" y "10:30" (la hora llega ya en hora local del negocio)
function splitDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso ?? '')
  if (!match) return { date: escapeHtml(iso), time: '' }
  const [, y, m, d, hh, mm] = match
  return { date: `${d}/${m}/${y}`, time: `${hh}:${mm}` }
}

export function buildEmail({ type, clientName, scheduledAt, reason }) {
  const subject = SUBJECTS[type]
  if (!subject) throw new Error(`Tipo de correo desconocido: ${type}`)

  const name = escapeHtml(clientName) || 'cliente'
  const { date, time } = splitDate(scheduledAt)
  const reasonLine = reason ? `<li>Motivo: ${escapeHtml(reason)}</li>` : ''
  const intro =
    type === 'CONFIRMED'
      ? 'tu cita quedó agendada con estos datos:'
      : 'tu cita con estos datos fue cancelada:'

  const html = `<p>Hola ${name}, ${intro}</p>
<ul>
  <li>Fecha: ${date}</li>
  <li>Hora: ${time}</li>
  ${reasonLine}
</ul>
<p>CitaYa</p>`

  return { subject, html }
}
