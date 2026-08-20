/**
 * Tarifa de domicilio (lo que paga el cliente) según distancia estimada.
 *
 * Todas las cifras están en pesos colombianos (COP) y son un punto de
 * partida a validar con datos reales de operación — ver
 * docs/tarifas-comisiones.md en la raíz del repo para el razonamiento
 * completo y ejemplos resueltos. Cambiar una tarifa es cambiar un número
 * en este archivo: nada más en el código depende de valores fijos.
 */

export type DeliveryFeeBand = {
  /** Límite superior de la banda, en km. `null` = sin límite (última banda). */
  maxKm: number | null;
  fee: number;
  label: string;
};

export const DELIVERY_FEE_BANDS: DeliveryFeeBand[] = [
  { maxKm: 2, fee: 4000, label: "0–2 km (misma zona)" },
  { maxKm: 4, fee: 5500, label: "2–4 km" },
  { maxKm: 6, fee: 7000, label: "4–6 km" },
  { maxKm: 9, fee: 9000, label: "6–9 km" },
  { maxKm: 13, fee: 11500, label: "9–13 km" },
  { maxKm: null, fee: 11500, label: "13+ km (tarifa base + extra por km)" },
];

/** COP adicionales por cada km que exceda el límite de la última banda. */
export const EXTENDED_RANGE_EXTRA_PER_KM = 700;
const EXTENDED_RANGE_THRESHOLD_KM = 13;

/** Tarifa de domicilio que paga el cliente, según distancia estimada en km. */
export function computeDeliveryFee(distanceKm: number): number {
  const km = Math.max(0, distanceKm);

  for (const band of DELIVERY_FEE_BANDS) {
    if (band.maxKm === null) break;
    if (km <= band.maxKm) return band.fee;
  }

  const extraKm = Math.max(0, km - EXTENDED_RANGE_THRESHOLD_KM);
  const baseFee = DELIVERY_FEE_BANDS[DELIVERY_FEE_BANDS.length - 1].fee;
  return Math.round(baseFee + extraKm * EXTENDED_RANGE_EXTRA_PER_KM);
}

/** En qué banda cae una distancia dada (útil para mostrarle al usuario por qué paga X). */
export function bandForDistance(distanceKm: number): DeliveryFeeBand {
  const km = Math.max(0, distanceKm);
  for (const band of DELIVERY_FEE_BANDS) {
    if (band.maxKm === null || km <= band.maxKm) return band;
  }
  return DELIVERY_FEE_BANDS[DELIVERY_FEE_BANDS.length - 1];
}
