"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Flame, Plus, Sliders, Zap } from "lucide-react";
import type { MenuItem, Restaurant } from "@/lib/types";
import { formatCOP } from "@/lib/data";
import { useCart } from "@/components/cart/CartContext";
import { ItemCustomizeModal } from "@/components/ItemCustomizeModal";

function isCustomizable(item: MenuItem) {
  return Boolean(item.removableIngredients?.length || item.extras?.length);
}

function isOffPeakHour(date = new Date()) {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

export default function MenuBrowser({ restaurant }: { restaurant: Restaurant }) {
  const categories = useMemo(
    () => Array.from(new Set(restaurant.menu.map((m) => m.category))),
    [restaurant.menu]
  );
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const { addItem, cart, openDrawer } = useCart();
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  const items = restaurant.menu.filter((m) => m.category === activeCategory);
  const switchingRestaurant = cart.restaurantId && cart.restaurantId !== restaurant.id;
  const promoActiveNow = Boolean(restaurant.offPeakPromo) && isOffPeakHour();
  const discountPercent = restaurant.offPeakPromo?.discountPercent ?? 0;

  function confirmSwitch() {
    if (!switchingRestaurant) return true;
    return window.confirm(
      `Tu carrito tiene productos de ${cart.restaurantName}. ¿Quieres vaciarlo y empezar un pedido nuevo en ${restaurant.name}?`
    );
  }

  function handleAdd(itemId: string) {
    const item = restaurant.menu.find((m) => m.id === itemId);
    if (!item) return;

    if (isCustomizable(item)) {
      if (!confirmSwitch()) return;
      setCustomizingItem(item);
      return;
    }

    if (!confirmSwitch()) return;
    addItem(restaurant, item);
    setJustAdded(itemId);
    setTimeout(() => setJustAdded(null), 900);
  }

  return (
    <div>
      {promoActiveNow && restaurant.offPeakPromo && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-3 overflow-hidden rounded-2xl p-4 text-white"
          style={{ background: "linear-gradient(110deg, var(--danger), #f97316)" }}
        >
          <motion.span
            animate={{ rotate: [0, -12, 12, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.2 }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20"
          >
            <Zap size={18} strokeWidth={2.5} />
          </motion.span>
          <div>
            <p className="text-sm font-extrabold">¡Promo activa ahora mismo! -{discountPercent}% en toda la carta</p>
            <p className="text-xs text-white/85">Válido: {restaurant.offPeakPromo.windows} — actívala al confirmar tu pedido.</p>
          </div>
        </motion.div>
      )}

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
        {items.map((item) => {
          const discountedPrice = promoActiveNow
            ? Math.round((item.price * (100 - discountPercent)) / 100)
            : null;

          return (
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
                {isCustomizable(item) && (
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-brand-light">
                    <Sliders size={11} /> Personalizable
                  </span>
                )}
                <div className="mt-2 flex items-center justify-between">
                  {discountedPrice !== null ? (
                    <span className="flex items-baseline gap-1.5">
                      <span className="font-tabular text-xs text-muted-2 line-through">{formatCOP(item.price)}</span>
                      <span className="font-tabular text-sm font-extrabold text-danger">{formatCOP(discountedPrice)}</span>
                    </span>
                  ) : (
                    <span className="font-tabular text-sm font-semibold text-brand-light">{formatCOP(item.price)}</span>
                  )}
                  <button
                    onClick={() => handleAdd(item.id)}
                    className={`btn-primary flex items-center gap-1 px-3 py-1.5 text-xs ${justAdded === item.id ? "opacity-70" : ""}`}
                  >
                    {justAdded === item.id ? "Agregado ✓" : isCustomizable(item) ? (
                      <><Sliders size={13} strokeWidth={2.5} /> Personalizar</>
                    ) : (
                      <><Plus size={13} strokeWidth={2.5} /> Agregar</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {cart.lines.length > 0 && cart.restaurantId === restaurant.id && (
        <motion.button
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 22, stiffness: 260 }}
          onClick={openDrawer}
          className="btn-primary fixed bottom-5 left-1/2 z-30 -translate-x-1/2 px-6 py-3 text-sm shadow-2xl"
        >
          Ver pedido ({cart.lines.reduce((n, l) => n + l.quantity, 0)}) →
        </motion.button>
      )}

      {customizingItem && (
        <ItemCustomizeModal restaurant={restaurant} item={customizingItem} onClose={() => setCustomizingItem(null)} />
      )}
    </div>
  );
}
