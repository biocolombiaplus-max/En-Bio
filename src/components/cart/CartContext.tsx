"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuItem, MenuItemExtra, Restaurant } from "@/lib/types";

export type ItemCustomization = {
  removedIngredients?: string[];
  selectedExtras?: MenuItemExtra[];
  notes?: string;
};

export type CartLine = {
  lineId: string;
  menuItemId: string;
  name: string;
  /** Precio unitario final: precio base + extras seleccionados. */
  price: number;
  quantity: number;
  notes?: string;
  removedIngredients?: string[];
  selectedExtras?: MenuItemExtra[];
};

type CartState = {
  restaurantId: string | null;
  restaurantName: string | null;
  restaurantSlug: string | null;
  lines: CartLine[];
};

type CartContextValue = {
  cart: CartState;
  addItem: (restaurant: Restaurant, item: MenuItem, customization?: ItemCustomization, quantity?: number) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const EMPTY_STATE: CartState = {
  restaurantId: null,
  restaurantName: null,
  restaurantSlug: null,
  lines: [],
};

const STORAGE_KEY = "enbio_cart_v1";

function customizationKey(c?: ItemCustomization): string {
  return JSON.stringify({
    r: [...(c?.removedIngredients ?? [])].sort(),
    e: [...(c?.selectedExtras ?? [])].map((x) => x.name).sort(),
    n: c?.notes?.trim() ?? "",
  });
}

function makeLineId(): string {
  return `line_${Date.now()}_${Math.round(Math.random() * 100000)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setCart(JSON.parse(raw));
    } catch {
      // ignore malformed local storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  const addItem = (restaurant: Restaurant, item: MenuItem, customization?: ItemCustomization, quantity = 1) => {
    // Abrimos el carrito lateral solo en el primer producto de un pedido
    // nuevo (carrito vacío o cambio de restaurante) — confirma al cliente
    // que su pedido empezó, sin interrumpirlo cada vez que agrega algo más.
    const startingNewOrder = cart.lines.length === 0 || cart.restaurantId !== restaurant.id;
    const extrasTotal = customization?.selectedExtras?.reduce((sum, e) => sum + e.price, 0) ?? 0;
    const unitPrice = item.price + extrasTotal;
    const key = customizationKey(customization);

    setCart((prev) => {
      const isDifferentRestaurant = prev.restaurantId && prev.restaurantId !== restaurant.id;
      const base: CartState = isDifferentRestaurant
        ? { restaurantId: restaurant.id, restaurantName: restaurant.name, restaurantSlug: restaurant.slug, lines: [] }
        : { restaurantId: restaurant.id, restaurantName: restaurant.name, restaurantSlug: restaurant.slug, lines: prev.lines };

      // Solo se fusiona con una línea existente si el producto Y su
      // personalización son idénticos — dos hamburguesas con distintos
      // ingredientes quitados son pedidos distintos, no se pueden sumar.
      const existing = base.lines.find((l) => l.menuItemId === item.id && customizationKey(l) === key);
      const lines = existing
        ? base.lines.map((l) => (l.lineId === existing.lineId ? { ...l, quantity: l.quantity + quantity } : l))
        : [
            ...base.lines,
            {
              lineId: makeLineId(),
              menuItemId: item.id,
              name: item.name,
              price: unitPrice,
              quantity,
              notes: customization?.notes,
              removedIngredients: customization?.removedIngredients,
              selectedExtras: customization?.selectedExtras,
            },
          ];

      return { ...base, lines };
    });
    if (startingNewOrder) openDrawer();
  };

  const removeItem = (lineId: string) => {
    setCart((prev) => {
      const lines = prev.lines.filter((l) => l.lineId !== lineId);
      return lines.length === 0 ? EMPTY_STATE : { ...prev, lines };
    });
  };

  const updateQuantity = (lineId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(lineId);
      return;
    }
    setCart((prev) => ({
      ...prev,
      lines: prev.lines.map((l) => (l.lineId === lineId ? { ...l, quantity } : l)),
    }));
  };

  const clearCart = () => setCart(EMPTY_STATE);

  const { itemCount, subtotal } = useMemo(() => {
    return cart.lines.reduce(
      (acc, l) => ({
        itemCount: acc.itemCount + l.quantity,
        subtotal: acc.subtotal + l.quantity * l.price,
      }),
      { itemCount: 0, subtotal: 0 }
    );
  }, [cart.lines]);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal, isDrawerOpen, openDrawer, closeDrawer }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
