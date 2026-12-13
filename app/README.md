# VGM — Landing (React)

Aplicación React + Vite + TypeScript de la landing de **VGM Engineering & Consulting**.
Esta carpeta convive con el sitio estático actual (`../index.html`) hasta completar la
migración descrita en [`../PLAYBOOK.md`](../PLAYBOOK.md).

## Requisitos

- Node.js ≥ 20 (probado con Node 26).
- npm ≥ 10.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # desarrollo + /api/contact (http://localhost:5173)
npm run build      # typecheck + build de producción (dist/)
npm run preview    # servir el build
npm run lint       # ESLint (TS + hooks + jsx-a11y)
npm run typecheck  # TypeScript sin emitir
npm run format     # Prettier
```

## Variables de entorno

Copia `.env.example` a `.env` y completa las claves. En local, sin claves, el API
funciona en modo simulación (no envía correo) y Turnstile se omite.

| Variable                  | Ámbito   | Uso                                              |
| ------------------------- | -------- | ------------------------------------------------ |
| `RESEND_API_KEY`          | servidor | Envío del correo con Resend                      |
| `CONTACT_TO_EMAIL`        | servidor | Destinatario (por defecto `viktorgmc@gmail.com`) |
| `CONTACT_FROM_EMAIL`      | servidor | Remitente verificado en Resend                   |
| `TURNSTILE_SECRET_KEY`    | servidor | Verificación de Cloudflare Turnstile             |
| `VITE_TURNSTILE_SITE_KEY` | cliente  | Widget de Turnstile en el formulario             |

En producción ambas claves de Turnstile y la de Resend son obligatorias: si faltan,
el API falla cerrado (no envía y responde error).

## Estructura

```
api/
└── contact.ts               # función serverless (Vercel): validación, rate limit,
                             # Turnstile y envío con Resend
src/
├── main.tsx                 # entrypoint
├── App.tsx                  # composición + servicio preseleccionado + privacidad
├── styles/
│   ├── tokens.css           # variables de diseño (color, tipo, espacio, motion)
│   ├── globals.css          # reset + base + utilidades mínimas
│   └── motion.css           # revelados al hacer scroll
├── components/
│   ├── brand/               # Logo (isotipo + wordmark)
│   ├── layout/              # Header, Footer, MobileCtaBar
│   ├── sections/            # Hero, Services, Experience, Method, About, Faq, Contact
│   └── ui/                  # Button, Container, Section, Field, Accordion,
│                            # Turnstile, PrivacyDialog, iconos
├── content/
│   ├── site.ts              # datos de contacto y dominio
│   ├── navigation.ts        # secciones y orden del menú
│   ├── services.ts          # 4 especialidades, alcance y normas
│   ├── experience.ts        # tipos de proyecto (sin datos confidenciales)
│   ├── method.ts            # 5 etapas y entregables
│   ├── faq.ts               # preguntas frecuentes
│   ├── credentials.ts       # UNEFM + diplomado UNAB
│   ├── types.ts             # tipo Localized<T>
│   └── i18n/                # diccionarios es-CL / en
├── hooks/                   # scroll spy, focus trap, scroll lock, revelados
├── i18n/                    # provider + hook useI18n
└── lib/
    ├── localized.ts         # pick(lang, valor)
    ├── contactSchema.ts     # esquema zod compartido cliente/servidor
    └── validation.ts        # re-export del esquema
```

## Convenciones

- **Sin Tailwind.** CSS Modules por componente + custom properties globales.
- Un componente por archivo; imports absolutos con `@/…`.
- Nada de copy hardcodeado en JSX: todo vive en `src/content/i18n`.
- Animaciones solo con `transform`/`opacity` y respetando `prefers-reduced-motion`.
- Accesibilidad: foco visible, navegación por teclado, `aria-*` correctos.

## Estado (Fase 4)

- [x] Fase 1: scaffold, tokens, componentes base, header/footer, hero y selector de idioma.
- [x] Fase 2: contenido bilingüe real, todas las secciones y formulario validado.
- [x] Fase 3: entrada del hero, revelados con IntersectionObserver, flotación sutil del
      diagrama, subrayado animado del menú y respeto por `prefers-reduced-motion`.
- [x] Fase 4: `POST /api/contact` con zod, honeypot, rate limit, Turnstile y Resend.
- [x] Estados del formulario: enviando, éxito y errores diferenciados (captcha, límite,
      entrega, red, validación) con salida directa por correo.
- [x] Política de privacidad bilingüe en diálogo accesible desde el formulario y el footer.
- [x] Cabeceras de seguridad y CSP en `vercel.json`.
- [x] Build y lint en verde; QA de API y UI.

## Despliegue

El proyecto de Vercel debe usar **`app/` como Root Directory**. Vercel detecta Vite,
construye `dist/` y publica `api/contact.ts` como función serverless. Configura las
variables de entorno de la tabla anterior en el panel del proyecto.

> **Rate limit:** el límite es en memoria por instancia. Para tráfico alto, sustituir
> por Upstash Redis o Vercel KV manteniendo la misma interfaz del handler.
