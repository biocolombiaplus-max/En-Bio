import "server-only";
import { readJson, writeJson } from "./jsonStore";
import { getOrCreateCustomer, registerOrderForCustomer } from "./crmStore";
import { getDriver } from "./driverStore";
import { RESTAURANTS } from "@enbio/shared";
import { computeOrderEconomics, distanceBetweenZonesKm, type ZoneName } from "@enbio/pricing";
import type { Order, OrderItem } from "./types";

const FILE = "orders.json";
const COUNTER_FILE = "order-counter.json";

function loadOrders(): Order[] {
  return readJson<Order[]>(FILE, []);
}

function saveOrders(orders: Order[]) {
  writeJson(FILE, orders);
}

function nextOrderNumber(): string {
  const counter = readJson<{ value: number }>(COUNTER_FILE, { value: 0 });
  counter.value += 1;
  writeJson(COUNTER_FILE, counter);
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `EB-${y}${m}${d}-${String(counter.value).padStart(4, "0")}`;
}

export function isOffPeakHour(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

function daysSince(isoDate: string, now = new Date()): number {
  const then = new Date(isoDate).getTime();
  return Math.max(0, Math.floor((now.getTime() - then) / (1000 * 60 * 60 * 24)));
}

function ordersForRestaurant(orders: Order[], restaurantId: string) {
  return orders.filter((o) => o.restaurantId === restaurantId && o.status !== "cancelado");
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

type CreateOrderInput = {
  restaurantId: string;
  items: OrderItem[];
  customerName: string;
  customerPhone: string;
  address: string;
  addressReference?: string;
  customerZone: ZoneName;
  paymentMethod: Order["paymentMethod"];
  applyOffPeak: boolean;
};

/**
 * Crea el pedido y calcula tarifa de domicilio, comisión del restaurante y
 * ganancia de la empresa con el motor único de @enbio/pricing — ver
 * docs/tarifas-comisiones.md. La distancia se estima zona-a-zona mientras
 * no haya coordenadas reales de cliente/restaurante; el resto del cálculo
 * no cambia el día que sí las haya.
 */
export function createOrder(input: CreateOrderInput): Order {
  const restaurant = RESTAURANTS.find((r) => r.id === input.restaurantId);
  if (!restaurant) throw new Error(`Restaurante no encontrado: ${input.restaurantId}`);

  const orders = loadOrders();
  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const customer = getOrCreateCustomer(input.customerName, input.customerPhone, "organico");
  const hasFreeReward = customer.freeRewardsEarned > customer.freeRewardsRedeemed;

  let discount = 0;
  if (input.applyOffPeak && restaurant.offPeakPromo) {
    discount = Math.round((subtotal * restaurant.offPeakPromo.discountPercent) / 100);
  }

  const restaurantOrders = ordersForRestaurant(orders, restaurant.id);
  const now = new Date();
  const monthlyOrders = restaurantOrders.filter(
    (o) => now.getTime() - new Date(o.createdAt).getTime() <= THIRTY_DAYS_MS
  ).length;

  const distanceKm = distanceBetweenZonesKm(restaurant.zone, input.customerZone);

  // La ganancia de la empresa se estima con el plan de domiciliario más
  // común (Arranque Gratis) porque aún no se ha asignado un domiciliario
  // real; assignDriver() la recalcula con el plan del domiciliario que
  // toma el pedido.
  const economics = computeOrderEconomics({
    subtotal,
    distanceKm,
    driverPlanId: "gratis_arranque",
    restaurant: {
      monthlyOrders,
      daysSinceJoined: daysSince(restaurant.joinedAt, now),
      totalOrdersEver: restaurantOrders.length,
    },
    discount,
  });

  const qualifiesFreeShipping = Boolean(
    restaurant.freeShippingThreshold && subtotal >= restaurant.freeShippingThreshold
  );
  const customerPaysDeliveryFee = hasFreeReward || qualifiesFreeShipping ? 0 : economics.deliveryFee;
  const total = Math.max(subtotal + customerPaysDeliveryFee - discount, 0);

  const order: Order = {
    id: `ord_${Date.now()}_${Math.round(Math.random() * 1000)}`,
    orderNumber: nextOrderNumber(),
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    items: input.items,
    subtotal,
    deliveryFee: customerPaysDeliveryFee,
    discount,
    total,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    address: input.address,
    addressReference: input.addressReference,
    zone: input.customerZone,
    distanceKm: Math.round(distanceKm * 10) / 10,
    paymentMethod: input.paymentMethod,
    status: "recibido",
    createdAt: now.toISOString(),
    isFreeReward: hasFreeReward,
    companyEarnings: economics.companyEarnings,
  };

  const loyalty = registerOrderForCustomer(customer.id, hasFreeReward);
  order.loyaltyOrderIndex = loyalty.loyaltyProgress === 0 ? 10 : loyalty.loyaltyProgress;

  orders.unshift(order);
  saveOrders(orders);
  return order;
}

export function listOrders(): Order[] {
  return loadOrders();
}

export function getOrder(id: string): Order | undefined {
  return loadOrders().find((o) => o.id === id);
}

export function updateOrderStatus(id: string, status: Order["status"]): Order | undefined {
  const orders = loadOrders();
  const order = orders.find((o) => o.id === id);
  if (!order) return undefined;
  order.status = status;
  saveOrders(orders);
  return order;
}

export function assignDriver(id: string, driverId: string): Order | undefined {
  const orders = loadOrders();
  const order = orders.find((o) => o.id === id);
  if (!order) return undefined;

  order.driverId = driverId;
  if (order.status === "recibido" || order.status === "confirmado") {
    order.status = "preparando";
  }

  // Recalcula la ganancia de la empresa con el plan real del domiciliario
  // asignado (el estimado de creación asumía Arranque Gratis).
  const driver = getDriver(driverId);
  const restaurant = RESTAURANTS.find((r) => r.id === order.restaurantId);
  if (driver && restaurant && order.distanceKm !== undefined) {
    const restaurantOrders = ordersForRestaurant(orders, restaurant.id);
    const economics = computeOrderEconomics({
      subtotal: order.subtotal,
      distanceKm: order.distanceKm,
      driverPlanId: driver.affiliationPlan,
      restaurant: {
        monthlyOrders: restaurantOrders.length,
        daysSinceJoined: daysSince(restaurant.joinedAt),
        totalOrdersEver: restaurantOrders.length,
      },
      discount: order.discount,
      isFreeReward: order.isFreeReward,
    });
    order.companyEarnings = economics.companyEarnings;
  }

  saveOrders(orders);
  return order;
}
