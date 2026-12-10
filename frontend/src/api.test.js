import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cancelAppointment, createAppointment, listAppointments } from './api'

const BASE = 'http://localhost:8080/api/appointments'

beforeEach(() => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({}),
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('api', () => {
  it('listAppointments hace GET a /api/appointments', async () => {
    await listAppointments()

    expect(fetch).toHaveBeenCalledWith(BASE)
  })

  it('createAppointment hace POST con el cuerpo en JSON', async () => {
    const data = { clientName: 'Ana', clientEmail: 'ana@example.com', scheduledAt: '2027-01-15T10:30' }

    await createAppointment(data)

    expect(fetch).toHaveBeenCalledWith(BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  })

  it('cancelAppointment hace PATCH a /api/appointments/{id}/cancel', async () => {
    await cancelAppointment(7)

    expect(fetch).toHaveBeenCalledWith(`${BASE}/7/cancel`, { method: 'PATCH' })
  })

  it('lanza el mensaje de error que devuelve el backend', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: 'El correo no es válido' }),
    })

    await expect(createAppointment({})).rejects.toThrow('El correo no es válido')
  })
})
