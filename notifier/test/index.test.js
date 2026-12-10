import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import worker from '../src/index.js'

const env = {
  NOTIFY_TOKEN: 'secreto-de-prueba',
  RESEND_API_KEY: 're_prueba',
  MAIL_FROM: 'CitaYa <onboarding@resend.dev>',
}

const validBody = {
  type: 'CONFIRMED',
  to: 'ana@example.com',
  clientName: 'Ana',
  scheduledAt: '2027-01-15T10:30:00',
  reason: 'Control',
}

function notify(body, token = env.NOTIFY_TOKEN) {
  const headers = { 'Content-Type': 'application/json' }
  if (token !== null) headers['X-Notify-Token'] = token
  return worker.fetch(
    new Request('http://localhost/notify', { method: 'POST', headers, body: JSON.stringify(body) }),
    env,
  )
}

beforeEach(() => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"id":"1"}', { status: 200 }))
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('notifier worker', () => {
  it('GET /health responde 200 con status ok', async () => {
    const res = await worker.fetch(new Request('http://localhost/health'), env)

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ status: 'ok' })
  })

  it('una ruta desconocida responde 404', async () => {
    const res = await worker.fetch(new Request('http://localhost/otra'), env)

    expect(res.status).toBe(404)
  })

  it('POST /notify sin token responde 401', async () => {
    const res = await notify(validBody, null)

    expect(res.status).toBe(401)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('POST /notify con token incorrecto responde 401', async () => {
    const res = await notify(validBody, 'otro-token-del-mismo-largo')

    expect(res.status).toBe(401)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('POST /notify sin "to" responde 400', async () => {
    const { to, ...withoutTo } = validBody

    const res = await notify(withoutTo)

    expect(res.status).toBe(400)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('CONFIRMED válido responde 202 y llama a Resend con el asunto correcto', async () => {
    const res = await notify(validBody)

    expect(res.status).toBe(202)
    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, options] = fetch.mock.calls[0]
    const sent = JSON.parse(options.body)
    expect(url).toBe('https://api.resend.com/emails')
    expect(options.headers.Authorization).toBe('Bearer re_prueba')
    expect(sent.subject).toBe('Tu cita en CitaYa está confirmada')
    expect(sent.to).toEqual(['ana@example.com'])
    expect(sent.from).toBe(env.MAIL_FROM)
  })

  it('si Resend responde error, el Worker responde 502', async () => {
    fetch.mockResolvedValue(new Response('{"message":"invalid"}', { status: 422 }))

    const res = await notify(validBody)

    expect(res.status).toBe(502)
  })
})
