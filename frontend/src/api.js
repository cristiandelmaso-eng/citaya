export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

// Lanza un Error con el mensaje que manda el backend ({ "error": "..." }) si la respuesta no es 2xx
async function handle(res) {
  if (!res.ok) {
    let message = `HTTP ${res.status}`
    try {
      const body = await res.json()
      if (body?.error) message = body.error
    } catch {
      // la respuesta no trae JSON; se queda el código HTTP
    }
    throw new Error(message)
  }
  return res.json()
}

export async function getHealth() {
  const res = await fetch(`${API_URL}/api/health`)
  return handle(res)
}

export async function listAppointments() {
  const res = await fetch(`${API_URL}/api/appointments`)
  return handle(res)
}

export async function createAppointment(data) {
  const res = await fetch(`${API_URL}/api/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return handle(res)
}

export async function cancelAppointment(id) {
  const res = await fetch(`${API_URL}/api/appointments/${id}/cancel`, {
    method: 'PATCH',
  })
  return handle(res)
}
