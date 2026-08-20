export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
};

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  category: string;
  zone: string;
  address: string;
  whatsapp: string; // formato internacional sin '+', ej: 573001234567
  logo: string;
  cover: string;
  rating: number;
  reviews: number;
  etaMinutes: [number, number];
  openHours: string;
  offPeakPromo?: {
    label: string;
    discountPercent: number;
    windows: string;
  };
  freeShippingThreshold?: number;
  menu: MenuItem[];
};

export type OrderStatus =
  | "recibido"
  | "confirmado"
  | "preparando"
  | "en_camino"
  | "entregado"
  | "cancelado";

export type OrderItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  customerName: string;
  customerPhone: string;
  address: string;
  addressReference?: string;
  zone: string;
  paymentMethod: "efectivo" | "transferencia" | "datafono";
  status: OrderStatus;
  createdAt: string;
  driverId?: string;
  loyaltyOrderIndex?: number; // 1..10, posición dentro del ciclo de fidelidad
  isFreeReward?: boolean;
};

export type Driver = {
  id: string;
  name: string;
  phone: string;
  vehicle: "moto" | "bicicleta" | "carro";
  zone: string;
  status: "disponible" | "en_ruta" | "desconectado";
  rating: number;
  deliveriesCompleted: number;
  earningsWeek: number;
  affiliationPlan: "gratis_arranque" | "estandar" | "pro";
  joinedAt: string;
};

export type LeadSource = "meta_ads" | "instagram" | "referido" | "organico" | "google";

export type CrmCustomer = {
  id: string;
  name: string;
  phone: string;
  source: LeadSource;
  campaign?: string;
  firstContactAt: string;
  converted: boolean;
  ordersCount: number;
  loyaltyProgress: number; // 0-10
  freeRewardsEarned: number;
  freeRewardsRedeemed: number;
  lastOrderAt?: string;
  lastContactedAt?: string;
  notes?: string;
};

export type LogisticsAssignment = {
  orderId: string;
  driverId?: string;
  zone: string;
  priority: "normal" | "alta";
  assignedAt?: string;
};
