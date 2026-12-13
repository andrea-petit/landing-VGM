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
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # typecheck + build de producción (dist/)
npm run preview    # servir el build
npm run lint       # ESLint (TS + hooks + jsx-a11y)
npm run typecheck  # TypeScript sin emitir
npm run format     # Prettier
```

## Estructura

```
src/
├── main.tsx                 # entrypoint
├── App.tsx                  # composición de la página + servicio preseleccionado
├── styles/
│   ├── tokens.css           # variables de diseño (color, tipo, espacio, motion)
│   ├── globals.css          # reset + base + utilidades mínimas
│   └── motion.css           # keyframes compartidos
├── components/
│   ├── brand/               # Logo (isotipo + wordmark)
│   ├── layout/              # Header, Footer, MobileCtaBar
│   ├── sections/            # Hero, Services, Experience, Method, About, Faq, Contact
│   └── ui/                  # Button, Container, Section, Field, Accordion, iconos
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
├── hooks/                   # scroll spy, focus trap, scroll lock
├── i18n/                    # provider + hook useI18n
└── lib/
    ├── localized.ts         # pick(lang, valor)
    └── validation.ts        # esquema zod del formulario
```

## Convenciones

- **Sin Tailwind.** CSS Modules por componente + custom properties globales.
- Un componente por archivo; imports absolutos con `@/…`.
- Nada de copy hardcodeado en JSX: todo vive en `src/content/i18n`.
- Animaciones solo con `transform`/`opacity` y respetando `prefers-reduced-motion`.
- Accesibilidad: foco visible, navegación por teclado, `aria-*` correctos.

## Estado (Fase 2)

- [x] Fase 1: scaffold, tokens, componentes base, header/footer, hero y selector de idioma.
- [x] Contenido bilingüe real en `src/content/` (es-CL + en) con helper `pick()`.
- [x] Servicios: 4 especialidades, alcance, normas de referencia y CTA que preselecciona
      el servicio en el formulario.
- [x] Experiencia por tipo de proyecto, sin clientes, direcciones, planos ni métricas.
- [x] Metodología en 5 etapas con entregables.
- [x] Sobre mí: foto, formación UNEFM + diplomado UNAB, idiomas y LinkedIn.
- [x] FAQ en acordeón accesible (`aria-expanded`, `aria-controls`, `inert`).
- [x] Formulario validado con `react-hook-form` + `zod` (incluye honeypot y consentimiento).
- [x] Build y lint en verde; QA con Playwright sin errores de consola.

> **Envío provisional:** el formulario abre el cliente de correo con el mensaje preparado
> (`mailto:`). En Fase 4 se reemplaza por `POST /api/contact` (Resend + Turnstile) sin
> cambiar campos ni validación.
