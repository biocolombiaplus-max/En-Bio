import { ZONES } from "@enbio/pricing";
import type { CrmCustomer, Driver, MenuItem, Restaurant } from "./types";

export { ZONES };

let idCounter = 0;
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}_${idCounter}`;
}

function menu(items: Array<Omit<MenuItem, "id">>): MenuItem[] {
  return items.map((item) => ({ ...item, id: nextId("item") }));
}

// TODO: reemplazar por el número oficial de WhatsApp Business de En-Bio.
export const COMPANY_WHATSAPP = "573001234500";

export const RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    slug: "arepas-la-cucutena",
    name: "Arepas La Cucuteña",
    category: "Comida colombiana",
    zone: "Centro",
    address: "Av. 5 #10-45, Centro",
    whatsapp: "573001112233",
    logo: "🫓",
    cover: "from-purple-700 via-fuchsia-600 to-purple-900",
    rating: 4.8,
    reviews: 612,
    etaMinutes: [20, 35],
    openHours: "7:00 a.m. – 9:00 p.m.",
    offPeakPromo: {
      label: "20% OFF en horario valle",
      discountPercent: 20,
      windows: "2:00 p.m. – 4:30 p.m.",
    },
    freeShippingThreshold: 45000,
    joinedAt: "2025-11-02",
    menu: menu([
      { name: "Arepa de queso", description: "Arepa cucuteña rellena de queso costeño", price: 6000, category: "Arepas", image: "🧀", popular: true },
      {
        name: "Arepa mixta",
        description: "Queso, carne desmechada y salsas de la casa",
        price: 12000,
        category: "Arepas",
        image: "🥙",
        popular: true,
        removableIngredients: ["Salsas", "Queso"],
        extras: [{ name: "Extra carne desmechada", price: 4000 }, { name: "Extra queso", price: 3000 }],
      },
      { name: "Caldo de costilla", description: "Con papa criolla, cilantro y arepa", price: 14000, category: "Sopas", image: "🍲" },
      { name: "Jugo de lulo", description: "Natural en agua o leche", price: 6500, category: "Bebidas", image: "🥤" },
    ]),
  },
  {
    id: "r2",
    slug: "pizza-fronteriza",
    name: "Pizza Fronteriza",
    category: "Pizza",
    zone: "Caobos",
    address: "Cl. 12 #4-20, Caobos",
    whatsapp: "573002223344",
    logo: "🍕",
    cover: "from-fuchsia-700 via-purple-600 to-indigo-800",
    rating: 4.6,
    reviews: 389,
    etaMinutes: [25, 40],
    openHours: "12:00 p.m. – 11:00 p.m.",
    offPeakPromo: {
      label: "2x1 en horas muertas",
      discountPercent: 50,
      windows: "3:00 p.m. – 5:30 p.m. (lun-jue)",
    },
    freeShippingThreshold: 60000,
    joinedAt: "2026-02-18",
    menu: menu([
      {
        name: "Pizza pepperoni personal",
        description: "Masa artesanal, mozzarella y pepperoni",
        price: 22000,
        category: "Pizzas",
        image: "🍕",
        popular: true,
        removableIngredients: ["Orégano", "Pepperoni extra"],
        extras: [{ name: "Extra queso", price: 5000 }, { name: "Borde relleno de queso", price: 7000 }],
      },
      {
        name: "Pizza hawaiana familiar",
        description: "Jamón, piña y mozzarella, 8 porciones",
        price: 48000,
        category: "Pizzas",
        image: "🍍",
        removableIngredients: ["Piña", "Jamón"],
        extras: [{ name: "Extra queso", price: 6000 }, { name: "Borde relleno de queso", price: 8000 }],
      },
      { name: "Alitas BBQ x8", description: "Bañadas en salsa BBQ ahumada", price: 24000, category: "Adicionales", image: "🍗", popular: true },
      { name: "Limonada de coco", description: "Refrescante, hecha al momento", price: 8000, category: "Bebidas", image: "🥥" },
    ]),
  },
  {
    id: "r3",
    slug: "sushi-tachira",
    name: "Sushi Táchira",
    category: "Comida asiática",
    zone: "La Riviera",
    address: "Av. Libertadores #8-33, La Riviera",
    whatsapp: "573003334455",
    logo: "🍣",
    cover: "from-purple-800 via-violet-600 to-fuchsia-700",
    rating: 4.9,
    reviews: 274,
    etaMinutes: [30, 45],
    openHours: "11:30 a.m. – 9:30 p.m.",
    freeShippingThreshold: 70000,
    joinedAt: "2025-08-05",
    menu: menu([
      { name: "Combo California x10", description: "Cangrejo, aguacate y ajonjolí", price: 26000, category: "Sushi rolls", image: "🍣", popular: true },
      { name: "Ramen picante", description: "Caldo casero, huevo y cerdo", price: 21000, category: "Platos calientes", image: "🍜" },
      { name: "Gyozas x6", description: "Empanadillas japonesas al vapor", price: 15000, category: "Entradas", image: "🥟" },
      { name: "Té frío de durazno", description: "Servido con hielo", price: 7000, category: "Bebidas", image: "🍹" },
    ]),
  },
  {
    id: "r4",
    slug: "sanduches-el-fogon",
    name: "Sánduches El Fogón",
    category: "Comida rápida",
    zone: "Quinta Oriental",
    address: "Cl. 15 #9-12, Quinta Oriental",
    whatsapp: "573004445566",
    logo: "🥪",
    cover: "from-violet-700 via-purple-500 to-fuchsia-600",
    rating: 4.5,
    reviews: 501,
    etaMinutes: [15, 30],
    openHours: "5:00 p.m. – 1:00 a.m.",
    offPeakPromo: {
      label: "15% OFF antes de las 6:30 p.m.",
      discountPercent: 15,
      windows: "5:00 p.m. – 6:30 p.m.",
    },
    freeShippingThreshold: 35000,
    joinedAt: "2025-06-22",
    menu: menu([
      {
        name: "Sánduche cubano",
        description: "Cerdo, jamón, queso y pepinillos",
        price: 16000,
        category: "Sánduches",
        image: "🥪",
        popular: true,
        removableIngredients: ["Pepinillos", "Cebolla", "Mostaza", "Cerdo"],
        extras: [{ name: "Extra queso", price: 3000 }, { name: "Extra tocineta", price: 4000 }],
      },
      {
        name: "Perro fronterizo",
        description: "Salchicha, papitas, quesos y salsas",
        price: 11000,
        category: "Perros",
        image: "🌭",
        removableIngredients: ["Cebolla", "Salsa rosada", "Mostaza", "Papitas"],
        extras: [{ name: "Extra queso", price: 2500 }, { name: "Extra salchicha", price: 3500 }],
      },
      {
        name: "Papas con todo",
        description: "Papas criollas, carne, tocineta y quesos",
        price: 18000,
        category: "Para compartir",
        image: "🍟",
        popular: true,
        removableIngredients: ["Tocineta", "Cebolla", "Salsas"],
        extras: [{ name: "Extra carne", price: 5000 }, { name: "Extra queso", price: 3000 }],
      },
      { name: "Malteada de oreo", description: "Cremosa y bien fría", price: 9000, category: "Bebidas", image: "🥤" },
    ]),
  },
  {
    id: "r5",
    slug: "verde-vital",
    name: "Verde Vital",
    category: "Comida saludable",
    zone: "El Contento",
    address: "Cl. 20 #6-08, El Contento",
    whatsapp: "573005556677",
    logo: "🥗",
    cover: "from-purple-600 via-indigo-600 to-violet-800",
    rating: 4.7,
    reviews: 198,
    etaMinutes: [20, 35],
    openHours: "8:00 a.m. – 6:00 p.m.",
    freeShippingThreshold: 50000,
    joinedAt: "2026-07-28",
    menu: menu([
      {
        name: "Bowl proteico de pollo",
        description: "Quinua, pollo a la plancha y vegetales",
        price: 19000,
        category: "Bowls",
        image: "🥗",
        popular: true,
        removableIngredients: ["Cebolla morada", "Tomate", "Vegetales crudos", "Aguacate"],
        extras: [{ name: "Extra pollo", price: 5000 }, { name: "Extra aguacate", price: 3000 }],
      },
      {
        name: "Wrap vegetariano",
        description: "Hummus, vegetales asados y espinaca",
        price: 15000,
        category: "Wraps",
        image: "🌯",
        removableIngredients: ["Hummus", "Cebolla", "Espinaca"],
        extras: [{ name: "Extra hummus", price: 2500 }, { name: "Extra queso vegano", price: 4000 }],
      },
      { name: "Jugo verde detox", description: "Espinaca, manzana verde y apio", price: 8500, category: "Bebidas", image: "🥬" },
    ]),
  },
  {
    id: "r6",
    slug: "postres-de-la-frontera",
    name: "Postres de la Frontera",
    category: "Postres y café",
    zone: "Ceiba",
    address: "Cl. 11 #2-19, Ceiba",
    whatsapp: "573006667788",
    logo: "🍰",
    cover: "from-fuchsia-600 via-purple-700 to-indigo-900",
    rating: 4.9,
    reviews: 342,
    etaMinutes: [20, 30],
    openHours: "1:00 p.m. – 9:00 p.m.",
    offPeakPromo: {
      label: "10% OFF entre semana",
      discountPercent: 10,
      windows: "lunes a jueves, todo el día",
    },
    freeShippingThreshold: 40000,
    joinedAt: "2025-10-11",
    menu: menu([
      { name: "Torta de tres leches", description: "Porción individual", price: 9000, category: "Tortas", image: "🍰", popular: true },
      { name: "Café frío con leche condensada", description: "Estilo cucuteño", price: 7500, category: "Café", image: "☕" },
      { name: "Obleas con arequipe", description: "Clásicas, para compartir", price: 6000, category: "Dulces", image: "🧇" },
    ]),
  },
];

export const DRIVERS: Driver[] = [
  { id: "d1", name: "Jhonatan Pérez", phone: "573101234567", vehicle: "moto", zone: "Centro", status: "en_ruta", rating: 4.9, deliveriesCompleted: 812, earningsWeek: 385000, affiliationPlan: "pro", joinedAt: "2025-11-02" },
  { id: "d2", name: "Laura Contreras", phone: "573109876543", vehicle: "moto", zone: "Caobos", status: "disponible", rating: 4.8, deliveriesCompleted: 540, earningsWeek: 312000, affiliationPlan: "estandar", joinedAt: "2026-01-15" },
  { id: "d3", name: "Miguel Rangel", phone: "573112223344", vehicle: "bicicleta", zone: "La Riviera", status: "disponible", rating: 4.7, deliveriesCompleted: 203, earningsWeek: 178000, affiliationPlan: "gratis_arranque", joinedAt: "2026-06-10" },
  { id: "d4", name: "Yuliana Suárez", phone: "573123334455", vehicle: "moto", zone: "Quinta Oriental", status: "desconectado", rating: 4.9, deliveriesCompleted: 967, earningsWeek: 0, affiliationPlan: "pro", joinedAt: "2025-09-20" },
  { id: "d5", name: "Carlos Duque", phone: "573134445566", vehicle: "moto", zone: "El Contento", status: "en_ruta", rating: 4.6, deliveriesCompleted: 421, earningsWeek: 265000, affiliationPlan: "estandar", joinedAt: "2026-03-01" },
];

export const CRM_CUSTOMERS: CrmCustomer[] = [
  { id: "c1", name: "Andrea Villamizar", phone: "573201112233", source: "meta_ads", campaign: "Antojo de arepa - Meta Ads", firstContactAt: "2026-08-01", converted: true, ordersCount: 7, loyaltyProgress: 7, freeRewardsEarned: 0, freeRewardsRedeemed: 0, lastOrderAt: "2026-08-18" },
  { id: "c2", name: "Julián Osorio", phone: "573202223344", source: "meta_ads", campaign: "Pizza fin de semana - Meta Ads", firstContactAt: "2026-08-05", converted: false, ordersCount: 0, loyaltyProgress: 0, freeRewardsEarned: 0, freeRewardsRedeemed: 0, lastContactedAt: "2026-08-06", notes: "Agregó al carrito y no confirmó por WhatsApp" },
  { id: "c3", name: "Katherine Rolón", phone: "573203334455", source: "instagram", firstContactAt: "2026-07-20", converted: true, ordersCount: 11, loyaltyProgress: 1, freeRewardsEarned: 1, freeRewardsRedeemed: 1, lastOrderAt: "2026-08-19" },
  { id: "c4", name: "Sergio Bautista", phone: "573204445566", source: "meta_ads", campaign: "Sushi antojo - Meta Ads", firstContactAt: "2026-08-12", converted: false, ordersCount: 0, loyaltyProgress: 0, freeRewardsEarned: 0, freeRewardsRedeemed: 0, lastContactedAt: "2026-08-13" },
  { id: "c5", name: "Diana Peñaranda", phone: "573205556677", source: "referido", firstContactAt: "2026-06-15", converted: true, ordersCount: 9, loyaltyProgress: 9, freeRewardsEarned: 0, freeRewardsRedeemed: 0, lastOrderAt: "2026-08-17" },
  { id: "c6", name: "Oscar Mendoza", phone: "573206667788", source: "google", firstContactAt: "2026-08-10", converted: true, ordersCount: 2, loyaltyProgress: 2, freeRewardsEarned: 0, freeRewardsRedeemed: 0, lastOrderAt: "2026-08-15" },
  { id: "c7", name: "Valentina Cáceres", phone: "573207778899", source: "meta_ads", campaign: "Postres antojo - Meta Ads", firstContactAt: "2026-08-14", converted: false, ordersCount: 0, loyaltyProgress: 0, freeRewardsEarned: 0, freeRewardsRedeemed: 0, lastContactedAt: "2026-08-14" },
];

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.slug === slug);
}

export function getMenuItem(restaurant: Restaurant, itemId: string): MenuItem | undefined {
  return restaurant.menu.find((m) => m.id === itemId);
}

export function formatCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}
