import { SUBJECTS, buildEmail } from './templates.js'

const RESEND_URL = 'https://api.resend.com/emails'

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

// Compara sin cortar en el primer carácter distinto, para no filtrar el token por tiempos
function sameToken(received, expected) {
  if (!received || !expected || received.length !== expected.length) return false
  let diff = 0
  for (let i = 0; i < expected.length; i++) {
    diff |= received.charCodeAt(i) ^ expected.charCodeAt(i)
  }
  return diff === 0
}

async function handleNotify(request, env) {
  if (!sameToken(request.headers.get('X-Notify-Token'), env.NOTIFY_TOKEN)) {
    return json({ error: 'Token inválido' }, 401)
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json({ error: 'El cuerpo debe ser JSON' }, 400)
  }

  if (!payload?.to || !SUBJECTS[payload.type]) {
    return json({ error: 'Faltan "type" (CONFIRMED o CANCELLED) o "to"' }, 400)
  }

  const { subject, html } = buildEmail(payload)

  let res
  try {
    res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [payload.to], subject, html }),
    })
  } catch (err) {
    console.error('No se pudo contactar a Resend', err)
    return json({ error: 'No se pudo enviar el correo' }, 502)
  }

  if (!res.ok) {
    console.error('Resend respondió', res.status, await res.text())
    return json({ error: 'No se pudo enviar el correo' }, 502)
  }

  return json({ status: 'sent' }, 202)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (request.method === 'GET' && url.pathname === '/health') {
      return json({ status: 'ok' })
    }

    if (request.method === 'POST' && url.pathname === '/notify') {
      return handleNotify(request, env)
    }

    return json({ error: 'Not found' }, 404)
  },
}
