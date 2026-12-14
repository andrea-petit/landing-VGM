import type { IncomingMessage, ServerResponse } from 'node:http';

/**
 * Función serverless autocontenida a propósito.
 *
 * En Vercel este archivo se transpila de forma aislada: la función no recibe
 * `node_modules` ni los archivos compartidos de `src/`. Por eso no importa
 * `zod` ni `../src/lib/contactSchema.ts` (eso provocaba un 500 al cargar).
 * La validación replica las mismas reglas del esquema del cliente; si cambian
 * en `src/lib/contactSchema.ts`, hay que reflejarlas aquí.
 */

type ApiRequest = IncomingMessage & { body?: unknown };
type ApiResponse = ServerResponse;

type ContactService = 'hvac' | 'pci' | 'gas' | 'piping' | 'otro';

type ContactValues = {
  nombre: string;
  email: string;
  empresa?: string;
  servicio: ContactService;
  mensaje: string;
  consentimiento: boolean;
  website?: string;
};

const serviceValues: readonly ContactService[] = ['hvac', 'pci', 'gas', 'piping', 'otro'];

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const serverMessages = {
  name: 'Nombre inválido',
  email: 'Correo inválido',
  company: 'Empresa demasiado larga',
  service: 'Servicio inválido',
  message: 'Mensaje inválido',
  consent: 'Consentimiento requerido',
};

const serviceNames: Record<ContactService, string> = {
  hvac: 'Climatización HVAC',
  pci: 'Protección contra incendios',
  gas: 'Redes de gas',
  piping: 'Piping industrial',
  otro: 'Otro / no definido',
};

function sendJson(res: ApiResponse, status: number, payload: unknown) {
  if (res.headersSent) return;
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function getIp(req: ApiRequest) {
  const forwarded = req.headers['x-forwarded-for'];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return first?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string) {
  const now = Date.now();

  // Poda ocasional para que el mapa no crezca sin límite en instancias longevas.
  if (hits.size > 5_000) {
    for (const [key, times] of hits) {
      const last = times[times.length - 1] ?? 0;
      if (now - last >= RATE_WINDOW_MS) hits.delete(key);
    }
  }

  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);

  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);
  return false;
}

async function readBody(req: ApiRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  return new Promise((resolve) => {
    let raw = '';
    let tooLarge = false;

    req.on('data', (chunk) => {
      if (tooLarge) return;
      raw += chunk;
      if (raw.length > 100_000) {
        tooLarge = true;
        raw = '';
      }
    });

    req.on('end', () => {
      if (tooLarge) {
        resolve(null);
        return;
      }
      try {
        resolve(raw ? JSON.parse(raw) : null);
      } catch {
        resolve(null);
      }
    });

    req.on('error', () => resolve(null));
  });
}

