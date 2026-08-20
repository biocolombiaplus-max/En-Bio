# En-Bio — App móvil (Expo)

App nativa de clientes de En-Bio: catálogo de restaurantes, carta
interactiva, carrito con tarifa de domicilio calculada por distancia,
confirmación del pedido por WhatsApp con número de orden, seguimiento del
pedido, y postulación de domiciliarios/restaurantes.

Comparte lógica de negocio con la web (`en-bio-web`) a través de dos
paquetes del monorepo:

- `@enbio/pricing` — zonas, distancias, tarifas, comisiones y reparto de
  ganancias. Ver `docs/tarifas-comisiones.md` en la raíz del repo.
- `@enbio/shared` — tipos, datos semilla de restaurantes/cartas y el
  armado del mensaje de WhatsApp.

## Cómo correr la app

```bash
# desde la raíz del repo (instala todos los workspaces, incluido mobile/)
npm install

cd mobile
npx expo start
```

Escanea el QR con la app **Expo Go** (Android/iOS) para probarla en tu
celular sin instalar nada nativo, o presiona `a`/`i` en la terminal para
abrir un emulador si tienes Android Studio / Xcode configurados.

## Estado del proyecto

- Sin backend propio todavía: los pedidos y el carrito se guardan en
  `AsyncStorage` del teléfono (`lib/orderStore.ts`, `lib/cart.tsx`) — la
  misma lógica de negocio que usa la web (mismo motor `@enbio/pricing`),
  simplemente sin un servidor central todavía. Cuando haya una API real,
  solo esas dos funciones (`createOrder`, `getOrder`) necesitan apuntar al
  backend — las pantallas no cambian.
- Sin autenticación ni paneles de restaurante/domiciliario/logística
  nativos todavía — por ahora esos roles siguen usando los paneles web
  (`/panel/*`, `/admin`) desde el navegador del teléfono.
- Este entorno de desarrollo no tuvo acceso de red a los servidores de
  Expo (`api.expo.dev`) al construir la app, así que `npx expo install`
  no pudo auto-verificar las versiones exactas de cada dependencia contra
  el SDK 57. Se instalaron con `npm install` normal y el bundle exportó
  sin errores (`npx expo export --platform android`), pero antes de un
  build real corre esto una vez tengas red:

  ```bash
  npx expo install --check
  npx expo-doctor
  ```

## Estructura

```
app/
  _layout.tsx              Stack raíz (envuelve todo en CartProvider)
  (tabs)/
    _layout.tsx             Tabs: Restaurantes · Domiciliarios · Aliados · Carrito
    index.tsx                Catálogo con búsqueda y filtro por zona
    domiciliarios.tsx         Postulación de domiciliarios (WhatsApp)
    aliados.tsx                Postulación de restaurantes (WhatsApp)
    carrito.tsx                 Carrito, checkout, tarifa real, confirmación
  restaurante/[slug].tsx     Detalle del restaurante + carta interactiva
  pedido/[id].tsx           Seguimiento del pedido
lib/
  theme.ts                  Colores/espaciado — mismos tokens que la web
  cart.tsx                   Contexto del carrito (AsyncStorage)
  orderStore.ts               "Backend" local de pedidos (AsyncStorage)
components/
  ui.tsx                     Card, Badge, Button, ScreenTitle
  RestaurantCard.tsx
```
