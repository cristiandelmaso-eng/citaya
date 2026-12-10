import { useCallback, useEffect, useState } from 'react'
import { cancelAppointment, getHealth, listAppointments } from './api'
import AppointmentForm from './components/AppointmentForm'
import AppointmentList from './components/AppointmentList'

export default function App() {
  const [apiStatus, setApiStatus] = useState('cargando...')
  const [appointments, setAppointments] = useState([])
  const [error, setError] = useState('')

  const loadAppointments = useCallback(() => {
    return listAppointments()
      .then((data) => setAppointments(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message))
  }, [])

  useEffect(() => {
    getHealth()
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('error'))
    loadAppointments()
  }, [loadAppointments])

  async function handleCancel(id) {
    setError('')
    try {
      await cancelAppointment(id)
    } catch (err) {
      setError(err.message)
    }
    loadAppointments()
  }

  const statusClass = apiStatus === 'ok' ? 'is-ok' : apiStatus === 'error' ? 'is-error' : ''

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <div>
            <h1>CitaYa</h1>
            <p>Agenda de citas</p>
          </div>
        </div>
        <span className={`api-status ${statusClass}`}>API: {apiStatus}</span>
      </header>

      <main className="layout">
        <AppointmentForm onCreated={loadAppointments} />
        <section className="card">
          {error && <p role="alert" className="message message-error">{error}</p>}
          <AppointmentList appointments={appointments} onCancel={handleCancel} />
        </section>
      </main>
    </div>
  )
}
