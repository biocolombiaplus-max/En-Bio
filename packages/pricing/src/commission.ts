/**
 * Comisión que se le cobra al restaurante sobre el subtotal de cada
 * pedido. Escalonada por volumen mensual (pedidos de los últimos 30 días)
 * para que aliados grandes paguen menos, más una tarifa de introducción
 * para enganchar restaurantes nuevos. Ver docs/tarifas-comisiones.md.
 */

export type CommissionTier = {
  /** Pedidos mínimos en los últimos 30 días para calificar a esta banda. */
  minMonthlyOrders: number;
  rate: number; // 0.10 = 10%
  label: string;
};

// De mayor a menor volumen: se busca la primera banda que el restaurante alcanza.
export const COMMISSION_TIERS: CommissionTier[] = [
  { minMonthlyOrders: 600, rate: 0.07, label: "Aliado Elite (600+ pedidos/mes)" },
  { minMonthlyOrders: 251, rate: 0.08, label: "Aliado Pro (251–600 pedidos/mes)" },
  { minMonthlyOrders: 81, rate: 0.09, label: "Crece (81–250 pedidos/mes)" },
  { minMonthlyOrders: 0, rate: 0.1, label: "Arranque (0–80 pedidos/mes)" },
];

/** Comisión de introducción para restaurantes nuevos, sin importar volumen. */
export const INTRO_COMMISSION_RATE = 0.05;
export const INTRO_PERIOD_DAYS = 30;
export const INTRO_PERIOD_MAX_ORDERS = 40;

export function commissionTierFor(monthlyOrders: number): CommissionTier {
  return (
    COMMISSION_TIERS.find((tier) => monthlyOrders >= tier.minMonthlyOrders) ??
    COMMISSION_TIERS[COMMISSION_TIERS.length - 1]
  );
}

export function computeCommissionRate(params: {
  monthlyOrders: number;
  daysSinceJoined: number;
  totalOrdersEver: number;
}): { rate: number; tierLabel: string; isIntroRate: boolean } {
  const inIntroWindow =
    params.daysSinceJoined <= INTRO_PERIOD_DAYS && params.totalOrdersEver <= INTRO_PERIOD_MAX_ORDERS;

  if (inIntroWindow) {
    return { rate: INTRO_COMMISSION_RATE, tierLabel: "Introducción (primeros 30 días)", isIntroRate: true };
  }

  const tier = commissionTierFor(params.monthlyOrders);
  return { rate: tier.rate, tierLabel: tier.label, isIntroRate: false };
}
