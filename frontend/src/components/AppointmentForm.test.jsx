import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppointmentForm from './AppointmentForm'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('AppointmentForm', () => {
  it('con el nombre vacío, "Agendar" no llama a la API y muestra el error', () => {
    vi.spyOn(globalThis, 'fetch')
    render(<AppointmentForm />)

    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'ana@example.com' } })
    fireEvent.change(screen.getByLabelText('Fecha y hora'), { target: { value: '2027-01-15T10:30' } })
    fireEvent.click(screen.getByRole('button', { name: 'Agendar' }))

    expect(fetch).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('El nombre es obligatorio')
  })

  it('muestra el error que devuelve la API', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: 'La fecha debe ser futura' }),
    })
    render(<AppointmentForm />)

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana' } })
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'ana@example.com' } })
    fireEvent.change(screen.getByLabelText('Fecha y hora'), { target: { value: '2020-01-01T10:30' } })
    fireEvent.click(screen.getByRole('button', { name: 'Agendar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('La fecha debe ser futura')
  })

  it('al agendar con éxito muestra "Cita agendada", limpia el formulario y avisa', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1 }),
    })
    const onCreated = vi.fn()
    render(<AppointmentForm onCreated={onCreated} />)

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana' } })
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'ana@example.com' } })
    fireEvent.change(screen.getByLabelText('Fecha y hora'), { target: { value: '2027-01-15T10:30' } })
    fireEvent.click(screen.getByRole('button', { name: 'Agendar' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Cita agendada')
    expect(screen.getByLabelText('Nombre')).toHaveValue('')
    expect(onCreated).toHaveBeenCalled()
  })
})
