# En-Bio — Tarifas, comisiones y ganancia de la empresa

Motor de referencia: `packages/pricing`. Este documento explica el
razonamiento; el código en ese paquete es la fuente de verdad — cambiar
una tarifa es cambiar un número ahí, no buscarlo en cada pantalla.

## 1. Cómo se estima la distancia

Cúcuta no tiene (todavía) coordenadas GPS reales de cada cliente y
restaurante dentro de la app, así que el motor calcula la distancia en
dos niveles, pensados para que el segundo no requiera cambiar el primero:

1. **Hoy (MVP):** cada zona de cobertura tiene un centroide *estimado*
   (`packages/pricing/src/zones.ts`), ubicado a partir del trazado general
   de la ciudad (Centro como eje, barrios distribuidos alrededor) — no son
   coordenadas verificadas por GPS. La distancia entre pedido y restaurante
   se calcula entre esos centroides con la fórmula de Haversine (línea
   recta) y se multiplica por un factor de ruta de 1.35× para aproximar
   calles reales en vez de línea recta.
2. **Cuando haya geocodificación real** (la dirección exacta del cliente y
   del restaurante, por GPS o por un servicio de geocodificación): se le
   pasa esa coordenada real a la misma función `distanceKm()` en vez del
   centroide de zona. El resto del cálculo — tarifa, comisión, reparto — no
   cambia una sola línea.

**Antes de operar con dinero real**, calibra los centroides (o mejor,
pasa a coordenadas reales) con un proveedor de rutas — Google Distance
Matrix, Mapbox o un grafo vial con OSRM — porque la línea recta con
factor fijo subestima o sobreestima según la zona.

## 2. Tarifa de domicilio (lo que paga el cliente)

Por bandas de distancia, no por km exacto — más simple de entender para
el cliente y para el domiciliario:

| Distancia | Tarifa |
|---|---|
| 0–2 km (misma zona) | $4.000 |
| 2–4 km | $5.500 |
| 4–6 km | $7.000 |
| 6–9 km | $9.000 |
| 9–13 km | $11.500 |
| 13+ km | $11.500 + $700 por km adicional |

La tarifa se reduce a **$0 para el cliente** cuando: (a) el pedido supera
el mínimo de domicilio gratis que cada restaurante configura, o (b) es el
pedido de recompensa del ciclo de fidelidad (cada 10 pedidos). En ambos
casos la empresa sigue pagándole al domiciliario la tarifa completa — el
costo lo asume la empresa como inversión de retención, no el domiciliario.

## 3. Comisión al restaurante

Se calcula sobre el subtotal del pedido (no sobre el domicilio), escalonada
por volumen de los últimos 30 días — a más pedidos, menor comisión:

| Volumen mensual | Comisión |
|---|---|
| Introducción (primeros 30 días, hasta 40 pedidos) | **5%** |
| 0–80 pedidos/mes (Arranque) | 10% |
| 81–250 pedidos/mes (Crece) | 9% |
| 251–600 pedidos/mes (Aliado Pro) | 8% |
| 600+ pedidos/mes (Aliado Elite) | 7% |

Para referencia: las plataformas nacionales han cobrado históricamente
20–30%. Empezar entre 5% y 10% es el gancho para que un restaurante
pequeño de Cúcuta se anime a probar la plataforma sin miedo a que la
comisión se coma su margen.

## 4. Reparto de la tarifa de domicilio con el domiciliario

La tarifa que paga el cliente se reparte entre el domiciliario y la
plataforma según el plan de afiliación del domiciliario — cuota mensual
más alta significa que la plataforma ya cobró por adelantado, así que se
queda con menos por entrega:

| Plan | Cuota mensual | Domiciliario recibe | Plataforma retiene |
|---|---|---|---|
| Arranque Gratis | $0 | 75% | 25% |
| Estándar | $35.000 | 85% | 15% |
| Pro | $70.000 | 92% | 8% |

Además, la plataforma puede sumar un **bono de $1.500** por pedido en
horas valle o zonas con poca cobertura — sale del margen de la empresa,
nunca del domiciliario ni del restaurante.

## 5. Ganancia de la empresa por pedido

```
Ganancia empresa = Comisión al restaurante + (Tarifa de domicilio × % que retiene la plataforma) − Bono de zona (si aplica)
```

Es independiente de si el cliente pagó o no el domicilio (gratis por
fidelidad o por mínimo de compra): ese costo ya está contemplado como
gasto de retención, no resta de la fórmula de arriba.

