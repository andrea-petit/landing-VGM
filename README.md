# Landing VGM — Engineering & Consulting

Sitio de servicios de **Viktor Miquilena**, ingeniero mecánico especializado en HVAC,
protección contra incendios, redes de gas y piping. Mercado: **Santiago de Chile**.

La landing es una aplicación **React + Vite + TypeScript** con **CSS Modules** (sin
Tailwind), bilingüe (es-CL / en) y con formulario de contacto funcional por correo.

```
.
├── app/            # aplicación completa (código, assets, API serverless)
├── PLAYBOOK.md     # estándar de diseño, arquitectura y calidad
└── README.md       # este archivo
```

La base estática anterior ya fue retirada; su histórico permanece en Git si se
necesita recuperar algún archivo.

## Desarrollo

```bash
cd app
npm install
npm run dev        # http://localhost:5173 (+ /api/contact)
```

Comandos, variables de entorno, estructura interna y despliegue están documentados en
[`app/README.md`](./app/README.md). El estándar de diseño y las decisiones técnicas
viven en [`PLAYBOOK.md`](./PLAYBOOK.md).

## Despliegue

Vercel con **`app/` como Root Directory**: detecta Vite, publica `dist/` y expone
`api/contact.ts` como función serverless. Mientras no se conecte el dominio final, el
sitio usa el dominio estable `*.vercel.app`.

## Autoría

© 2026 VGM Engineering Consulting — Viktor Miquilena.
