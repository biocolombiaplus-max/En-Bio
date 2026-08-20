# En-Bio — Domicilios de Cúcuta, Colombia

"Mucho más que domicilios, soluciones que te mueven."

Monorepo (npm workspaces) con la web, la app móvil y la lógica de negocio
compartida entre las dos:

```
en-bio-web/        Web app (Next.js) — ver "Getting Started" abajo
mobile/             App móvil (Expo/React Native) — ver mobile/README.md
packages/pricing/  Motor de tarifas, comisiones y ganancia (@enbio/pricing)
packages/shared/   Tipos, datos semilla y armado del mensaje de WhatsApp (@enbio/shared)
docs/                Estrategia de mercado y documentación de tarifas
```

`packages/pricing` y `packages/shared` son la fuente única de verdad para
todo lo que tiene que ver con dinero y con los datos de restaurantes/cartas
— tanto la web como la app móvil los consumen directamente, así que ajustar
una tarifa, una comisión o el menú de un restaurante es un cambio en un
solo lugar, no en cada plataforma por separado.

Documentos de referencia:

- [`docs/estrategia-mercado-cucuta.md`](./docs/estrategia-mercado-cucuta.md)
  — análisis de mercado, estrategia de captación de domiciliarios, modelo
  de monetización y ruta hacia Play Store / App Store.
- [`docs/tarifas-comisiones.md`](./docs/tarifas-comisiones.md) — cómo se
  calcula la tarifa de domicilio por distancia, la comisión al restaurante,
  el reparto con el domiciliario y la ganancia de la empresa, con ejemplos
  resueltos y la matriz de distancias entre zonas.

## Getting Started (web)

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Catálogo de restaurantes con carta interactiva, carrito y checkout que
confirma el pedido directo por WhatsApp con número de orden, seguimiento de
pedido en tiempo real, y paneles para restaurante, domiciliario, logística,
súper administrador y CRM de marketing.

## Getting Started (móvil)

```bash
npm install       # instala todos los workspaces, incluido mobile/
cd mobile
npx expo start
```

Ver [`mobile/README.md`](./mobile/README.md) para el detalle de qué
pantallas están construidas y qué le falta antes de un build real para
las tiendas.

## Estructura relevante (web)

- `src/app/` — páginas: landing, `/restaurantes`, `/carrito`, `/pedido/[id]`,
  `/domiciliarios`, `/aliados`, `/admin/*`, `/panel/*`.
- `src/app/api/` — API routes de pedidos, domiciliarios y CRM.
- `src/lib/data.ts`, `src/lib/types.ts` — reexportan `@enbio/shared` (así
  no hubo que tocar los imports existentes al centralizar los datos).
- `src/lib/orderStore.ts` — usa `@enbio/pricing` para calcular tarifa,
  comisión y ganancia de cada pedido; persiste en archivos JSON dentro de
  una carpeta temporal del sistema (`os.tmpdir()`, para que funcione tanto
  en desarrollo como en hosting serverless de solo lectura como Vercel) —
  pensado para desarrollo y demo, no como base de datos real: los pedidos
  no persisten de forma confiable entre despliegues ni entre instancias del
  servidor. Ver la sección 8 de `docs/estrategia-mercado-cucuta.md` para la
  ruta a base de datos real.
- `src/components/` — UI compartida (header, carrito, tarjetas de
  restaurante, formularios de postulación por WhatsApp).

## Estado del proyecto

Este es un MVP funcional de punta a punta, no una versión de producción.
Antes de operar con usuarios reales hace falta: base de datos real,
autenticación por rol, notificaciones push/SMS y pasarela de pago (ver
`docs/estrategia-mercado-cucuta.md`, sección 8). La app móvil, además,
todavía no tiene un backend propio — ver `mobile/README.md`.

## Deploy

La web es un Next.js estándar — se puede desplegar directamente en
[Vercel](https://vercel.com/new) u otro hosting compatible con Node.js.
