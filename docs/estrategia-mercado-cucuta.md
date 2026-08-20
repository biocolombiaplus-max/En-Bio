# En-Bio — Análisis de mercado y estrategia de lanzamiento en Cúcuta

_Documento de trabajo. Las cifras de mercado son estimaciones basadas en el
comportamiento típico de ciudades intermedias colombianas con las
características de Cúcuta (ciudad fronteriza, economía informal relevante,
alta penetración de moto y WhatsApp). Antes de fijar comisiones o metas
definitivas, valídalas con una encuesta corta a 15-20 restaurantes y 15-20
mensajeros/domiciliarios locales — el documento señala explícitamente dónde
hace falta esa validación._

## 1. Contexto de Cúcuta como mercado

- Capital de Norte de Santander, área metropolitana de más de 700.000
  habitantes, frontera directa con Táchira (Venezuela).
- Cultura de moto muy fuerte (motos = principal medio de transporte y de
  trabajo informal), lo que significa **oferta potencial de domiciliarios
  alta**, pero dispersa y no organizada bajo una sola marca.
- Ingreso promedio menor que Bogotá/Medellín/Cali → el mercado es más
  sensible al costo del domicilio y a las comisiones que se le cobran a
  los restaurantes que en ciudades grandes.
- Alta penetración de WhatsApp como canal de confianza para hacer pedidos
  (más que apps nuevas que hay que instalar), lo cual favorece directamente
  el modelo de confirmación por WhatsApp que ya implementamos en la web app.
- Comercio binacional activo: parte de la demanda de "domicilios" no es solo
  comida, también diligencias, trámites y encomiendas — el enfoque
  multi-servicio de En-Bio (comida + paquetes + trámites EPS + medicamentos)
  encaja mejor con esta realidad que un player que solo hace comida.

## 2. Cómo funciona hoy el domicilio en Cúcuta (mapa competitivo)

| Modelo actual | Cómo opera | Debilidad que En-Bio puede explotar |
|---|---|---|
| **Domiciliario propio del restaurante** | El restaurante contrata 1-3 moto-mensajeros fijos, pedidos por teléfono/WhatsApp | Sin seguimiento para el cliente, sin respaldo si el domiciliario falla, cero fidelización, cero datos del cliente |
| **Plataformas nacionales (ej. Rappi)** | Cobertura desigual en ciudades intermedias, comisión alta (históricamente 20-30% al restaurante) | Comisión alta desincentiva a restaurantes pequeños; no siempre hay suficientes domiciliarios activos en Cúcuta por baja rentabilidad para ellos; experiencia genérica, no local |
| **Mensajeros/moto-razón informales** | Se contratan por WhatsApp/redes o de forma presencial, cobro por carrera | Sin garantía de calidad ni seguimiento, sin marca ni confianza, sin sistema de pedidos estructurado |
| **Grupos de Facebook/WhatsApp de domiciliarios locales** | Comunidades informales que comparten "carreras" disponibles | Fragmentado, sin estandarización de tarifas ni cobertura |

**Conclusión estratégica:** el vacío no es "falta de gente dispuesta a hacer
domicilios" (la ciudad tiene una base enorme de motociclistas), es falta de
**una plataforma que organice esa oferta, la haga confiable para el cliente,
y sea económicamente atractiva tanto para restaurantes pequeños como para
los mismos domiciliarios**. Ese es el hueco que En-Bio debe llenar.

## 3. Posicionamiento de En-Bio

> "Mucho más que domicilios, soluciones que te mueven."

En-Bio no compite solo por comida: comida + paquetes + trámites EPS +
medicamentos + "cualquier diligencia" es un mensaje que resuena en una
ciudad donde mandar a alguien a hacer una vuelta es tan común como pedir
comida. Esto también da una ventaja de negocio: más motivos para que un
domiciliario esté activo todo el día (no solo en horas de almuerzo/cena),
lo que sostiene su ingreso y reduce la rotación.

## 4. Estrategia para atraer domiciliarios (prioridad #1)

### 4.1 Dónde están y cómo llegarles

1. **Grupos de Facebook/WhatsApp de mensajería y moto-razón en Cúcuta** —
   pauta y publicaciones orgánicas directamente en esos grupos.
2. **Domiciliarios que ya trabajan para Rappi/inDrive/otras** — a ellos
   se les habla con un mensaje muy concreto: comisión de arranque en $0,
   pago semanal garantizado, más pedidos activos por las promos de hora
   valle. No hace falta que dejen su otra plataforma para probar En-Bio.
