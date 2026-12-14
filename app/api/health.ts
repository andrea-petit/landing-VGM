import type { IncomingMessage, ServerResponse } from 'node:http';

// Endpoint temporal de diagnóstico: solo informa presencia de variables, sin valores.
// Con ?test=email envía un correo de prueba con la misma configuración que /api/contact.
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const from = process.env.CONTACT_FROM_EMAIL ?? 'VGM Web <onboarding@resend.dev>';
  const to = process.env.CONTACT_TO_EMAIL ?? 'viktorgmc@gmail.com';

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (url.searchParams.get('test') === 'email') {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      res.end(JSON.stringify({ sent: false, reason: 'RESEND_API_KEY ausente' }));
      return;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        subject: 'Prueba de diagnostico VGM',
        text: 'Correo de prueba enviado desde el endpoint de diagnostico.',
      }),
    });
    const detail = await response.text();
    res.end(
      JSON.stringify({
        sent: response.ok,
        status: response.status,
        to,
        from,
        detail: detail.slice(0, 400),
      }),
    );
    return;
  }

  res.end(
    JSON.stringify({
      resendApiKey: Boolean(process.env.RESEND_API_KEY),
      turnstileSecret: Boolean(process.env.TURNSTILE_SECRET_KEY),
      turnstileSiteKey: Boolean(process.env.VITE_TURNSTILE_SITE_KEY),
      contactTo: Boolean(process.env.CONTACT_TO_EMAIL),
      contactFrom: Boolean(process.env.CONTACT_FROM_EMAIL),
      fromSandbox: from.includes('onboarding@resend.dev'),
      to,
      from,
    }),
  );
}
