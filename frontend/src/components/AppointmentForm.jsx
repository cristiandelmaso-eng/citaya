import { useState } from 'react'
import { createAppointment } from '../api'

const EMPTY = { clientName: '', clientEmail: '', scheduledAt: '', reason: '' }

export default function AppointmentForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [sending, setSending] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setSuccess('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.clientName.trim()) return setError('El nombre es obligatorio')
    if (!form.clientEmail.trim()) return setError('El correo es obligatorio')
    if (!form.scheduledAt) return setError('La fecha es obligatoria')

    setSending(true)
    try {
      await createAppointment(form)
      setForm(EMPTY)
      setSuccess('Cita agendada')
      onCreated?.()
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="card">
      <h2>Nueva cita</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          Nombre
          <input name="clientName" value={form.clientName} onChange={handleChange} maxLength={100}
            placeholder="Ej. Ana Pérez" autoComplete="name" />
        </label>
        <label className="field">
          Correo
          <input name="clientEmail" type="email" value={form.clientEmail} onChange={handleChange} maxLength={150}
            placeholder="cliente@correo.com" autoComplete="email" />
        </label>
        <label className="field">
          Fecha y hora
          <input name="scheduledAt" type="datetime-local" value={form.scheduledAt} onChange={handleChange} />
        </label>
        <label className="field">
          Motivo
          <input name="reason" value={form.reason} onChange={handleChange} maxLength={255}
            placeholder="Opcional" />
        </label>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? 'Agendando…' : 'Agendar'}
        </button>
        {error && <p role="alert" className="message message-error">{error}</p>}
        {success && <p role="status" className="message message-success">✓ {success}</p>}
      </form>
    </section>
  )
}
