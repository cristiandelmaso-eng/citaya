import { describe, expect, it } from 'vitest'
import { buildEmail } from '../src/templates.js'

const payload = {
  clientName: 'Ana',
  scheduledAt: '2027-01-15T10:30:00',
  reason: 'Control',
}

describe('buildEmail', () => {
  it('CONFIRMED tiene el asunto de confirmación y la fecha, hora y motivo', () => {
    const { subject, html } = buildEmail({ type: 'CONFIRMED', ...payload })

    expect(subject).toBe('Tu cita en CitaYa está confirmada')
    expect(html).toContain('15/01/2027')
    expect(html).toContain('10:30')
    expect(html).toContain('Control')
  })

  it('CANCELLED tiene el asunto de cancelación', () => {
    const { subject } = buildEmail({ type: 'CANCELLED', ...payload })

    expect(subject).toBe('Tu cita en CitaYa fue cancelada')
  })

  it('escapa el HTML que venga en los datos', () => {
    const { html } = buildEmail({ type: 'CONFIRMED', ...payload, clientName: '<b>Ana</b>' })

    expect(html).toContain('&lt;b&gt;Ana&lt;/b&gt;')
    expect(html).not.toContain('<b>Ana</b>')
  })

  it('un tipo desconocido lanza error', () => {
    expect(() => buildEmail({ type: 'OTRO', ...payload })).toThrow()
  })
})