function parseContact(input: unknown): {
  data: ContactValues | null;
  fields: Record<string, string>;
} {
  if (!input || typeof input !== 'object') {
    return { data: null, fields: { _: 'invalid' } };
  }

  const raw = input as Record<string, unknown>;
  const fields: Record<string, string> = {};

  const nombre = typeof raw.nombre === 'string' ? raw.nombre.trim() : '';
  if (nombre.length < 2 || nombre.length > 80) fields.nombre = serverMessages.name;

  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
    fields.email = serverMessages.email;
  }

  let empresa: string | undefined;
  if (raw.empresa !== undefined && raw.empresa !== null) {
    if (typeof raw.empresa !== 'string') {
      fields.empresa = serverMessages.company;
    } else {
      empresa = raw.empresa.trim();
      if (empresa.length > 100) fields.empresa = serverMessages.company;
    }
  }

  const servicio = typeof raw.servicio === 'string' ? raw.servicio : '';
  if (!serviceValues.includes(servicio as ContactService)) {
    fields.servicio = serverMessages.service;
  }

  const mensaje = typeof raw.mensaje === 'string' ? raw.mensaje.trim() : '';
  if (mensaje.length < 20 || mensaje.length > 1200) {
    fields.mensaje = serverMessages.message;
  }

  if (raw.consentimiento !== true) fields.consentimiento = serverMessages.consent;

  if (Object.keys(fields).length > 0) return { data: null, fields };

  return {
    data: {
      nombre,
      email,
      empresa,
      servicio: servicio as ContactService,
      mensaje,
      consentimiento: true,
      website: typeof raw.website === 'string' ? raw.website : undefined,
    },
    fields,
  };
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    // En desarrollo se permite seguir sin Turnstile; en producción falla cerrado.
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] TURNSTILE_SECRET_KEY no configurada en producción');
      return false;
    }
    return true;
  }

  if (!token) return false;

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== 'unknown') body.set('remoteip', ip);

    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body },
    );
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error('[contact] Error verificando Turnstile', error);
    return false;
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sendEmail(values: ContactValues, locale: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? 'viktorgmc@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL ?? 'VGM Web <onboarding@resend.dev>';
  const service = serviceNames[values.servicio] ?? values.servicio;
  const subject = `Nueva solicitud web — ${service} — ${values.nombre}`;

  if (!apiKey) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('RESEND_API_KEY no configurada en producción');
    }
    console.info(
      '[contact] RESEND_API_KEY no configurada; envío simulado en desarrollo',
      {
        to,
        from,
        email: values.email,
        service,
      },
    );
    return;
  }

  const lines = [
    `Nombre: ${values.nombre}`,
    `Correo: ${values.email}`,
    values.empresa ? `Empresa: ${values.empresa}` : null,
    `Servicio: ${service}`,
    `Idioma: ${locale}`,
    '',
    'Mensaje:',
    values.mensaje,
  ].filter((line): line is string => line !== null);

  const rows = [
    ['Nombre', values.nombre],
    ['Correo', values.email],
    ['Empresa', values.empresa || '—'],
    ['Servicio', service],
    ['Idioma', locale],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#64748b">${escapeHtml(
          label,
        )}</td><td style="padding:4px 0;font-weight:600">${escapeHtml(value)}</td></tr>`,
    )
    .join('');

  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;color:#0f172a">
    <h2 style="font-size:18px;margin:0 0 16px">Nueva solicitud de cotización</h2>
    <table style="border-collapse:collapse;margin-bottom:20px">${rows}</table>
    <div style="padding:16px;border-left:3px solid #2563eb;background:#f8fafc;white-space:pre-wrap">${escapeHtml(
      values.mensaje,
    )}</div>
  </div>`;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: values.email,
      subject,
      text: lines.join('\n'),
      html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend respondió ${response.status}: ${detail.slice(0, 500)}`);
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  try {
    if (req.method !== 'POST') {
      sendJson(res, 405, { ok: false, code: 'method' });
      return;
    }

    const ip = getIp(req);
    if (isRateLimited(ip)) {
      sendJson(res, 429, { ok: false, code: 'rate' });
      return;
    }

    const body = await readBody(req);
    if (!body || typeof body !== 'object') {
      sendJson(res, 400, { ok: false, code: 'invalid' });
      return;
    }

    const parsed = parseContact(body);
    if (!parsed.data) {
      sendJson(res, 400, { ok: false, code: 'invalid', fields: parsed.fields });
      return;
    }

    // Honeypot: un bot lo completa. Se descarta en silencio.
    if (parsed.data.website) {
      sendJson(res, 200, { ok: true });
      return;
    }

    const token =
      typeof (body as { turnstileToken?: unknown }).turnstileToken === 'string'
        ? (body as { turnstileToken: string }).turnstileToken
        : '';
    const human = await verifyTurnstile(token, ip);
    if (!human) {
      sendJson(res, 403, { ok: false, code: 'captcha' });
      return;
    }

    const locale = (body as { locale?: unknown }).locale === 'en' ? 'en' : 'es';

    try {
      await sendEmail(parsed.data, locale);
    } catch (error) {
      console.error('[contact] Error enviando el correo', error);
      sendJson(res, 502, { ok: false, code: 'delivery' });
      return;
    }

    sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error('[contact] Error inesperado', error);
    sendJson(res, 500, {
      ok: false,
      code: 'server',
      detail: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      bodyType: typeof (req as ApiRequest).body,
    });
  }
}