## 6. Ejemplos resueltos

**Pedido cercano, restaurante nuevo (introducción), domiciliario Arranque Gratis**
Subtotal $25.000 · Distancia 1,8 km → domicilio $4.000
Cliente paga $29.000 · Restaurante: comisión 10%* = $2.500 → recibe $22.500
Domiciliario recibe $3.000 de $4.000 · **Empresa gana $3.500**
_(*a un restaurante realmente nuevo dentro de sus primeros 30 días/40 pedidos le aplicaría el 5% de introducción — aquí se muestra la banda de volumen para comparar contra el ejemplo 2 y 3)_

**Pedido medio, restaurante en tier Crece, domiciliario Estándar**
Subtotal $45.000 · Distancia 4,8 km → domicilio $7.000
Cliente paga $52.000 · Restaurante: comisión 9% = $4.050 → recibe $40.950
Domiciliario recibe $5.950 de $7.000 · **Empresa gana $5.100**

**Pedido lejano, restaurante Aliado Pro, domiciliario Pro**
Subtotal $60.000 · Distancia 8,5 km → domicilio $9.000
Cliente paga $69.000 · Restaurante: comisión 8% = $4.800 → recibe $55.200
Domiciliario recibe $8.280 de $9.000 · **Empresa gana $5.520**

Estos tres ejemplos están calculados con el mismo motor que corre en la
app (`packages/pricing`) — no son una hoja de cálculo aparte que se pueda
desincronizar del código.

## 7. Matriz de distancias entre zonas (estimada)

Referencia rápida de cuánto le cobra el motor a un pedido según la zona
del restaurante y la zona de entrega — calculada con los centroides
estimados de la sección 1. **Recuerda: son estimados, no mediciones GPS.**

| Desde \ Hacia | Centro | Caobos | La Riviera | Q. Oriental | San Mateo | El Contento | Ceiba | Atalaya | Comuneros | Torcoroma |
|---|---|---|---|---|---|---|---|---|---|---|
| **Centro** | $4.000 | $7.000 | $7.000 | $9.000 | $7.000 | $7.000 | $7.000 | $9.000 | $9.000 | $9.000 |
| **Caobos** | $7.000 | $4.000 | $5.500 | $9.000 | $9.000 | $11.500 | $9.000 | $11.500 | $11.500 | $5.500 |
| **La Riviera** | $7.000 | $5.500 | $4.000 | $5.500 | $9.000 | $9.000 | $7.000 | $11.500 | $11.500 | $9.000 |
| **Quinta Oriental** | $9.000 | $9.000 | $5.500 | $4.000 | $11.500 | $9.000 | $5.500 | $11.500 | $9.000 | $11.500 |
| **San Mateo** | $7.000 | $9.000 | $9.000 | $11.500 | $4.000 | $9.000 | $9.000 | $9.000 | $11.500 | $9.000 |
| **El Contento** | $7.000 | $11.500 | $9.000 | $9.000 | $9.000 | $4.000 | $7.000 | $5.500 | $5.500 | $11.500 |
| **Ceiba** | $7.000 | $9.000 | $7.000 | $5.500 | $9.000 | $7.000 | $4.000 | $9.000 | $7.000 | $11.500 |
| **Atalaya** | $9.000 | $11.500 | $11.500 | $11.500 | $9.000 | $5.500 | $9.000 | $4.000 | $7.000 | $11.984 |
| **Comuneros** | $9.000 | $11.500 | $11.500 | $9.000 | $11.500 | $5.500 | $7.000 | $7.000 | $4.000 | $12.351 |
| **Torcoroma** | $9.000 | $5.500 | $9.000 | $11.500 | $9.000 | $11.500 | $11.500 | $11.984 | $12.351 | $4.000 |

## 8. Qué falta para que estos números sean definitivos

- Reemplazar los centroides estimados por geocodificación real (sección 1).
- Validar los $/km y las bandas de distancia contra el costo real de
  gasolina/mantenimiento de una moto en Cúcuta, para asegurar que el 75%
  del plan Arranque Gratis deje margen real al domiciliario.
- Contrastar la comisión de introducción y los tramos de volumen con los
  15–20 restaurantes de la encuesta mencionada en
  `docs/estrategia-mercado-cucuta.md`.
- Decidir si se cobra algo por procesamiento de pago cuando haya pasarela
  en línea (hoy el modelo asume efectivo/transferencia/datáfono
  contraentrega, sin costo de procesamiento).