3. **Puntos de encuentro físicos**: parqueaderos de moto en el Centro,
   alrededores de universidades (UFPS, SENA) y terminales — volanteo y
   activaciones puntuales con registro en el sitio (QR al formulario de
   `/domiciliarios`).
4. **Concesionarios y almacenes de repuestos de moto** — alianza para dejar
   material publicitario o descuentos cruzados (ej. descuento en cambio de
   aceite para domiciliarios En-Bio activos).
5. **Referidos entre domiciliarios** — bono por cada domiciliario referido
   que complete sus primeras entregas (ya contemplado como diferencial).

### 4.2 El mensaje que hay que repetir

- **"Empieza gratis, sin cuota de afiliación."** Elimina la barrera de
  entrada #1.
- **"Te pagamos cada semana, sin vueltas."** Resuelve la principal queja de
  quienes trabajan en plataformas de domicilios: flujo de caja incierto.
- **"Nunca te quedas sin pedidos."** Las promos automáticas en horas valle
  existen precisamente para esto — mantienen pedidos activos fuera de las
  horas pico de almuerzo y cena.
- **"Te ubicamos fácil la dirección del cliente."** Reduce el tiempo
  perdido llamando para preguntar direcciones, un dolor real en ciudades
  sin nomenclatura 100% clara.

### 4.3 Validación pendiente

Antes de fijar el número exacto de comisión y la cuota de los planes
Estándar/Pro, conviene entrevistar a 15-20 domiciliarios activos en Cúcuta
(algunos ya trabajando en plataformas, otros informales) para confirmar:
cuánto ganan hoy por entrega, cuántas entregas hacen al día, y qué tan
sensibles son a una cuota mensual vs. comisión por entrega.

## 5. Modelo de monetización recomendado

| Actor | Costo hoy en el mercado (referencia) | Propuesta En-Bio (punto de partida a validar) |
|---|---|---|
| **Restaurantes** | Comisión histórica ~20-30% en plataformas nacionales | **$0 de afiliación** + comisión de arranque baja (sugerido 8-12%), que puede bajar según volumen mensual de pedidos |
| **Domiciliarios** | Sin cuota fija, comisión por entrega variable según plataforma | Plan **Arranque Gratis** ($0/mes, comisión estándar) → Plan **Estándar** (cuota baja, mejor comisión) → Plan **Pro** (cuota mensual, comisión mínima + prioridad de pedidos) |
| **Clientes** | Domicilio ~$4.000-$8.000 por pedido en plataformas nacionales | Domicilio plano ($5.000 sugerido) + **gratis** al superar el mínimo de compra del restaurante o al completar el ciclo de fidelidad (10 pedidos = 1 domicilio gratis) |

**Por qué esto es sostenible:** el diferencial no está en cobrar menos por
cobrar menos, sino en **generar más pedidos por hora activa** (gracias a
las promos de hora valle y al enfoque multi-servicio), lo que compensa una
comisión inicial más baja con mayor volumen tanto para el restaurante como
para el domiciliario — y para En-Bio.

## 6. Diferenciales frente a Rappi y demás apps de domicilio

Ya implementados en la web app (`en-bio-web`):

1. **Fidelidad automática**: cada 10 pedidos completados, el siguiente
   domicilio es gratis — se calcula y se aplica solo, sin cupones.
2. **Promos de hora valle**: cada restaurante define su horario muerto y su
   descuento; el sistema lo aplica automáticamente cuando corresponde.
3. **Comanda directa por WhatsApp**: el pedido llega al WhatsApp del
   restaurante ya formateado, con número de orden, ítems y datos del
   cliente — cero fricción de aprender una app nueva del lado del
   restaurante.
4. **Seguimiento de pedido para el cliente** sin necesidad de cuenta ni
   login.
5. **CRM de marketing**: leads de campañas (Meta Ads, Instagram, etc.) que
   no concretaron pedido quedan en una lista de "recordatorio" con un botón
   de un clic para reactivarlos por WhatsApp; los que sí compran quedan en
   el ciclo de fidelidad.
6. **Multi-servicio**: comida, paquetes, trámites de EPS, reclamo de
   medicamentos y "cualquier diligencia" bajo una sola marca — más motivos
   para que un domiciliario esté activo todo el día.

Ideas adicionales para diferenciarse aún más (para evaluar en una siguiente
fase):

