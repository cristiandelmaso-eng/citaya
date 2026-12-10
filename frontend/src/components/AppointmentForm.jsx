import { useState } from 'react'
import { createAppointment } from '../api'

const EMPTY = { clientName: '', clientEmail: '', scheduledAt: '', reason: '' }

export default function AppointmentForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.clientName.trim()) return setError('El nombre es obligatorio')
    if (!form.clientEmail.trim()) return setError('El correo es obligatorio')
    if (!form.scheduledAt) return setError('La fecha es obligatoria')

    setSending(true)
    try {
      await createAppointment(form)
      setForm(EMPTY)
      onCreated?.()
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Nueva cita</h2>
      <label>
        Nombre
        <input name="clientName" value={form.clientName} onChange={handleChange} maxLength={100} />
      </label>
      <label>
        Correo
        <input name="clientEmail" type="email" value={form.clientEmail} onChange={handleChange} maxLength={150} />
      </label>
      <label>
        Fecha y hora
        <input name="scheduledAt" type="datetime-local" value={form.scheduledAt} onChange={handleChange} />
      </label>
      <label>
        Motivo
        <input name="reason" value={form.reason} onChange={handleChange} maxLength={255} />
      </label>
      <button type="submit" disabled={sending}>Agendar</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
