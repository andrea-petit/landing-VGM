import type { IncomingMessage, ServerResponse } from 'node:http';
import { createContactSchema } from '../src/lib/contactSchema.ts';

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  const schema = createContactSchema({
    name: 'name',
    email: 'email',
    company: 'company',
    service: 'service',
    message: 'message',
    consent: 'consent',
  });

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ ok: true, schema: typeof schema.safeParse }));
}