- **Gamificación de domiciliarios**: ranking semanal por zona con un bono
  para los 3 primeros (más entregas, mejor calificación).
- **Propina digital** integrada en el mensaje de WhatsApp de confirmación.
- **Sello "En-Bio Verde"**: incentivo para restaurantes que usen empacado
  biodegradable — conecta con el nombre "Bio" y diferencia frente a
  competidores que no tienen ningún ángulo de sostenibilidad.
- **Suscripción "En-Bio Plus"** para clientes frecuentes: domicilio gratis
  ilimitado por una cuota mensual baja, alternativa al modelo de "10
  pedidos = 1 gratis" para el segmento de clientes más recurrentes.
- **Alianzas con farmacias/EPS locales** para formalizar el servicio de
  trámites y reclamo de medicamentos, hoy uno de los cinco pilares de la
  marca pero el menos estandarizado operativamente.

## 7. Ruta hacia Play Store y App Store

La web app que ya está construida (`en-bio-web`, Next.js) es intencionalmente
el primer paso: permite validar demanda, ajustar el modelo de comisiones y
pulir la experiencia de pedido **sin depender de la aprobación de Apple ni
de Google**, que puede tardar semanas. Ruta recomendada para la app nativa:

1. **Reutilizar el backend**: las rutas `/api/*` ya construidas (pedidos,
   domiciliarios, CRM) son el punto de partida del backend de la app móvil;
   solo hace falta migrarlas a una base de datos real (ver sección 8) para
   que sirvan tanto a la web como a la app.
2. **Framework recomendado**: React Native con Expo. Permite reusar buena
   parte de la lógica de negocio ya escrita en TypeScript, tiene el camino
   más directo para cumplir los requisitos de Google Play y App Store, y
   soporta actualizaciones OTA para cambios que no sean de código nativo.
3. **Cuentas de desarrollador** (paso administrativo, no técnico):
   - Google Play Console: pago único de USD 25.
   - Apple Developer Program: USD 99/año — **requiere una entidad legal
     constituida** (NIT de la empresa) para publicar como organización, no
     como persona natural, lo cual es importante decidir con tiempo.
4. **Checklist de seguridad y cumplimiento antes de enviar a revisión**:
   - Política de privacidad publicada (obligatoria en ambas tiendas) y
     alineada con la Ley 1581 de 2012 de protección de datos personales en
     Colombia.
   - Formulario de "Data Safety" (Google) y "App Privacy" (Apple)
     completado con precisión: qué datos se recogen (nombre, teléfono,
     dirección, ubicación) y para qué se usan.
   - Permisos mínimos necesarios (ubicación solo mientras se usa la app
     para domiciliarios en ruta, no en segundo plano salvo que sea
     estrictamente necesario y esté justificado).
   - Autenticación real (hoy la web es una demo sin login) antes de
     manejar pagos o datos sensibles en producción.
   - Pruebas de seguridad básicas (dependencias sin vulnerabilidades
     conocidas, HTTPS obligatorio, manejo seguro de tokens).
5. **Beta cerrada**: TestFlight (iOS) y "Internal testing"/"Closed testing"
   (Android) con domiciliarios y restaurantes piloto antes del lanzamiento
   público.
6. **Lanzamiento público** una vez la beta esté estable y el modelo de
   comisiones esté validado con datos reales de la web app.

## 8. Qué le falta a la web app actual para producción real

La versión construida en este repositorio es un **MVP funcional de punta a
punta** (catálogo, carrito, checkout con WhatsApp, seguimiento de pedido,
paneles de restaurante/domiciliario/logística/súper admin, CRM básico), pero
usa un almacenamiento en archivos JSON locales pensado para desarrollo y
demostración. Antes de operar con usuarios reales hace falta:

- Migrar `src/lib/*Store.ts` a una base de datos real (ej. PostgreSQL +
  Prisma) — el diseño de esas funciones ya está pensado para que ese
  cambio sea localizado, no un rediseño completo.
- Autenticación real por rol (cliente, restaurante, domiciliario,
  logística, súper admin) — hoy el "Panel de acceso" es una demo abierta,
  sin login.
- Notificaciones push/SMS para complementar el seguimiento de pedido (hoy
  se actualiza por sondeo cada 5 segundos en el navegador).
- Pasarela de pago en línea (opcional al inicio, ya que el mercado local
  usa mucho efectivo/transferencia contraentrega).
- Dominio propio y hosting de producción (ej. Vercel, que es la opción más
  directa para una app Next.js).
