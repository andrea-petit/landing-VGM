import { z } from 'zod';
import type { Dictionary } from '@/content/i18n';

export const serviceValues = ['hvac', 'pci', 'gas', 'piping', 'otro'] as const;
export type ContactService = (typeof serviceValues)[number];

type ErrorMessages = Dictionary['form']['errors'];

export function createContactSchema(messages: ErrorMessages) {
  return z.object({
    nombre: z.string().trim().min(2, messages.name).max(80, messages.name),
    email: z.string().trim().min(1, messages.email).email(messages.email),
    empresa: z.string().trim().max(100, messages.company).optional(),
    servicio: z
      .string()
      .refine((value) => serviceValues.includes(value as ContactService), {
        message: messages.service,
      }),
    mensaje: z.string().trim().min(20, messages.message).max(1200, messages.message),
    consentimiento: z.boolean().refine((value) => value === true, {
      message: messages.consent,
    }),
    website: z.string().optional(),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
