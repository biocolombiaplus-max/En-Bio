/**
 * Planes de afiliación del domiciliario. `platformShareOfFee` es la parte
 * de la tarifa de domicilio que se queda la plataforma como margen
 * logístico — el resto es lo que gana el domiciliario por esa entrega,
 * antes de bonos. Cuota mensual más alta → la plataforma se queda con
 * menos por entrega, porque ya cobró por adelantado con la cuota.
 */

export type DriverPlanId = "gratis_arranque" | "estandar" | "pro";

export type DriverPlan = {
  id: DriverPlanId;
  label: string;
  monthlyFee: number;
  platformShareOfFee: number; // 0.25 = la plataforma se queda 25% de la tarifa de domicilio
  priority: "normal" | "media" | "alta";
};

export const DRIVER_PLANS: Record<DriverPlanId, DriverPlan> = {
  gratis_arranque: {
    id: "gratis_arranque",
    label: "Arranque Gratis",
    monthlyFee: 0,
    platformShareOfFee: 0.25,
    priority: "normal",
  },
  estandar: {
    id: "estandar",
    label: "Estándar",
    monthlyFee: 35000,
    platformShareOfFee: 0.15,
    priority: "media",
  },
  pro: {
    id: "pro",
    label: "Pro",
    monthlyFee: 70000,
    platformShareOfFee: 0.08,
    priority: "alta",
  },
};

export function computeDriverPayout(deliveryFee: number, planId: DriverPlanId) {
  const plan = DRIVER_PLANS[planId];
  const platformKeeps = Math.round(deliveryFee * plan.platformShareOfFee);
  const driverEarns = deliveryFee - platformKeeps;
  return { driverEarns, platformKeeps, plan };
}
