# Playbook técnico — Landing VGM Engineering & Consulting

> Documento de referencia para diseñar, construir y mantener la landing de servicios
> profesionales de **Viktor Miquilena**, ingeniero mecánico especializado en HVAC,
> protección contra incendios, redes de gas y piping. Mercado objetivo: **Santiago de Chile**.
>
> Stack objetivo: **React + Vite + TypeScript + CSS Modules** (sin Tailwind). Estado
> actual: landing estática (`index.html` + `main.js` + `styles.css`) que sirve como
> referencia de contenido y como línea base de diseño; este playbook define la migración
> y el estándar de calidad.

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Contexto del negocio y posicionamiento](#2-contexto-del-negocio-y-posicionamiento)
3. [Objetivos, métricas y criterios de éxito](#3-objetivos-métricas-y-criterios-de-éxito)
4. [Audiencia y mensajes clave](#4-audiencia-y-mensajes-clave)
5. [Arquitectura de información](#5-arquitectura-de-información)
6. [Sistema de diseño](#6-sistema-de-diseño)
7. [Rediseño de marca y logo](#7-rediseño-de-marca-y-logo)
8. [Stack técnico y dependencias](#8-stack-técnico-y-dependencias)
9. [Estructura de archivos](#9-estructura-de-archivos)
10. [Estrategia de animación](#10-estrategia-de-animación)
11. [Formulario de contacto funcional](#11-formulario-de-contacto-funcional)
12. [Internacionalización (es-CL / en)](#12-internacionalización-es-cl--en)
13. [SEO local y datos estructurados](#13-seo-local-y-datos-estructurados)
14. [Accesibilidad (WCAG 2.2 AA)](#14-accesibilidad-wcag-22-aa)
15. [Rendimiento](#15-rendimiento)
16. [Seguridad y privacidad](#16-seguridad-y-privacidad)
17. [Contenido, copy y prueba social](#17-contenido-copy-y-prueba-social)
18. [Conversión y CTAs](#18-conversión-y-ctas)
19. [Buenas prácticas de código](#19-buenas-prácticas-de-código)
20. [Testing y QA](#20-testing-y-qa)
21. [Plan de migración y roadmap](#21-plan-de-migración-y-roadmap)
22. [Definition of Done](#22-definition-of-done)
23. [Skills instalados y cuándo usarlos](#23-skills-instalados-y-cuándo-usarlos)
24. [Decisiones abiertas y datos que faltan](#24-decisiones-abiertas-y-datos-que-faltan)
25. [Anexos](#25-anexos)

---

## 1. Resumen ejecutivo

La landing es una **página de captación de clientes (lead generation)** para un
profesional independiente de ingeniería mecánica en Santiago de Chile. No es un
e-commerce ni un portal: su único trabajo es convertir visitas en **solicitudes de
cotización o visitas técnicas calificadas**.

Tres pilares:

1. **Credibilidad técnica.** Viktor compite contra empresas de ingeniería. La web debe
   transmitir rigor (normas, cálculo, supervisión, experiencia real), no "servicios
   genéricos".
2. **Claridad comercial.** En menos de 10 segundos el visitante debe entender qué
   problemas resuelve, para quién y cómo contactarlo.
3. **Experiencia fluida.** Animaciones con intención técnica (flujo de aire, trazado de
   ductos, planos) que refuercen el mensaje y no distraigan. Inspiración de referencia:
   `puntoservices.net` (tabs, carrusel, acordeón, revelados al scroll), **sin copiar**
   su estructura ni su estética.

Decisiones clave ya tomadas:

| Tema | Decisión |
|---|---|
| Framework | React (Vite + TypeScript) |
| Estilos | **CSS Modules + custom properties** (sin Tailwind) |
| Paleta | Azul / negro / blanco (se mantiene) |
| Mercado | Santiago de Chile, es-CL |
| Dominio | `vgm-engineering.com` |
| Contacto | **Solo correo** (`viktorgmc@gmail.com`); sin WhatsApp |
| Idiomas | Español (es-CL) + inglés obligatorio |
| Formulario | Funcional, con backend serverless y antispam |
| Logo | Rediseño profesional (brief en §7) |
| Animación | Motion (Framer Motion) + SVG/canvas ligero; respeta `prefers-reduced-motion` |

---

## 2. Contexto del negocio y posicionamiento

### 2.1 Perfil profesional

**Viktor Miquilena** — Ingeniero mecánico.

- Más de **7 años** de experiencia.
- Especialidad principal: **proyectos de climatización (HVAC)**.
- Competencias complementarias: **sistemas contra incendios**, **redes de gas** y **piping**.
- Idiomas: **español e inglés**.

### 2.1.1 Formación académica (fuente: LinkedIn)

| Título | Institución | Periodo | Nota |
|---|---|---|---|
| **Grado en Ingeniería, Mechanical Engineering** | Universidad Nacional Experimental Francisco de Miranda (UNEFM), Venezuela | 2013 – 2018 | **15,29** |
| **Diplomado en Proyectos de Climatización en Edificación Sustentable** | Universidad Andrés Bello (UNAB), Chile | oct. 2022 – jun. 2023 | — |

Notas:

- El diplomado de la **UNAB** es el activo de credibilidad más fuerte para el mercado
  chileno: demuestra formación local y especialización en climatización sustentable.
- El dato del LinkedIn dice "jun. de 2033"; se interpreta como **junio de 2023**
  (error de tipeo). Confirmar antes de publicar.
- **Corregir el sitio actual:** `index.html` muestra "Ingeniero Mecánico · UPV", que no
  corresponde a la formación real. Debe ser **UNEFM**.
- No hay sección de "Licencias y certificaciones" en el perfil: **no inventar**
  certificaciones adicionales. Si existen (p. ej. cursos de NFPA, ASHRAE, SEC), añadirlas
  a `src/content/credentials.ts` con nombre, entidad, año e ID público.

```ts
// src/content/credentials.ts (modelo)
export type Credential = {
  title: string;
  institution: string;
  kind: "degree" | "diploma" | "certification";
  startYear: number;
  endYear?: number;
  grade?: string;
  country: string;
  url?: string;
};
```

### 2.2 Propuesta de valor

> "Diseño, cálculo y supervisión de sistemas mecánicos que funcionan: climatización
> eficiente, protección contra incendios normada y redes de gas seguras, para proyectos
> en Santiago de Chile."

El diferencial no es "hacer instalaciones", sino **criterio de ingeniería**: dimensionar
bien, cumplir norma, coordinar especialidades y evitar sobrecostos en obra.

### 2.3 Posicionamiento

- **Categoría:** consultoría e ingeniería mecánica de especialidades (MEP parcial).
- **Credencial diferencial:** formación internacional (UNEFM, Venezuela) + **diplomado
  local en climatización sustentable (UNAB, Chile)**; combina experiencia técnica con
  conocimiento del marco normativo y de edificación chileno.
- **Enemigo del cliente:** instalaciones mal dimensionadas, observaciones en recepción
  municipal, retrabajos, consumo energético alto, riesgo de incendio/gas.
- **Promesa:** proyectos que pasan revisión y funcionan a la primera.
- **Tono:** técnico, directo, sobrio, sin superlativos vacíos.

### 2.4 Marco normativo de referencia (Chile)

> Verificar siempre vigencia y alcance con la autoridad competente. Este listado sirve
> para el copy y para el discurso de credibilidad, no como asesoría legal.

| Ámbito | Referencias habituales |
|---|---|
| Gas combustible | D.S. 66/2007 (Reglamento de Seguridad de Instalaciones de Combustibles Gaseosos), normativa y trámites **SEC** |
| Incendios | **OGUC** (D.S. 47) Título 4, **NCh 2111/2112**, NFPA 13/14/20/72/90A según proyecto |
| Climatización | **ASHRAE** 55, 62.1, 90.1; buenas prácticas de eficiencia energética; **Ley 21.305** (eficiencia energética) |
| Construcción | OGUC, permisos de edificación, recepción final municipal |
| Datos personales | **Ley 21.719** (nueva ley de protección de datos, en vigor desde dic-2026) y Ley 19.628 |
| Consumo | **Ley 19.496** (SERNAC) para la relación con clientes |

Regla de copy: nombrar normas **solo si se aplican al servicio descrito**, y evitar
afirmar certificaciones que Viktor no pueda respaldar.

---

## 3. Objetivos, métricas y criterios de éxito

### 3.1 Objetivos de negocio (12 meses)

1. Generar **8–15 leads calificados/mes** desde la web.
2. Posicionar la marca personal "Viktor Miquilena — ingeniería mecánica" en Santiago.
3. Reducir el tiempo de cualificación: el formulario debe entregar contexto suficiente
   para cotizar sin una llamada exploratoria larga.

### 3.2 KPIs técnicos y de producto

| KPI | Objetivo |
|---|---|
| LCP (móvil, 4G) | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| Peso JS inicial (gzip) | ≤ 150 KB |
| Lighthouse Performance | ≥ 90 móvil |
| Lighthouse Accessibility | ≥ 95 |
| Tasa de conversión del formulario (visitas → envío) | ≥ 2 % |
| Tasa de finalización del formulario (inicio → envío) | ≥ 60 % |
| Errores de envío | < 1 % |

### 3.3 Eventos de analítica (sin cookies invasivas)

`hero_cta_click`, `email_click`, `service_card_open`, `case_view`, `faq_open`,
`form_start`, `form_submit`, `form_success`, `form_error`.

Recomendado: **Plausible** o **Umami** (autohospedado). Evitar GA4 salvo exigencia
explícita (peso + consentimiento).

---

## 4. Audiencia y mensajes clave

### 4.1 Segmentos

| Segmento | Necesidad | Mensaje |
|---|---|---|
| Inmobiliarias / desarrolladores | Cumplir norma y plazos | "Ingeniería que pasa la recepción municipal sin observaciones." |
| Arquitectos / oficinas de proyecto | Coordinación MEP | "Integro climatización, gas e incendios en un solo criterio de diseño." |
| Pymes / retail / industria | Confort y eficiencia | "Sistemas dimensionados para tu operación, no catálogos genéricos." |
| Administradores de edificios | Mantenimiento y seguridad | "Auditoría técnica y planes de mejora con prioridades claras." |
| Constructoras | Supervisión en obra | "Reviso, corrijo y documento antes de que el error cueste." |

### 4.2 Objeciones a resolver en la página

- "¿Trabaja solo o tiene equipo?" → explicar modelo de trabajo y alcance.
- "¿Tiene experiencia en Chile?" → experiencia documentada y normativa local,
  **sin revelar clientes ni datos confidenciales**.
- "¿Cuánto cuesta?" → explicar que se cotiza por alcance; dar rangos o "desde".
- "¿Atiende urgencias?" → definir tiempos de respuesta.
- "¿Es confiable?" → credenciales, colegiatura, seguros, testimonios.

---

## 5. Arquitectura de información

### 5.1 Secciones (orden y propósito)

| # | Sección | Propósito | CTA |
|---|---|---|---|
| 1 | **Hero** | Qué hace, para quién, prueba rápida | "Solicitar cotización" / "Agendar visita técnica" |
| 2 | **Servicios** | 4 especialidades con alcance concreto | "Cotizar este servicio" (prellena el form) |
| 3 | **Experiencia y alcances** | Tipos de proyecto y entregables, **sin clientes ni datos confidenciales** | "Hablemos de tu proyecto" |
| 4 | **Metodología** | Cómo trabaja (levantamiento → cálculo → planos → supervisión) | — |
| 5 | **Normas y herramientas** | Credibilidad técnica (ASHRAE, NFPA, AutoCAD/Revit, etc.) | — |
| 6 | **Sobre Viktor** | Persona + experiencia + foto profesional | "Conocer más" / LinkedIn |
| 7 | **Testimonios** | Prueba social | — |
| 8 | **FAQ** | Objeciones y logística | "Aún tengo dudas" → contacto |
| 9 | **Contacto** | Formulario + canales directos | Enviar |
| 10 | **Footer** | Legal, navegación, NAP | — |

### 5.2 Reglas de contenido por sección

- **Hero:** titular con beneficio + especialidad + ciudad. Ej.: *"Ingeniería mecánica
  para climatización, gas e incendios en Santiago."* Subtítulo con 7+ años, formación
  (UNEFM + diplomado UNAB) y alcance. Dos CTAs máximo.
- **Servicios:** tarjeta = problema → solución → entregables → norma aplicable.
  Nada de listas de palabras sueltas.
- **Experiencia (sin casos confidenciales):** prohibido publicar nombres de clientes,
  direcciones, planos o métricas de proyectos realizados bajo otra empresa. En su lugar:
  - **tipos de proyecto** ("climatización de oficinas", "red de gas para cocina
    industrial", "diseño de red húmeda para bodega"),
  - **alcance y entregables** (memoria de cálculo, planos, especificaciones, supervisión),
  - **normas aplicadas**,
  - **rangos agregados** solo si no identifican al cliente (p. ej. "proyectos de 200 a
    2.000 m²"), y aun así con cautela.
  - Recurso visual: diagramas y esquemas genéricos propios, nunca fotos de obra ajena.
- **Metodología:** 4–5 pasos con tiempo estimado y qué recibe el cliente en cada uno.
- **FAQ:** 6–8 preguntas reales de ventas (plazos, alcance, cómo se cotiza,
  permisos, urgencias). **Sin rangos de honorarios.**
- **Contacto:** formulario a la izquierda, datos directos a la derecha.

### 5.3 Navegación

- Desktop: logo + 5–6 enlaces + CTA primario.
- Móvil: drawer accesible + barra CTA fija inferior (Cotizar + Correo).
- Scroll-spy con sección activa.
- Skip link al contenido.

---

## 6. Sistema de diseño

### 6.1 Principios visuales

1. **Precisión técnica:** retícula visible, líneas finas, esquinas contenidas.
2. **Contraste claro:** fondos blancos para lectura, bloques negros para énfasis.
3. **Azul como señal:** el azul indica acción y datos, no decora todo.
4. **Movimiento con propósito:** el aire/fluido se mueve; el texto no baila.

### 6.2 Paleta (tokens)

```css
:root {
  /* Marca */
  --color-brand-50:  #eff6ff;
  --color-brand-100: #dbeafe;
  --color-brand-400: #60a5fa;
  --color-brand-500: #3b82f6;
  --color-brand-600: #2563eb;  /* primario */
  --color-brand-700: #1d4ed8;
  --color-accent:    #22d3ee;  /* cian: aire / flujo */

  /* Neutros */
  --color-ink-950: #020617;
  --color-ink-900: #0f172a;  /* negro azulado de marca */
  --color-ink-800: #1e293b;
  --color-ink-700: #334155;
  --color-ink-500: #64748b;
  --color-ink-300: #cbd5e1;
  --color-ink-100: #f1f5f9;
  --color-surface: #ffffff;

  /* Semánticos */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger:  #ef4444;

  /* Tipografía */
  --font-sans: "Inter", system-ui, sans-serif;
  --font-display: "Space Grotesk", "Inter", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Radios */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;

  /* Sombras */
  --shadow-sm: 0 1px 2px rgb(2 6 23 / 0.06);
  --shadow-md: 0 12px 30px -14px rgb(37 99 235 / 0.45);
  --shadow-lg: 0 25px 60px -25px rgb(37 99 235 / 0.55);

  /* Movimiento */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-standard: cubic-bezier(0.2, 0.7, 0.3, 1);
  --dur-fast: 160ms;
  --dur-base: 280ms;
  --dur-slow: 600ms;
}
```

Reglas:

- **Contraste mínimo 4.5:1** para texto normal; 3:1 para texto grande y elementos UI.
- El azul 600 sobre blanco cumple; **nunca** azul 500 sobre negro para párrafos.
- Un solo color de acento por vista; el cian se reserva para flujo/aire.
- Modo oscuro opcional: no es requisito; si se implementa, debe ser sistémico (tokens),
  no clases sueltas.

### 6.3 Tipografía

| Rol | Fuente | Uso |
|---|---|---|
| Display | Space Grotesk 600/700 | Titulares H1–H2 |
| Texto | Inter 400/500/600 | Párrafos, UI |
| Datos | JetBrains Mono 500 | Cifras, normas, etiquetas técnicas |

Escala (rem, base 16 px):

```
H1  clamp(2.5rem, 5vw, 4rem)   / 1.05  / -0.02em
H2  clamp(1.75rem, 3vw, 2.5rem)/ 1.15  / -0.01em
H3  1.25rem / 1.3
Body 1rem / 1.65
Small 0.875rem / 1.5
Micro 0.75rem / 1.4 (uppercase, tracking 0.08em)
```

- Máximo **65–75 caracteres** por línea de párrafo.
- Cargar solo los pesos usados; `font-display: swap`; subconjunto `latin`.

### 6.4 Espaciado y layout

- Escala 4/8: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Contenedor: `max-width: 1200px`, padding lateral 16/24/32.
- Grid de 12 columnas en desktop, 4 en móvil.
- Secciones: `padding-block` 64 px móvil / 96–128 px desktop.
- Ritmo vertical consistente; evitar "saltos" entre secciones.

### 6.5 Componentes base

`Button` (primary/secondary/ghost), `Card`, `Badge`, `SectionHeader`, `Field`,
`Select`, `Textarea`, `Accordion`, `Tabs`, `Timeline`, `Stat`, `Marquee`,
`Reveal`, `Logo`.

Cada componente: props tipadas, estados hover/focus/active/disabled, foco visible,
`aria-*` cuando corresponda, sin lógica de negocio embebida.

### 6.6 Estrategia de estilos (sin Tailwind)

- **CSS Modules** por componente (`Button.module.css`) con nombres locales.
- **Tokens globales** en `src/styles/tokens.css` (`:root` + `[data-theme]`).
- **Reset + base** en `src/styles/globals.css` (box-sizing, tipografía, foco, scroll).
- **PostCSS + Autoprefixer** en build; sin frameworks de utilidades.
- Composición de clases con `clsx` (sin `tailwind-merge`).
- Convención: `.block`, `.block__element`, `.block--variant` dentro del módulo.
- Media queries con `@media` nativo; sin `@apply` ni config de tema en JS.
- Variables para todo lo repetible (color, spacing, radio, sombra, duración).
- Ningún estilo global nuevo sin justificación; evitar selectores por etiqueta.

```css
/* Button.module.css */
.button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: background-color var(--dur-fast) var(--ease-standard),
    transform var(--dur-fast) var(--ease-standard);
}
.primary {
  background: var(--color-brand-600);
  color: #fff;
}
.primary:hover { background: var(--color-brand-700); }
.primary:active { transform: translateY(1px); }
```

---

## 7. Rediseño de marca y logo

### 7.1 Problema del logo actual

El isotipo actual es una "V" genérica en un cuadrado con gradiente. No comunica
ingeniería, no escala a favicon y compite con cualquier startup tecnológica.

### 7.2 Concepto propuesto

Construir el logo desde **tres ideas del oficio**:

1. **Flujo de aire** — una línea que se curva y acelera (HVAC).
2. **Ducto / tubería** — geometría ortogonal con codos (piping, gas).
3. **Precisión** — retícula y trazos constantes (plano técnico).

Direcciones a explorar (elegir una):

- **A. Monograma VGM modular:** "V" construida con dos trazos de ducto y un nodo
  central; el nodo puede ser un punto de aire.
- **B. Isotipo "flujo":** tres líneas paralelas que se curvan y convergen; lectura de
  caudal + inicial oculta.
- **C. Sello técnico:** monograma dentro de un hexágono/plano con esquinas de plano.

### 7.3 Especificaciones de entrega

| Elemento | Requisito |
|---|---|
| Versiones | Horizontal, vertical, isotipo solo, monocromo positivo/negativo |
| Formatos | SVG optimizado (principal), PNG @1x/@2x, favicon 32/180/512 |
| Área de resguardo | ≥ altura de la "V" en todos los lados |
| Tamaño mínimo | 24 px de alto (isotipo), 96 px (horizontal) |
| Color | Azul 600 sobre blanco; blanco sobre negro 900; nunca sobre foto sin overlay |
| Tipografía del wordmark | Space Grotesk 600, tracking -0.01em, "VGM" + "ENGINEERING" en micro |
| Usos prohibidos | Deformar, rotar, gradientes arcoíris, sombras duras, contornos |

### 7.4 Criterios de aceptación

- Legible a 24 px y en favicon de 16 px.
- Funciona en una sola tinta (impresión, sellos, uniformes).
- Coherente con la animación del hero (mismo lenguaje de líneas).
- Archivo `logo.svg` < 8 KB, sin fuentes embebidas, con `viewBox`.

---

## 8. Stack técnico y dependencias

### 8.1 Núcleo

| Capa | Elección | Motivo |
|---|---|---|
| Build | **Vite 6+** | Rápido, simple, ideal para landing |
| UI | **React 19 + TypeScript** | Requisito del cliente, tipado fuerte |
| Estilos | **CSS Modules + custom properties** + PostCSS/Autoprefixer | Sin Tailwind; control total y menos dependencias |
| Animación | **motion** (Framer Motion) | API declarativa, `LazyMotion`, respeta reduced-motion |
| Iconos | **lucide-react** | Tree-shakeable, coherente |
| Formularios | **react-hook-form + zod** | Validación tipada, rendimiento |
| i18n | **react-i18next** (o diccionario propio si es solo 2 idiomas) | es-CL + en |
| Fechas/números | `Intl` nativo | Sin dependencias extra |

### 8.2 Infraestructura

| Necesidad | Opción recomendada | Alternativa |
|---|---|---|
| Hosting | Vercel | Netlify / Cloudflare Pages |
| Form backend | Función serverless `/api/contact` + **Resend** | Formspree |
| Antispam | Honeypot + **Cloudflare Turnstile** | hCaptcha |
| Rate limit | Upstash Redis | En memoria (no recomendado en serverless) |
| Analítica | Plausible / Umami | Vercel Analytics |
| Monitoreo | Sentry (front + función) | — |
| Dominio | `vgm-engineering.com` (`.com` confirmado) | — |

### 8.3 Reglas de dependencias

- Justificar cada dependencia nueva (peso vs. beneficio).
- Preferir nativas del navegador (`IntersectionObserver`, `dialog`, `Intl`).
- Nada de librerías de scroll hijacking pesadas; si se usa smooth scroll, debe ser
  opcional y desactivable.
- Bloquear versiones con lockfile; auditar con `npm audit` en CI.

---

## 9. Estructura de archivos

> **Implementación actual:** la app React vive en **`app/`** (raíz del proyecto Vite),
> mientras la landing estática legacy sigue en la raíz del repositorio hasta el corte
> final. El árbol siguiente describe `app/`.

```
app/
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.jpg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── media/                    # imágenes optimizadas (webp/avif)
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles/
│   │   ├── tokens.css            # variables de marca, tipografía, movimiento
│   │   ├── globals.css           # reset, base y foco
│   │   └── motion.css            # keyframes compartidos
│   ├── components/
│   │   ├── ui/                   # Button, Card, Badge, Field, Accordion…
│   │   ├── layout/               # Header, Footer, MobileCtaBar, Container
│   │   ├── sections/             # Hero, Services, Cases, Method, About…
│   │   └── motion/               # Reveal, Stagger, Parallax, AirflowCanvas
│   ├── content/
│   │   ├── site.ts               # datos de contacto, NAP, redes
│   │   ├── credentials.ts        # formación y certificaciones verificadas
│   │   ├── services.ts           # servicios + entregables + normas
│   │   ├── experience.ts         # tipos de proyecto y alcances (anonimizados)
│   │   ├── faq.ts                # preguntas y respuestas
│   │   └── i18n/
│   │       ├── es.ts             # diccionario es-CL (tipado)
│   │       ├── en.ts             # diccionario en
│   │       └── index.ts          # tipos + resolución de idioma
│   ├── lib/
│   │   ├── analytics.ts          # eventos tipados
│   │   ├── validation.ts         # esquema zod compartido
│   │   ├── seo.ts                # metadata + JSON-LD
│   │   └── utils.ts              # clsx(), formatters
│   ├── hooks/
│   │   ├── useScrollSpy.ts
│   │   ├── useReducedMotion.ts
│   │   ├── useMediaQuery.ts
│   │   └── useIntersection.ts
│   └── types/
│       └── index.ts
├── api/
│   └── contact.ts                # serverless (si el hosting lo soporta)
├── tests/
│   ├── unit/
│   └── e2e/
├── .env.example
├── .gitignore
├── eslint.config.js
├── tsconfig.json
├── vite.config.ts
├── postcss.config.js
├── package.json
├── PLAYBOOK.md                   # este documento
└── README.md
```

Reglas:

- **Nada de lógica de contenido en los componentes**: el copy vive en `content/`.
- Un componente por archivo, nombre en PascalCase, `index.ts` solo para reexportar.
- Imports absolutos `@/…` configurados en `tsconfig` y `vite`.
- `api/` separado del bundle del cliente: nunca importar secretos en `src/`.

---

## 10. Estrategia de animación

### 10.1 Principios

1. **Una idea por sección.** No animar todo; jerarquizar.
2. **El movimiento explica.** Aire que fluye, ducto que se dibuja, dato que cuenta.
3. **60 fps o nada.** Solo `transform` y `opacity`; nunca animar `width`, `top`, `box-shadow`.
4. **Entrada, no bucle infinito** (salvo un detalle del hero).
5. **Reduced motion primero.** `useReducedMotion()` desactiva desplazamientos y parallax.

### 10.2 Lenguaje visual de referencia (inspiración, no copia)

De `puntoservices.net` se toma el **ritmo**: revelados suaves, pestañas, carrusel de
categorías, acordeón. Se descarta su estética de marketplace. Nuestra versión:

| Patrón | Uso en VGM | Implementación |
|---|---|---|
| Reveal on scroll | Todas las secciones | `Reveal` + IntersectionObserver, 12–24 px, 600 ms |
| Stagger | Listas de servicios, FAQ | `Stagger` con delay 60–80 ms |
| Hero airflow | Animación central | SVG paths animados + partículas canvas |
| Línea de plano | Fondos de sección | SVG con `stroke-dasharray` animado |
| Contador | Cifras (7+ años, m², proyectos) | `useInView` + requestAnimationFrame |
| Timeline | Metodología | Progreso ligado al scroll (`useScroll`) |
| Marquee | Normas y herramientas | CSS `translateX`, pausa en hover/fuera de vista |
| Tabs | Experiencia por especialidad | Estado local + `layoutId` |
| Parallax sutil | Diagramas/esquemas propios | `useScroll` + `useTransform`, máx. ±24 px |

### 10.3 Animación central del hero

**Concepto:** un esquema isométrico de un sistema HVAC (ducto principal → ramales →
difusores) con partículas de aire que recorren las trayectorias. Al hacer scroll, el
sistema se "ensambla" y las partículas aceleran. En móvil, versión simplificada sin canvas.

Implementación recomendada:

- SVG con paths y `motion.path` (`pathLength` 0→1) para el dibujo.
- Partículas: canvas 2D con máx. 40–60 nodos, `requestAnimationFrame`, pausa con
  `IntersectionObserver` y `visibilitychange`.
- Paleta: trazos `--color-brand-600`, partículas `--color-accent`, fondo `--color-ink-950`.
- Fallback: imagen estática (`hero-static.webp`) si `prefers-reduced-motion` o canvas no disponible.

Reglas de rendimiento:

- Canvas: `devicePixelRatio` limitado a 2; resize con debounce.
- No usar WebGL salvo que se justifique; 2D basta.
- Cargar la animación del hero con `React.lazy` si supera 20 KB.

### 10.4 Tokens de movimiento

```ts
export const motionTokens = {
  duration: { fast: 0.16, base: 0.28, slow: 0.6 },
  ease: {
    out: [0.16, 1, 0.3, 1],
    standard: [0.2, 0.7, 0.3, 1],
  },
  distance: { sm: 12, md: 24, lg: 40 },
} as const;
```

### 10.5 Presupuesto de animación

- Máximo **2 animaciones simultáneas** por viewport.
- Ninguna animación bloquea la lectura ni el foco.
- `will-change` solo durante la animación (remover al terminar).
- Sin animaciones en `input`, `select` ni texto que se está leyendo.

---

## 11. Formulario de contacto funcional

### 11.1 Campos

| Campo | Tipo | Obligatorio | Validación |
|---|---|---|---|
| `nombre` | text | Sí | 2–80 caracteres |
| `email` | email | Sí | RFC básico + dominio |
| `empresa` | text | No | ≤ 100 |
| `servicio` | select | Sí | hvac / pci / gas / piping / otro |
| `mensaje` | textarea | Sí | 20–1200 caracteres |
| `consentimiento` | checkbox | Sí | Ley 21.719 |
| `website` | honeypot | — | oculto, debe venir vacío |

### 11.2 Esquema de validación (zod, compartido cliente/servidor)

```ts
// app/src/lib/contactSchema.ts — mismo esquema en cliente y servidor
export function createContactSchema(messages: ContactMessages) {
  return z.object({
    nombre: z.string().trim().min(2, messages.name).max(80, messages.name),
    email: z.string().trim().min(1, messages.email).email(messages.email).max(160),
    empresa: z.string().trim().max(100).optional(),
    servicio: z.string().refine((v) => serviceValues.includes(v as ContactService)),
    mensaje: z.string().trim().min(20, messages.message).max(1200),
    consentimiento: z.boolean().refine((v) => v === true, { message: messages.consent }),
    website: z.string().optional(), // honeypot
  });
}
```

> **Estado actual (Fase 4, completada):** cliente y servidor comparten
> `createContactSchema()` (`app/src/lib/contactSchema.ts`); el cliente pasa los mensajes
> del diccionario i18n y el servidor mensajes genéricos. El envío real es
> `POST /api/contact` con estados de éxito y error diferenciados.

### 11.3 Flujo de envío

```
Usuario → validación cliente (RHF+zod) → POST /api/contact
        → rate limit por IP + honeypot + Turnstile
        → validación servidor (mismo schema)
        → Resend (correo a Viktor, reply-to del remitente)
        → 200 { ok: true } | 4xx/5xx { ok: false, code }
```

### 11.4 Función serverless (esqueleto)

### 11.4 Función serverless (implementación)

`app/api/contact.ts` exporta un handler Node (`IncomingMessage`/`ServerResponse`) que:

1. Rechaza métodos distintos de `POST` (`405`).
2. Aplica rate limit en memoria (5 envíos / 10 min por IP).
3. Lee y valida el cuerpo con `createContactSchema()` (`400` + `fields`).
4. Descarta el honeypot `website` respondiendo `200` sin enviar.
5. Verifica Turnstile con `siteverify` (`403`). Sin secreto falla cerrado en producción.
6. Envía el correo con Resend vía `fetch`, con `reply_to` del remitente (`502` si falla).
7. Responde `200 { ok: true }` o `{ ok: false, code }` según el caso.

En `npm run dev`, `vite.config.ts` monta el mismo handler como middleware de
`/api/contact`, de modo que el formulario funciona sin desplegar.

### 11.5 Requisitos de UX y accesibilidad

- Labels visibles, no placeholders como única etiqueta.
- Errores junto al campo (`aria-describedby`) y resumen con `role="alert"`.
- Estado de carga con `aria-busy`, botón deshabilitado y spinner.
- Éxito: mensaje persistente + `focus` al mensaje.
- Error de red: reintento sin perder datos; ofrecer el correo directo como respaldo.
- `autocomplete` correcto (`name`, `email`, `organization`).
- Sin `novalidate` engañoso: validación propia + `noValidate` para controlar mensajes.
- Tiempo de respuesta percibido < 300 ms (optimistic UI opcional).

### 11.6 Antispam y abuso

- Honeypot + Turnstile (invisible) + rate limit por IP y por email.
- Rechazar contenido con enlaces múltiples o patrones de spam.
- Registrar intentos fallidos (sin PII innecesaria).
- No revelar en el cliente si el honeypot se disparó.

### 11.7 Privacidad

- Checkbox de consentimiento explícito con enlace a la política (diálogo accesible en
  el footer y junto al formulario; ruta propia `/privacidad` prevista para Fase 5).
- Aviso de finalidad: "Usaremos tus datos solo para responder tu solicitud".
- Retención: 12 meses, luego eliminación.
- Derechos: acceso, rectificación, cancelación y oposición (Ley 21.719).
- Datos en tránsito por HTTPS; sin almacenamiento en localStorage del mensaje.

### 11.8 Criterios de aceptación

- Envío exitoso llega a Viktor en < 30 s (sin auto-respuesta al remitente).
- 0 envíos duplicados por doble clic.
- Funciona con JS de terceros bloqueado salvo el captcha (o fallback).
- Formulario usable con teclado y lector de pantalla.
- Pruebas e2e: camino feliz, campo inválido, error 500, rate limit.

---

## 12. Internacionalización (es-CL / en)

- **Idioma por defecto:** `es-CL` (`<html lang="es-CL">`).
- **Inglés obligatorio** (segundo idioma completo), para clientes corporativos e
  internacionales. Ambas versiones se publican y se mantienen.
- Textos en `src/content/i18n/es.ts` y `en.ts` (diccionarios tipados); nada hardcodeado en JSX.
- Fechas: `Intl.DateTimeFormat("es-CL")`; moneda CLP con `Intl.NumberFormat`.
- No traducir nombres de normas (NFPA, ASHRAE).
- Persistir idioma en `localStorage` y respetar `Accept-Language` en el primer render
  (sin flash: resolver en el servidor o con script inline mínimo).
- Rutas por idioma (`/` y `/en/`) con `hreflang` recíproco y `x-default`.
- El selector de idioma debe ser accesible (`aria-label`, estado actual anunciado).

---

## 13. SEO local y datos estructurados

### 13.1 Metadatos

```html
<title>Ingeniería mecánica en Santiago | HVAC, gas e incendios — VGM</title>
<meta name="description" content="Diseño, cálculo y supervisión de climatización HVAC,
redes de gas y sistemas contra incendios en Santiago de Chile. +7 años de experiencia." />
<link rel="canonical" href="https://vgm-engineering.com/" />
<meta property="og:locale" content="es_CL" />
```

### 13.2 JSON-LD (ProfessionalService)

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "VGM Engineering & Consulting",
  "description": "Ingeniería mecánica: climatización HVAC, redes de gas, piping y protección contra incendios.",
  "founder": {
    "@type": "Person",
    "name": "Viktor Miquilena",
    "jobTitle": "Ingeniero Mecánico",
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Universidad Nacional Experimental Francisco de Miranda"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Universidad Andrés Bello"
      }
    ],
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": "Diplomado en Proyectos de Climatización en Edificación Sustentable",
      "credentialCategory": "diploma",
      "recognizedBy": {
        "@type": "EducationalOrganization",
        "name": "Universidad Andrés Bello"
      }
    }
  },
  "areaServed": { "@type": "City", "name": "Santiago", "addressCountry": "CL" },
  "address": { "@type": "PostalAddress", "addressLocality": "Santiago", "addressCountry": "CL" },
  "url": "https://vgm-engineering.com/",
  "email": "viktorgmc@gmail.com",
  "sameAs": ["https://www.linkedin.com/in/viktorgmc210197/"],
  "knowsAbout": ["HVAC", "Climatización", "Protección contra incendios", "Redes de gas", "Piping"]
}
```

### 13.3 SEO local

- Consistencia **NAP** (nombre, dirección, **correo**) en web, Google Business Profile
  y directorios. No publicar teléfono: el canal oficial es el correo.
- Página/landing por servicio si se quiere escalar: `/climatizacion-santiago`,
  `/redes-de-gas-santiago`, `/proteccion-contra-incendios` (y sus equivalentes `/en/…`).
- Contenido local real: experiencia en Santiago y referencias normativas,
  **sin nombres de clientes ni proyectos confidenciales**.
- `sitemap.xml` y `robots.txt` actualizados; `og-image` 1200×630.
- Evitar keyword stuffing; el texto debe leerse natural.

### 13.4 Rendimiento SEO

- HTML renderizado con contenido principal (SSG/SSR o prerender) para indexación fiable.
  Con Vite + React se puede usar prerender en build (`vite-plugin-prerender`) o migrar a
  **Astro** si el SEO pasa a ser crítico (evaluar en §24).

---

## 14. Accesibilidad (WCAG 2.2 AA)

Checklist mínima:

- [ ] Contraste ≥ 4.5:1 (texto) y ≥ 3:1 (UI/iconos).
- [ ] Foco visible en todos los interactivos; orden de tabulación lógico.
- [ ] Skip link al contenido.
- [ ] Landmarks: `header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`.
- [ ] Un solo `h1`; jerarquía de encabezados sin saltos.
- [ ] Formularios con `label` asociado y errores anunciados.
- [ ] Imágenes con `alt` significativo; decorativas con `alt=""`.
- [ ] Videos/animaciones: pausa y `prefers-reduced-motion`.
- [ ] Targets táctiles ≥ 44×44 px (WCAG 2.2).
- [ ] Sin contenido que parpadee > 3 veces/s.
- [ ] Enlaces con texto descriptivo (no "clic aquí").
- [ ] Zoom 200 % sin pérdida de contenido.
- [ ] Idioma declarado y cambios de idioma marcados (`lang`).

Pruebas: axe DevTools, Lighthouse, navegación solo teclado, VoiceOver/NVDA.

---

## 15. Rendimiento

### 15.1 Presupuesto

| Recurso | Límite |
|---|---|
| JS inicial (gzip) | 150 KB |
| CSS (gzip) | 30 KB |
| Fuentes | 2 familias, ≤ 4 archivos, subset latin |
| Imágenes above-the-fold | ≤ 250 KB total |
| Animación hero | ≤ 20 KB JS (lazy) |

### 15.2 Técnicas

- Code splitting por sección bajo el fold (`React.lazy` + `Suspense`).
- `loading="lazy"` + `decoding="async"` en imágenes; `fetchpriority="high"` solo en hero.
- AVIF/WebP con `srcset` y tamaños correctos.
- Preload de la fuente del H1; `preconnect` a dominios críticos.
- Evitar CSS-in-JS en runtime; CSS Modules se compilan a CSS estático.
- `content-visibility: auto` en secciones largas (con cuidado en a11y).
- Medir con Lighthouse CI en cada PR; fallar el build si baja el presupuesto.

---

## 16. Seguridad y privacidad

- **HTTPS** obligatorio; HSTS.
- Cabeceras:
  ```
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' https://challenges.cloudflare.com; connect-src 'self' https://api.resend.com; frame-src https://challenges.cloudflare.com
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  ```
- Secretos solo en variables de entorno del servidor (`RESEND_API_KEY`, `CONTACT_TO`,
  `TURNSTILE_SECRET`). Nunca en `VITE_*` (público).
- Validación y saneamiento en servidor; no confiar en el cliente.
- Rate limiting y captcha; logs sin PII.
- `npm audit` + Dependabot en CI.
- Política de privacidad y aviso de cookies (si se usa analítica con cookies).
- Revisión de seguridad con el skill `security-audit` antes de publicar.

---

## 17. Contenido, copy y prueba social

### 17.1 Tono

- Profesional, directo, en **español de Chile** (sin voseo, sin "tú" excesivo).
- Frases cortas; verbos de acción; cero relleno.
- Hablar de resultados y riesgos, no de "pasión por la ingeniería".

### 17.2 Estructura de un servicio (tarjeta)

```
Título: Climatización HVAC
Problema: Espacios con confort irregular y consumo alto.
Solución: Cálculo de cargas, selección de equipos, diseño de ductos y control.
Entregables: Memoria de cálculo, planos, especificaciones, supervisión.
Norma: ASHRAE 55 / 62.1 / 90.1
CTA: Cotizar climatización
```

### 17.3 Prueba social (sin datos confidenciales)

- **Testimonios:** solo con autorización expresa y sin revelar el proyecto. Si no hay,
  no inventar; usar en su lugar la metodología y los entregables como prueba de rigor.
- **Prohibido:** nombres de clientes, logos sin permiso, planos, direcciones, métricas
  de proyectos realizados bajo otra empresa.
- **Alternativa permitida:** tipos de proyecto, alcance, normas aplicadas y rangos
  agregados no identificables.
- Formación (siempre visible, es diferencial local):
  **Ing. Mecánico — UNEFM (2013–2018, nota 15,29)** y
  **Diplomado en Proyectos de Climatización en Edificación Sustentable — UNAB (2022–2023)**.
- No añadir certificaciones que no estén respaldadas (§2.1.1).

### 17.4 Microcopy

- Botón: "Solicitar cotización" (no "Enviar").
- Confirmación: "Recibimos tu solicitud. Te responderemos en menos de 24 h hábiles."
- Error: "No pudimos enviar el formulario. Intenta de nuevo o escríbenos a
  viktorgmc@gmail.com."
- FAQ: respuestas de 2–4 líneas, con enlace a contacto al final.

### 17.5 Assets disponibles

La foto profesional ya existe en el proyecto y se reutiliza (no requiere sesión nueva):

| Archivo | Uso |
|---|---|
| `img/vgm.webp` (400×400, 11 KB) | Avatar en "Sobre mí" y navbar (principal) |
| `img/vgm-400.jpg` (400×400, 16 KB) | Fallback de `vgm.webp` |
| `img/vgm.jpg` (2560×2560) | Recorte de alta resolución para OG/print (optimizar antes de publicar) |

Reglas: `alt` descriptivo ("Viktor Miquilena, ingeniero mecánico"), `width`/`height`
explícitos, `loading="lazy"` salvo si aparece above-the-fold, y `srcset` con 1×/2×.

---

## 18. Conversión y CTAs

- **CTA primario:** cotización. **Secundario:** correo directo.
- Repetir CTA cada 2 secciones como máximo; nunca dos primarios en el mismo viewport.
- Barra fija móvil: Cotizar + Correo (siempre accesible, no tapa contenido).
- Formulario corto (6 campos visibles); el resto se pregunta después.
- Prellenar `servicio` al hacer clic en "Cotizar este servicio".
- El enlace de correo usa `mailto:` con asunto prellenado por servicio.
- Medir cada CTA con evento propio.
- Prueba A/B futura: titular del hero y texto del botón.

---

## 19. Buenas prácticas de código

### 19.1 TypeScript y React

- `strict: true`; prohibido `any` implícito.
- Componentes funcionales; props tipadas; sin `React.FC`.
- Estado local primero; elevar solo cuando sea necesario.
- Derivar estado en render; evitar `useEffect` para sincronizar estado.
- `useMemo`/`useCallback` solo con costo medible (listas grandes, referencias estables).
- Keys estables en listas; nunca índices si el orden cambia.
- Evitar componentes definidos dentro de otros componentes.
- `Suspense` + `ErrorBoundary` por sección pesada.

### 19.2 Estilos

- CSS Modules por componente; tokens en variables CSS.
- `clsx()` para composición condicional (sin `tailwind-merge`).
- Sin valores mágicos repetidos: color, spacing, radio y sombra desde tokens.
- Variables CSS para lo que deba cambiar por tema.
- Sin `!important` salvo utilidades de accesibilidad puntuales.

### 19.3 Convenciones

- Nombres de archivos: `PascalCase.tsx` (componentes), `camelCase.ts` (utilidades).
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `perf:`).
- Ramas: `feat/…`, `fix/…`; PR con checklist y captura.
- ESLint + Prettier + `tsc --noEmit` en CI.
- Revisar con los skills instalados (§23).

### 19.4 Anti-patrones prohibidos

- Animaciones con `setInterval` para UI.
- `dangerouslySetInnerHTML` con datos de usuario.
- Fetch en `useEffect` sin cancelación (`AbortController`).
- Imágenes sin dimensiones (CLS).
- Texto dentro de imágenes.
- Múltiples `h1` o secciones sin encabezado.

---

## 20. Testing y QA

### 20.1 Unitarias (Vitest)

- `lib/validation.ts` (casos válidos/ inválidos).
- `lib/seo.ts` (JSON-LD bien formado).
- Utilidades de formato.

### 20.2 E2E (Playwright)

- Navegación completa por anclas y menú móvil.
- Acordeón FAQ (teclado + clic).
- Envío de formulario: éxito, validación, error de red.
- Cambio de idioma.
- `prefers-reduced-motion` (sin animaciones).

### 20.3 QA manual

- [ ] Chrome, Firefox, Safari, Edge (últimas 2 versiones).
- [ ] iOS Safari y Android Chrome.
- [ ] 320 px, 768 px, 1024 px, 1440 px, 1920 px.
- [ ] Zoom 200 %, solo teclado, lector de pantalla.
- [ ] Red lenta (Fast 3G) y CPU 4×.
- [ ] Formulario con JS deshabilitado (fallback de contacto visible).
- [ ] Enlaces externos con `rel="noopener noreferrer"`.
- [ ] Revisión ortográfica es-CL.

---

## 21. Plan de migración y roadmap

### Fase 0 — Descubrimiento (2–3 días)

- Confirmar datos (§24), alcance de servicios y credenciales.
- Auditar la landing actual (contenido, SEO, rendimiento).
- Dominio `.com` decidido (`vgm-engineering.com`); compra y conexión pendientes.
  Despliegue provisional en el dominio estable `*.vercel.app`.

### Fase 1 — Fundaciones (1 semana) — **completada**

- Scaffold Vite + React + TS + CSS Modules + ESLint → `app/`.
- Tokens, tipografía, reset y componentes base (`Button`, `Container`, `Section`, `Logo`).
- Header con scroll spy y drawer accesible, Footer, barra CTA móvil, selector es/en.
- Hero con diagrama SVG de flujo (sin canvas todavía) y `prefers-reduced-motion`.
- CI mínimo pendiente: lint, typecheck y build ya corren en local.

### Fase 2 — Contenido y secciones (1–2 semanas) — **completada**

- Copy bilingüe en `content/` (`services`, `experience`, `method`, `faq`, `credentials`)
  con helper `pick(lang, …)` y paridad es/en validada por tipos.
- Secciones reales: Servicios (4 especialidades + normas + CTA con preselección),
  Experiencia por tipo de proyecto (sin datos confidenciales), Metodología en 5 etapas
  con entregables, Sobre mí (foto, UNEFM/UNAB, idiomas, LinkedIn), FAQ en acordeón
  accesible y Contacto.
- Formulario validado con `react-hook-form` + `zod` (nombre, correo, empresa, servicio,
  mensaje, consentimiento y honeypot). Envío provisional por `mailto:` en esta fase;
  la Fase 4 ya lo reemplazó por `POST /api/contact`.
- **Sin** casos de estudio, métricas, honorarios, comuna base ni listado de comunas.
- QA automatizado con Playwright: idioma, preselección de servicio, validaciones,
  envío, acordeón y drawer móvil sin errores de consola.

### Fase 3 — Movimiento y marca (1 semana) — **completada**

- Entrada escalonada del hero y flotación sutil del diagrama, solo `transform`/`opacity`.
- Revelados por sección con `IntersectionObserver` y fallback visible sin JS.
- Microinteracciones: subrayado animado del menú, elevación de tarjetas y estados de foco.
- Todo respeta `prefers-reduced-motion`; logo y assets ya rediseñados en Fase 1.

### Fase 4 — Formulario y backend (3–4 días) — **completada**

- `POST /api/contact` como función serverless de Vercel (`app/api/contact.ts`).
- Esquema zod compartido cliente/servidor, honeypot y rate limit por IP.
- Cloudflare Turnstile (widget + verificación server-side) y Resend para el correo.
- Estados de envío (enviando, éxito, captcha, límite, entrega, red, validación) con
  salida directa por correo y sin `mailto:` como flujo principal.
- Política de privacidad bilingüe en diálogo accesible (Ley 21.719) y consentimiento.
- Cabeceras de seguridad y CSP en `vercel.json`.

### Fase 5 — SEO, rendimiento y QA (1 semana)

- Metadatos, JSON-LD, sitemap, OG.
- Presupuesto de rendimiento y accesibilidad.
- Auditoría de seguridad y QA cross-browser.

### Fase 6 — Lanzamiento y medición (2–3 días)

- Deploy, dominio, analítica, Search Console.
- Monitoreo y ajustes post-lanzamiento.

**Total estimado:** 4–6 semanas con contenido disponible.

---

## 22. Definition of Done

Una sección está terminada cuando:

- [ ] Contenido real (no lorem ipsum) y revisado en es-CL.
- [ ] Responsive 320–1920 px sin desbordes.
- [ ] Accesible por teclado y con lector de pantalla.
- [ ] Respeta `prefers-reduced-motion`.
- [ ] Sin errores de consola ni warnings de React.
- [ ] Lighthouse ≥ 90 performance y ≥ 95 accesibilidad en móvil.
- [ ] Imágenes optimizadas y con dimensiones.
- [ ] Textos en i18n; sin strings hardcodeados.
- [ ] CTA medido con evento de analítica.
- [ ] Probada en Chrome, Firefox y Safari.

El proyecto está listo para publicar cuando además:

- [ ] Formulario envía y responde en producción.
- [ ] Política de privacidad publicada.
- [ ] JSON-LD válido (Rich Results Test).
- [ ] `robots.txt` y `sitemap.xml` correctos.
- [ ] Cabeceras de seguridad activas.
- [ ] Backup/rollback definido.

---

## 23. Skills instalados y cuándo usarlos

Los skills están en `.agents/skills/` y se activan por contexto:

| Skill | Cuándo usarlo |
|---|---|
| `vercel-react-best-practices` | Al escribir/revisar componentes, data fetching, bundle y rendimiento React |
| `vercel-react-native-skills` | Solo si se agrega una app móvil (no aplica a la landing) |
| `react-native-best-practices` | Solo si se agrega una app móvil (no aplica a la landing) |
| `premium-frontend-ui` | Diseño de motion, tipografía, composición y "sensación premium" |
| `security-audit` | Antes de publicar: revisión de seguridad del formulario, cabeceras y dependencias |

Flujo recomendado:

1. Diseñar sección → `premium-frontend-ui`.
2. Implementar → `vercel-react-best-practices`.
3. Antes de release → `security-audit` (revisión de diff) + QA de §20.

---

## 24. Decisiones abiertas y datos que faltan

| # | Dato / decisión | Impacto | Responsable |
|---|---|---|---|
| 1 | Backend: Vercel + Resend vs Formspree | Costo/operación | Técnico |
| 2 | ¿Astro en lugar de Vite+React para SEO? | Arquitectura | Técnico |
| 3 | Analítica con o sin cookies | Legal/UX | Viktor + Técnico |

> **Descartado por confidencialidad:** casos de estudio con clientes, métricas de
> proyectos y rangos de honorarios. No se publican.

> **Resueltos:** dominio `.com` (`vgm-engineering.com`, compra pendiente), correo `viktorgmc@gmail.com`,
> canal único por correo (sin WhatsApp), foto profesional en `img/`, inglés obligatorio,
> estilos sin Tailwind, **formación académica** (UNEFM 2013–2018 y diplomado UNAB
> 2022–2023) y **sin comuna base ni listado de comunas** (decisión del cliente: no se
> define ni se publica cobertura geográfica por comuna).

> Mientras no existan los datos pendientes, usar marcadores explícitos (`EDITAR`) y
> **no publicar** direcciones, casos ni certificaciones que no estén respaldados.

---

## 25. Anexos

### A. Variables de entorno

```bash
# .env.example
RESEND_API_KEY=
CONTACT_TO_EMAIL=viktorgmc@gmail.com
CONTACT_FROM_EMAIL="VGM Web <web@vgm-engineering.com>"
TURNSTILE_SECRET_KEY=
VITE_TURNSTILE_SITE_KEY=
```

> En local, sin claves, el API simula el envío y omite Turnstile. En producción las
> claves son obligatorias y el handler falla cerrado si faltan.

### B. Contrato del endpoint

```
POST /api/contact
Content-Type: application/json

200 { "ok": true }
400 { "ok": false, "code": "invalid", "fields": { "email": "..." } }
403 { "ok": false, "code": "captcha" }
405 { "ok": false, "code": "method" }
429 { "ok": false, "code": "rate" }
502 { "ok": false, "code": "delivery" }
500 { "ok": false, "code": "server" }
```

El cliente envía además `locale` (`es` | `en`) y `turnstileToken`. El honeypot `website`
debe llegar vacío; si trae contenido se responde `200` sin enviar correo.

### C. Estructura de experiencia (anonimizada)

```ts
export type ExperienceItem = {
  id: string;
  title: string;                 // tipo de proyecto, sin cliente
  service: "hvac" | "pci" | "gas" | "piping";
  scope: string[];               // entregables
  standards: string[];
  scale?: string;                // rango agregado no identificable (opcional)
  confidential: true;            // nunca se publica el cliente
};
```

### D. Checklist de lanzamiento

- [ ] Dominio y DNS
- [ ] HTTPS y redirecciones
- [ ] Formulario probado en producción
- [ ] Emails de prueba (entrada y auto-respuesta)
- [ ] Analítica y Search Console
- [ ] Sitemap enviado
- [ ] OG image validada
- [ ] Privacidad y cookies
- [ ] Backup y rollback
- [ ] Monitoreo de errores

### E. Referencias de diseño

- Inspiración de ritmo: `puntoservices.net` (revelados, tabs, carrusel, acordeón).
- Referencias técnicas: ASHRAE, NFPA, OGUC, SEC.
- Accesibilidad: WCAG 2.2, WAI-ARIA Authoring Practices.
- Rendimiento: web.dev Core Web Vitals.

---

*Última actualización: 2026-12-13 · Mantener este documento sincronizado con las
decisiones del proyecto. Cualquier cambio de alcance debe reflejarse aquí antes de
implementarse.*
