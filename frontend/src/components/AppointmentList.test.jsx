import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import AppointmentList from './AppointmentList'

const appointments = [
  { id: 1, clientName: 'Ana', clientEmail: 'ana@example.com', scheduledAt: '2027-01-15T10:30:00', reason: 'Control', status: 'SCHEDULED' },
  { id: 2, clientName: 'Luis', clientEmail: 'luis@example.com', scheduledAt: '2027-02-01T09:00:00', reason: null, status: 'CANCELLED' },
]

describe('AppointmentList', () => {
  it('el botón "Cancelar" no aparece en citas canceladas', () => {
    render(<AppointmentList appointments={appointments} onCancel={() => {}} />)

    expect(screen.getByText('Programada')).toBeInTheDocument()
    expect(screen.getByText('Cancelada')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Cancelar' })).toHaveLength(1)
  })

  it('muestra el resumen de programadas y canceladas', () => {
    render(<AppointmentList appointments={appointments} onCancel={() => {}} />)

    expect(screen.getByText('1 programada · 1 cancelada')).toBeInTheDocument()
  })

  it('muestra el día y la hora de la cita', () => {
    render(<AppointmentList appointments={[appointments[0]]} onCancel={() => {}} />)

    expect(screen.getByText('15')).toBeInTheDocument()
    expect(screen.getByText(/10:30/)).toBeInTheDocument()
  })

  it('sin citas muestra un mensaje', () => {
    render(<AppointmentList appointments={[]} onCancel={() => {}} />)

    expect(screen.getByText(/No hay citas agendadas/)).toBeInTheDocument()
  })

  it('al pulsar "Cancelar" avisa el id de la cita', () => {
    const onCancel = vi.fn()
    render(<AppointmentList appointments={appointments} onCancel={onCancel} />)

    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(onCancel).toHaveBeenCalledWith(1)
  })
})
