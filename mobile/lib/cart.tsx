import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuItem, Restaurant } from "@enbio/shared";

export type CartLine = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
};

type CartState = {
  restaurantId: string | null;
  restaurantName: string | null;
  lines: CartLine[];
};

type CartContextValue = {
  cart: CartState;
  addItem: (restaurant: Restaurant, item: MenuItem) => Promise<{ switchedRestaurant: boolean }>;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const EMPTY_STATE: CartState = { restaurantId: null, restaurantName: null, lines: [] };
const STORAGE_KEY = "enbio_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setCart(JSON.parse(raw));
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  const addItem: CartContextValue["addItem"] = async (restaurant, item) => {
    const switchedRestaurant = Boolean(cart.restaurantId && cart.restaurantId !== restaurant.id);
    setCart((prev) => {
      const base: CartState = switchedRestaurant
        ? { restaurantId: restaurant.id, restaurantName: restaurant.name, lines: [] }
        : { restaurantId: restaurant.id, restaurantName: restaurant.name, lines: prev.lines };

      const existing = base.lines.find((l) => l.menuItemId === item.id);
      const lines = existing
        ? base.lines.map((l) => (l.menuItemId === item.id ? { ...l, quantity: l.quantity + 1 } : l))
        : [...base.lines, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }];

      return { ...base, lines };
    });
    return { switchedRestaurant };
  };

  const removeItem = (menuItemId: string) => {
    setCart((prev) => {
      const lines = prev.lines.filter((l) => l.menuItemId !== menuItemId);
      return lines.length === 0 ? EMPTY_STATE : { ...prev, lines };
    });
  };

  const updateQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) return removeItem(menuItemId);
    setCart((prev) => ({
      ...prev,
      lines: prev.lines.map((l) => (l.menuItemId === menuItemId ? { ...l, quantity } : l)),
    }));
  };

  const clearCart = () => setCart(EMPTY_STATE);

  const { itemCount, subtotal } = useMemo(
    () =>
      cart.lines.reduce(
        (acc, l) => ({ itemCount: acc.itemCount + l.quantity, subtotal: acc.subtotal + l.quantity * l.price }),
        { itemCount: 0, subtotal: 0 }
      ),
    [cart.lines]
  );

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
