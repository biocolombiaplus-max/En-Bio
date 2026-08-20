import "server-only";
import { readJson, writeJson } from "./jsonStore";
import { getOrCreateCustomer, registerOrderForCustomer } from "./crmStore";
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

export const DELIVERY_FEE = 5000;

export function isOffPeakHour(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

type CreateOrderInput = {
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  customerName: string;
  customerPhone: string;
  address: string;
  addressReference?: string;
  zone: string;
  paymentMethod: Order["paymentMethod"];
  freeShippingThreshold?: number;
  offPeakPromo?: { discountPercent: number } | null;
  applyOffPeak: boolean;
};

export function createOrder(input: CreateOrderInput): Order {
  const orders = loadOrders();

  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const customer = getOrCreateCustomer(input.customerName, input.customerPhone, "organico");
  const hasFreeReward = customer.freeRewardsEarned > customer.freeRewardsRedeemed;

  let deliveryFee = DELIVERY_FEE;
  if (input.freeShippingThreshold && subtotal >= input.freeShippingThreshold) {
    deliveryFee = 0;
  }
  if (hasFreeReward) {
    deliveryFee = 0;
  }

  let discount = 0;
  if (input.applyOffPeak && input.offPeakPromo) {
    discount = Math.round((subtotal * input.offPeakPromo.discountPercent) / 100);
  }

  const total = Math.max(subtotal + deliveryFee - discount, 0);

  const order: Order = {
    id: `ord_${Date.now()}_${Math.round(Math.random() * 1000)}`,
    orderNumber: nextOrderNumber(),
    restaurantId: input.restaurantId,
    restaurantName: input.restaurantName,
    items: input.items,
    subtotal,
    deliveryFee,
    discount,
    total,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    address: input.address,
    addressReference: input.addressReference,
    zone: input.zone,
    paymentMethod: input.paymentMethod,
    status: "recibido",
    createdAt: new Date().toISOString(),
    isFreeReward: hasFreeReward,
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
  saveOrders(orders);
  return order;
}
