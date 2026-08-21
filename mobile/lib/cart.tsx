import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuItem, MenuItemExtra, Restaurant } from "@enbio/shared";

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
  lines: CartLine[];
};

type CartContextValue = {
  cart: CartState;
  addItem: (
    restaurant: Restaurant,
    item: MenuItem,
    customization?: ItemCustomization,
    quantity?: number
  ) => Promise<{ switchedRestaurant: boolean }>;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const EMPTY_STATE: CartState = { restaurantId: null, restaurantName: null, lines: [] };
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

  const addItem: CartContextValue["addItem"] = async (restaurant, item, customization, quantity = 1) => {
    const switchedRestaurant = Boolean(cart.restaurantId && cart.restaurantId !== restaurant.id);
    const extrasTotal = customization?.selectedExtras?.reduce((sum, e) => sum + e.price, 0) ?? 0;
    const unitPrice = item.price + extrasTotal;
    const key = customizationKey(customization);

    setCart((prev) => {
      const base: CartState = switchedRestaurant
        ? { restaurantId: restaurant.id, restaurantName: restaurant.name, lines: [] }
        : { restaurantId: restaurant.id, restaurantName: restaurant.name, lines: prev.lines };

      // Solo se fusiona con una línea existente si el producto Y su
      // personalización son idénticos.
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
    return { switchedRestaurant };
  };

  const removeItem = (lineId: string) => {
    setCart((prev) => {
      const lines = prev.lines.filter((l) => l.lineId !== lineId);
      return lines.length === 0 ? EMPTY_STATE : { ...prev, lines };
    });
  };

  const updateQuantity = (lineId: string, quantity: number) => {
    if (quantity <= 0) return removeItem(lineId);
    setCart((prev) => ({
      ...prev,
      lines: prev.lines.map((l) => (l.lineId === lineId ? { ...l, quantity } : l)),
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
