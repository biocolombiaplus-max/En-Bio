# En-Bio — Web app de domicilios (Cúcuta, Colombia)

"Mucho más que domicilios, soluciones que te mueven."

MVP web de la plataforma de delivery En-Bio: catálogo de restaurantes con
carta interactiva, carrito y checkout que confirma el pedido directo por
WhatsApp con número de orden, seguimiento de pedido en tiempo real, y
paneles para restaurante, domiciliario, logística, súper administrador y
CRM de marketing.

Ver también [`docs/estrategia-mercado-cucuta.md`](./docs/estrategia-mercado-cucuta.md)
para el análisis de mercado y la estrategia de captación de domiciliarios,
modelo de monetización y ruta hacia Play Store / App Store.

## Getting Started

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura relevante

- `src/app/` — páginas: landing, `/restaurantes`, `/carrito`, `/pedido/[id]`,
  `/domiciliarios`, `/aliados`, `/admin/*`, `/panel/*`.
- `src/app/api/` — API routes de pedidos, domiciliarios y CRM.
- `src/lib/data.ts` — datos semilla (restaurantes, cartas, zonas de Cúcuta).
- `src/lib/*Store.ts` — persistencia de pedidos/domiciliarios/CRM en archivos
  JSON locales (`.data/`, ignorado por git) — pensada para desarrollo y
  demo; ver la sección 8 del documento de estrategia para la ruta a base de
  datos real.
- `src/components/` — UI compartida (header, carrito, tarjetas de
  restaurante, formularios de postulación por WhatsApp).

## Estado del proyecto

Este es un MVP funcional de punta a punta, no una versión de producción.
Antes de operar con usuarios reales hace falta: base de datos real,
autenticación por rol, notificaciones push/SMS y pasarela de pago (ver
`docs/estrategia-mercado-cucuta.md`, sección 8).

## Deploy

Next.js estándar — se puede desplegar directamente en
[Vercel](https://vercel.com/new) u otro hosting compatible con Node.js.
