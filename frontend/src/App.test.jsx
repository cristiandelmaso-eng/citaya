import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App', () => {
  it('muestra "CitaYa" y "API: ok" cuando el backend responde', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'ok' }),
    })

    render(<App />)

    expect(screen.getByText('CitaYa')).toBeInTheDocument()
    expect(await screen.findByText('API: ok')).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith('http://localhost:8080/api/health')
  })

  it('muestra "API: error" cuando el backend no responde', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network'))

    render(<App />)

    expect(await screen.findByText('API: error')).toBeInTheDocument()
  })
})
