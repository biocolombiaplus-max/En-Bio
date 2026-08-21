"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuItem, Restaurant } from "@/lib/types";

export type CartLine = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
};

type CartState = {
  restaurantId: string | null;
  restaurantName: string | null;
  restaurantSlug: string | null;
  lines: CartLine[];
};

type CartContextValue = {
  cart: CartState;
  addItem: (restaurant: Restaurant, item: MenuItem) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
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

  const addItem = (restaurant: Restaurant, item: MenuItem) => {
    // Abrimos el carrito lateral solo en el primer producto de un pedido
    // nuevo (carrito vacío o cambio de restaurante) — confirma al cliente
    // que su pedido empezó, sin interrumpirlo cada vez que agrega algo más.
    const startingNewOrder = cart.lines.length === 0 || cart.restaurantId !== restaurant.id;
    setCart((prev) => {
      const isDifferentRestaurant = prev.restaurantId && prev.restaurantId !== restaurant.id;
      const base: CartState = isDifferentRestaurant
        ? { restaurantId: restaurant.id, restaurantName: restaurant.name, restaurantSlug: restaurant.slug, lines: [] }
        : { restaurantId: restaurant.id, restaurantName: restaurant.name, restaurantSlug: restaurant.slug, lines: prev.lines };

      const existing = base.lines.find((l) => l.menuItemId === item.id);
      const lines = existing
        ? base.lines.map((l) => (l.menuItemId === item.id ? { ...l, quantity: l.quantity + 1 } : l))
        : [...base.lines, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }];

      return { ...base, lines };
    });
    if (startingNewOrder) openDrawer();
  };

  const removeItem = (menuItemId: string) => {
    setCart((prev) => {
      const lines = prev.lines.filter((l) => l.menuItemId !== menuItemId);
      return lines.length === 0 ? EMPTY_STATE : { ...prev, lines };
    });
  };

  const updateQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(menuItemId);
      return;
    }
    setCart((prev) => ({
      ...prev,
      lines: prev.lines.map((l) => (l.menuItemId === menuItemId ? { ...l, quantity } : l)),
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
