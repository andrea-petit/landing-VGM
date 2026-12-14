import type { IncomingMessage, ServerResponse } from 'node:http';

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  const results: Record<string, string> = {};
  const targets = ['zod', '../src/lib/contactSchema.ts'];

  for (const spec of targets) {
    try {
      const mod = (await import(spec)) as Record<string, unknown>;
      results[spec] = 'ok: ' + Object.keys(mod).join(',');
    } catch (error) {
      results[spec] = 'ERR: ' + (error instanceof Error ? error.message : String(error));
    }
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(results));
}
