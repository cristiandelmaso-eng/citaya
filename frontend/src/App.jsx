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

  return (
    <main>
      <h1>CitaYa</h1>
      <p>API: {apiStatus}</p>
      <AppointmentForm onCreated={loadAppointments} />
      <h2>Citas</h2>
      {error && <p role="alert">{error}</p>}
      <AppointmentList appointments={appointments} onCancel={handleCancel} />
    </main>
  )
}
