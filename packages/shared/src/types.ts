import type { ZoneName } from "@enbio/pricing";
import type { DriverPlanId } from "@enbio/pricing";

export type { ZoneName, DriverPlanId };

export type MenuItemExtra = {
  name: string;
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  /** Emoji de respaldo mientras no haya foto real del plato. */
  image: string;
  /** Foto real del plato — cuando está presente, reemplaza el emoji en la UI. */
  imageUrl?: string;
  popular?: boolean;
  /** Ingredientes que el cliente puede pedir sin (alergias, gustos) — ej. ["Pepinillos", "Cebolla"]. */
  removableIngredients?: string[];
  /** Adicionales opcionales con costo extra — ej. { name: "Extra queso", price: 3000 }. */
  extras?: MenuItemExtra[];
};

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  category: string;
  zone: ZoneName;
  address: string;
  whatsapp: string; // formato internacional sin '+', ej: 573001234567
  /** Emoji de respaldo — ya no se usa como ícono principal, solo si tampoco hay monograma útil. */
  logo: string;
  /** Gradiente de Tailwind de respaldo para la portada mientras no haya coverImageUrl. */
  cover: string;
  /** URL del logo real del restaurante. Si no está, se muestra un monograma con degradado de marca. */
  logoUrl?: string;
  /** URL de la foto de portada real (fachada, plato insignia, etc). Si no está, se usa `cover`. */
  coverImageUrl?: string;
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
  /** Fecha ISO en que el restaurante se afilió — usada para la comisión de introducción. */
  joinedAt: string;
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
  /** Precio unitario final: precio base + extras seleccionados. */
  price: number;
  quantity: number;
  notes?: string;
  /** Ingredientes que el cliente pidió quitar en esta línea. */
  removedIngredients?: string[];
  /** Adicionales elegidos en esta línea (ya incluidos en `price`). */
  selectedExtras?: MenuItemExtra[];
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
  zone: ZoneName;
  distanceKm?: number;
  paymentMethod: "efectivo" | "transferencia" | "datafono";
  status: OrderStatus;
  createdAt: string;
  driverId?: string;
  loyaltyOrderIndex?: number; // 1..10, posición dentro del ciclo de fidelidad
  isFreeReward?: boolean;
  /** Ganancia de la empresa en este pedido (comisión + margen logístico), ver @enbio/pricing. */
  companyEarnings?: number;
};

export type Driver = {
  id: string;
  name: string;
  phone: string;
  vehicle: "moto" | "bicicleta" | "carro";
  zone: ZoneName;
  status: "disponible" | "en_ruta" | "desconectado";
  rating: number;
  deliveriesCompleted: number;
  earningsWeek: number;
  affiliationPlan: DriverPlanId;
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
  zone: ZoneName;
  priority: "normal" | "alta";
  assignedAt?: string;
};
