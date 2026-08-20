import AsyncStorage from "@react-native-async-storage/async-storage";
import { RESTAURANTS } from "@enbio/shared";
import type { Order, OrderItem } from "@enbio/shared";
import { computeOrderEconomics, distanceBetweenZonesKm, type ZoneName } from "@enbio/pricing";

/**
 * "Backend" local para la app móvil mientras no hay un servidor de
 * producción desplegado — misma lógica de negocio que
 * src/lib/orderStore.ts en la web (mismo motor de @enbio/pricing), pero
 * persistida en AsyncStorage del teléfono en vez de un JSON en el
 * servidor. Cuando haya una API real, solo hay que cambiar las funciones
 * de este archivo para que llamen al backend — las pantallas que las usan
 * no cambian.
 */

const ORDERS_KEY = "enbio_orders_v1";
const COUNTER_KEY = "enbio_order_counter_v1";
const LOYALTY_KEY = "enbio_loyalty_v1"; // { [phone]: { loyaltyProgress, freeRewardsEarned, freeRewardsRedeemed } }

type LoyaltyRecord = { loyaltyProgress: number; freeRewardsEarned: number; freeRewardsRedeemed: number };

async function loadOrders(): Promise<Order[]> {
  const raw = await AsyncStorage.getItem(ORDERS_KEY);
  return raw ? (JSON.parse(raw) as Order[]) : [];
}

async function saveOrders(orders: Order[]) {
  await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

async function nextOrderNumber(): Promise<string> {
  const raw = await AsyncStorage.getItem(COUNTER_KEY);
  const value = (raw ? parseInt(raw, 10) : 0) + 1;
  await AsyncStorage.setItem(COUNTER_KEY, String(value));
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `EB-${y}${m}${d}-${String(value).padStart(4, "0")}`;
}

async function loadLoyalty(): Promise<Record<string, LoyaltyRecord>> {
  const raw = await AsyncStorage.getItem(LOYALTY_KEY);
  return raw ? JSON.parse(raw) : {};
}

async function saveLoyalty(map: Record<string, LoyaltyRecord>) {
  await AsyncStorage.setItem(LOYALTY_KEY, JSON.stringify(map));
}

function daysSince(isoDate: string, now = new Date()): number {
  const then = new Date(isoDate).getTime();
  return Math.max(0, Math.floor((now.getTime() - then) / (1000 * 60 * 60 * 24)));
}

export type CreateOrderInput = {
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

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const restaurant = RESTAURANTS.find((r) => r.id === input.restaurantId);
  if (!restaurant) throw new Error(`Restaurante no encontrado: ${input.restaurantId}`);

  const orders = await loadOrders();
  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const loyaltyMap = await loadLoyalty();
  const phoneKey = input.customerPhone.replace(/\D/g, "");
  const loyalty = loyaltyMap[phoneKey] ?? { loyaltyProgress: 0, freeRewardsEarned: 0, freeRewardsRedeemed: 0 };
  const hasFreeReward = loyalty.freeRewardsEarned > loyalty.freeRewardsRedeemed;

  let discount = 0;
  if (input.applyOffPeak && restaurant.offPeakPromo) {
    discount = Math.round((subtotal * restaurant.offPeakPromo.discountPercent) / 100);
  }

  const restaurantOrders = orders.filter((o) => o.restaurantId === restaurant.id && o.status !== "cancelado");
  const distanceKm = distanceBetweenZonesKm(restaurant.zone, input.customerZone);

  const economics = computeOrderEconomics({
    subtotal,
    distanceKm,
    driverPlanId: "gratis_arranque",
    restaurant: {
      monthlyOrders: restaurantOrders.length,
      daysSinceJoined: daysSince(restaurant.joinedAt),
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
    orderNumber: await nextOrderNumber(),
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
    createdAt: new Date().toISOString(),
    isFreeReward: hasFreeReward,
    companyEarnings: economics.companyEarnings,
  };

  if (hasFreeReward) {
    loyalty.freeRewardsRedeemed += 1;
  } else {
    loyalty.loyaltyProgress += 1;
    if (loyalty.loyaltyProgress >= 10) {
      loyalty.freeRewardsEarned += 1;
      loyalty.loyaltyProgress = 0;
    }
  }
  order.loyaltyOrderIndex = loyalty.loyaltyProgress === 0 ? 10 : loyalty.loyaltyProgress;
  loyaltyMap[phoneKey] = loyalty;
  await saveLoyalty(loyaltyMap);

  orders.unshift(order);
  await saveOrders(orders);
  return order;
}

export async function listOrders(): Promise<Order[]> {
  return loadOrders();
}

export async function getOrder(id: string): Promise<Order | undefined> {
  const orders = await loadOrders();
  return orders.find((o) => o.id === id);
}
