import type { IncomingMessage, ServerResponse } from 'node:http';

// Endpoint temporal de diagnóstico: solo informa presencia de variables, sin valores.
export default function handler(_req: IncomingMessage, res: ServerResponse) {
  const from = process.env.CONTACT_FROM_EMAIL ?? '';

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(
    JSON.stringify({
      resendApiKey: Boolean(process.env.RESEND_API_KEY),
      turnstileSecret: Boolean(process.env.TURNSTILE_SECRET_KEY),
      turnstileSiteKey: Boolean(process.env.VITE_TURNSTILE_SITE_KEY),
      contactTo: Boolean(process.env.CONTACT_TO_EMAIL),
      contactFrom: Boolean(process.env.CONTACT_FROM_EMAIL),
      fromSandbox: from.includes('onboarding@resend.dev'),
    }),
  );
}
