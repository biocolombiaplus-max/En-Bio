"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Flame, Plus } from "lucide-react";
import type { Restaurant } from "@/lib/types";
import { formatCOP } from "@/lib/data";
import { useCart } from "@/components/cart/CartContext";

export default function MenuBrowser({ restaurant }: { restaurant: Restaurant }) {
  const categories = useMemo(
    () => Array.from(new Set(restaurant.menu.map((m) => m.category))),
    [restaurant.menu]
  );
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const { addItem, cart } = useCart();
  const router = useRouter();
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const items = restaurant.menu.filter((m) => m.category === activeCategory);
  const switchingRestaurant = cart.restaurantId && cart.restaurantId !== restaurant.id;

  function handleAdd(itemId: string) {
    const item = restaurant.menu.find((m) => m.id === itemId);
    if (!item) return;
    if (switchingRestaurant) {
      const confirmed = window.confirm(
        `Tu carrito tiene productos de ${cart.restaurantName}. ¿Quieres vaciarlo y empezar un pedido nuevo en ${restaurant.name}?`
      );
      if (!confirmed) return;
    }
    addItem(restaurant, item);
    setJustAdded(itemId);
    setTimeout(() => setJustAdded(null), 900);
  }

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === c ? "bg-brand text-white shadow-[var(--shadow-glow)]" : "bg-surface-alt text-muted hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="card flex items-center gap-3 p-3.5">
            {item.imageUrl ? (
              <span className="relative block h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <Image src={item.imageUrl} alt={item.name} fill sizes="64px" className="object-cover" />
              </span>
            ) : (
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-surface-alt to-surface text-2xl">
                {item.image}
              </span>
            )}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold">
                  {item.name}
                  {item.popular && <Flame size={13} className="ml-1 inline-block fill-warning text-warning" />}
                </h4>
              </div>
              <p className="mt-0.5 line-clamp-1 text-xs text-muted">{item.description}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-tabular text-sm font-semibold text-brand-light">{formatCOP(item.price)}</span>
                <button
                  onClick={() => handleAdd(item.id)}
                  className={`btn-primary flex items-center gap-1 px-3 py-1.5 text-xs ${justAdded === item.id ? "opacity-70" : ""}`}
                >
                  {justAdded === item.id ? "Agregado ✓" : <>
                    <Plus size={13} strokeWidth={2.5} /> Agregar
                  </>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.lines.length > 0 && cart.restaurantId === restaurant.id && (
        <button
          onClick={() => router.push("/carrito")}
          className="btn-primary fixed bottom-5 left-1/2 z-30 -translate-x-1/2 px-6 py-3 text-sm shadow-2xl"
        >
          Ver carrito ({cart.lines.reduce((n, l) => n + l.quantity, 0)}) →
        </button>
      )}
    </div>
  );
}
