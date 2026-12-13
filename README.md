# Landing VGM — Engineering & Consulting

> **Estado:** el sitio estático de la raíz es la versión **legacy**. La nueva landing
> React (Vite + TypeScript + CSS Modules, sin Tailwind, sin WhatsApp) está en
> [`app/`](./app) y sigue el plan de [`PLAYBOOK.md`](./PLAYBOOK.md).
> Para ejecutarla: `cd app && npm install && npm run dev`.

Landing estática (HTML + Tailwind + JS vanilla). Sin build step: se abre `index.html`
y funciona. Ideal para GitHub Pages, Netlify, Vercel o cualquier hosting estático.

```
landing VGM/
├── index.html        # estructura y contenido
├── styles.css        # estilos propios (animaciones, foco, acordeón, dark mode)
├── main.js           # i18n, drawer, timeline, FAQ, scroll-spy, formulario
├── favicon.svg
├── og-image.jpg      # imagen para previsualización al compartir
├── robots.txt
├── sitemap.xml
└── img/
    ├── vgm.webp      # avatar 400×400 (11 KB) ← usado por la web
    ├── vgm-400.jpg   # avatar 400×400 (16 KB) ← fallback
    └── vgm.jpg       # original 2560×2560 (690 KB) — sin usar, se conserva
```

---

## 1. Editar tus datos de contacto

Todo está centralizado al inicio de `main.js`:

```js
const CONFIG = {
  email: 'viktorgmc@gmail.com',
  whatsapp: '573000000000',   // EDITAR: formato internacional, sin + ni espacios
  linkedin: 'https://www.linkedin.com/in/viktorgmc210197/',
  formEndpoint: '',           // opcional: Formspree / Netlify / API propia
};
```

> El número de WhatsApp aparece además hardcodeado en `index.html` (3 sitios:
> bloque de contacto, CTA móvil y botón flotante) para que funcione aunque el JS
> no cargue. Si lo cambias, actualiza también `main.js` → `CONFIG.whatsapp`.

**Formulario:** si `formEndpoint` está vacío, el formulario **abre el cliente de
correo con el mensaje ya redactado** (funciona sin backend desde el primer día).
Si lo configuras (p. ej. `https://formspree.io/f/TU_ID`), el envío es por AJAX y
muestra el estado en línea.

---

## 2. Contenido de ejemplo (cambiar por contenido real)

Marcado en el HTML con comentarios `CONTENIDO DE EJEMPLO`:

| Bloque | Dónde | Qué reemplazar |
|---|---|---|
| Proyectos | `index.html` → `#proyectos` | 3 tarjetas con métricas reales (superficie, plazo, cumplimiento) |
| Testimonios | `index.html` → `#testimonios` | 3 citas con nombre, cargo y empresa reales |
| Credenciales | `index.html` → `#nosotros` | Titulación, certificaciones y normas que aplicas realmente |
| Sectores | `index.html` → `#servicios` | Sectores que atiendes |
| Dominio | `index.html` (`<head>`), `robots.txt`, `sitemap.xml` | `https://vgm-engineering.com` |

---

## 3. Idiomas (ES / EN)

- Diccionario completo en `main.js` → `translations`.
- El idioma se **detecta** por el navegador, se **guarda** en `localStorage`
  (`vgm-lang`) y se actualiza `document.documentElement.lang`.
- Para añadir un idioma: duplica el bloque `en`, añade el botón y su opción.
- Textos que se traducen por atributo: `data-i18n` (texto),
  `data-i18n-aria-label`, `data-i18n-placeholder`.
- En las etiquetas `<meta>` se actualiza el atributo `content`.

---

## 4. Despliegue

Es un sitio estático puro. Sube la carpeta tal cual.

- **Netlify / Vercel**:arrastra la carpeta, no hay comando de build.
- **GitHub Pages**: sube el contenido de la carpeta a la rama `gh-pages`.
- **Antes de publicar**: actualiza el dominio en `<head>` (`canonical`, `og:url`),
  `robots.txt` y `sitemap.xml`.

---

## 5. Mejoras técnicas incluidas

| Área | Detalle |
|---|---|
| Performance | Tailwind CDN **pineado** (3.4.16), Lucide pineado, `defer`, `preconnect`, avatar WebP de 11 KB, `width/height` (sin CLS), `loading="lazy"` |
| Accesibilidad | Skip link, `aria-expanded`/`aria-controls`, focus trap en el drawer, `Escape`, scroll lock, `role="dialog"` + `aria-modal`, labels `for`, errores con `aria-invalid`, `role="status"`, `prefers-reduced-motion` |
| Contraste | Todos los textos cumplen WCAG AA (mín. 4.5:1) |
| UX | Scroll-spy en el nav, barra de progreso de lectura, CTA fijo en móvil, volver arriba, reveal on scroll, acordeón FAQ animado, timeline suavizado |
| i18n | Persistente, detección automática, `<html lang>` correcto, selects y footer traducidos |
| SEO | Meta description, Open Graph, Twitter Card, JSON-LD pendiente, canonical, robots.txt, sitemap.xml |

### Nota: Tailwind en el sitio actual

El sitio estático actual usa **Tailwind por CDN** solo como línea base. La migración a
React definida en [`PLAYBOOK.md`](./PLAYBOOK.md) **no usará Tailwind**: se reemplaza por
**CSS Modules + custom properties** (§6.6 del playbook). No es necesario optimizar el CDN
de Tailwind en la versión estática si se va a migrar.

---

## 6. Playbook técnico

El estándar de diseño, arquitectura React, animación, formulario, SEO y calidad vive en
[`PLAYBOOK.md`](./PLAYBOOK.md). Consúltalo antes de implementar cualquier sección nueva.

---

## 7. Licencia / autoría

© 2026 VGM Engineering Consulting — Viktor Miquilena.
