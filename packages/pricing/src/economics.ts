import { computeDeliveryFee, bandForDistance } from "./fare";
import { computeCommissionRate } from "./commission";
import { computeDriverPayout, type DriverPlanId } from "./driverPlans";

export type ZoneBonusReason = "hora_valle" | "zona_baja_cobertura" | null;

/** Bono financiado por la plataforma (no sale del pago del cliente ni del domiciliario). */
export const ZONE_BONUS_AMOUNT = 1500;

export type OrderEconomicsInput = {
  subtotal: number;
  distanceKm: number;
  driverPlanId: DriverPlanId;
  restaurant: {
    monthlyOrders: number;
    daysSinceJoined: number;
    totalOrdersEver: number;
  };
  /** Descuento ya decidido en el pedido (promo hora valle, etc.), en COP. */
  discount?: number;
  /** El domicilio de este pedido es gratis por el ciclo de fidelidad (10 pedidos). */
  isFreeReward?: boolean;
  /** Bono de zona/hora pico que la plataforma decide otorgar al domiciliario en este pedido. */
  zoneBonusReason?: ZoneBonusReason;
};

export type OrderEconomics = {
  distanceKm: number;
  distanceBandLabel: string;
  deliveryFee: number;
  customerPaysDeliveryFee: number; // 0 si isFreeReward
  discount: number;
  customerTotal: number;

  restaurantCommissionRate: number;
  restaurantCommissionTierLabel: string;
  restaurantCommissionAmount: number;
  restaurantNetReceives: number;

  driverEarns: number;
  driverPlanLabel: string;
  zoneBonus: number;

  platformDeliveryMargin: number;
  companyEarnings: number;
};

/**
 * Desglosa un pedido en lo que paga el cliente, lo que recibe el
 * restaurante, lo que gana el domiciliario y lo que gana la empresa.
 * Es la única función que debería usarse para calcular dinero en
 * pedidos — así, ajustar una tarifa o una comisión es un cambio en
 * fare.ts/commission.ts/driverPlans.ts, no en cada pantalla que muestra
 * un total.
 */
export function computeOrderEconomics(input: OrderEconomicsInput): OrderEconomics {
  const deliveryFee = computeDeliveryFee(input.distanceKm);
  const band = bandForDistance(input.distanceKm);
  const discount = input.discount ?? 0;
  const customerPaysDeliveryFee = input.isFreeReward ? 0 : deliveryFee;
  const customerTotal = Math.max(input.subtotal + customerPaysDeliveryFee - discount, 0);

  const commission = computeCommissionRate({
    monthlyOrders: input.restaurant.monthlyOrders,
    daysSinceJoined: input.restaurant.daysSinceJoined,
    totalOrdersEver: input.restaurant.totalOrdersEver,
  });
  const restaurantCommissionAmount = Math.round(input.subtotal * commission.rate);
  const restaurantNetReceives = input.subtotal - restaurantCommissionAmount;

  const { driverEarns, platformKeeps, plan } = computeDriverPayout(deliveryFee, input.driverPlanId);
  const zoneBonus = input.zoneBonusReason ? ZONE_BONUS_AMOUNT : 0;

  // El margen de logística de la plataforma se calcula sobre la tarifa
  // completa (deliveryFee), sin importar si el cliente terminó pagándola
  // gratis por fidelidad: ese costo lo asume la empresa como inversión de
  // retención, no el domiciliario ni el restaurante.
  const platformDeliveryMargin = platformKeeps;
  const companyEarnings = restaurantCommissionAmount + platformDeliveryMargin - zoneBonus;

  return {
    distanceKm: input.distanceKm,
    distanceBandLabel: band.label,
    deliveryFee,
    customerPaysDeliveryFee,
    discount,
    customerTotal,

    restaurantCommissionRate: commission.rate,
    restaurantCommissionTierLabel: commission.tierLabel,
    restaurantCommissionAmount,
    restaurantNetReceives,

    driverEarns: driverEarns + zoneBonus,
    driverPlanLabel: plan.label,
    zoneBonus,

    platformDeliveryMargin,
    companyEarnings,
  };
}
