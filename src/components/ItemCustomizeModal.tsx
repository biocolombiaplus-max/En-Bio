"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Sparkles, X } from "lucide-react";
import type { MenuItem, Restaurant } from "@/lib/types";
import { formatCOP } from "@/lib/data";
import { useCart, type ItemCustomization } from "@/components/cart/CartContext";

export function ItemCustomizeModal({
  restaurant,
  item,
  onClose,
}: {
  restaurant: Restaurant;
  item: MenuItem;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [removed, setRemoved] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  const selectedExtras = (item.extras ?? []).filter((e) => extras.includes(e.name));
  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const unitPrice = item.price + extrasTotal;
  const total = unitPrice * quantity;

  function toggleRemoved(name: string) {
    setRemoved((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  }

  function toggleExtra(name: string) {
    setExtras((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  }

  function handleConfirm() {
    const customization: ItemCustomization = {
      removedIngredients: removed.length ? removed : undefined,
      selectedExtras: selectedExtras.length ? selectedExtras : undefined,
      notes: notes.trim() || undefined,
    };
    addItem(restaurant, item, customization, quantity);
    onClose();
  }

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        key="sheet"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed inset-x-0 bottom-0 z-[60] max-h-[88vh] overflow-hidden rounded-t-3xl bg-surface shadow-2xl sm:inset-x-auto sm:left-1/2 sm:bottom-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2 sm:translate-y-1/2 sm:rounded-3xl"
      >
        <div className="flex items-start gap-3 border-b border-border p-5">
          {item.imageUrl ? (
            <span className="relative block h-16 w-16 shrink-0 overflow-hidden rounded-xl">
              <Image src={item.imageUrl} alt={item.name} fill sizes="64px" className="object-cover" />
            </span>
          ) : (
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-surface-alt to-surface text-2xl">
              {item.image}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold">{item.name}</h3>
              <button onClick={onClose} aria-label="Cerrar" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-alt text-muted hover:text-foreground">
                <X size={15} />
              </button>
            </div>
            <p className="mt-0.5 line-clamp-2 text-xs text-muted">{item.description}</p>
            <p className="font-tabular mt-1 text-sm font-semibold text-brand-light">{formatCOP(item.price)}</p>
          </div>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-5">
          {Boolean(item.removableIngredients?.length) && (
            <div className="mb-6">
              <p className="text-sm font-semibold">Personaliza tu plato</p>
              <p className="mt-0.5 text-xs text-muted">¿Alergias o simplemente no te gusta? Quita lo que no quieras.</p>
              <div className="mt-3 space-y-2">
                {item.removableIngredients!.map((ing) => (
                  <label
                    key={ing}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                      removed.includes(ing) ? "border-danger/40 bg-danger/10" : "border-border bg-surface-alt/60"
                    }`}
                  >
                    <span className={removed.includes(ing) ? "text-danger line-through" : ""}>{ing}</span>
                    <input
                      type="checkbox"
                      checked={removed.includes(ing)}
                      onChange={() => toggleRemoved(ing)}
                      className="h-4 w-4 accent-red-600"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {Boolean(item.extras?.length) && (
            <div>
              <p className="flex items-center gap-1.5 text-sm font-semibold">
                <Sparkles size={14} className="text-brand-light" /> Adicionales
              </p>
              <div className="mt-3 space-y-2">
                {item.extras!.map((extra) => (
                  <label
                    key={extra.name}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                      extras.includes(extra.name) ? "border-brand-light/50 bg-brand/10" : "border-border bg-surface-alt/60"
                    }`}
                  >
                    <span>{extra.name}</span>
                    <span className="flex items-center gap-2">
                      <span className="font-tabular text-xs text-muted">+{formatCOP(extra.price)}</span>
                      <input
                        type="checkbox"
                        checked={extras.includes(extra.name)}
                        onChange={() => toggleExtra(extra.name)}
                        className="h-4 w-4 accent-purple-600"
                      />
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <label className="text-sm font-semibold" htmlFor="item-notes">
              Instrucciones especiales
            </label>
            <textarea
              id="item-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: soy alérgico al maní, sin picante, término medio..."
              rows={2}
              maxLength={200}
              className="input-field mt-2 w-full resize-none px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="border-t border-border p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">Cantidad</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="btn-secondary flex h-8 w-8 items-center justify-center"
                aria-label="Quitar una unidad"
              >
                <Minus size={14} />
              </button>
              <span className="font-tabular w-5 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="btn-secondary flex h-8 w-8 items-center justify-center"
                aria-label="Agregar una unidad"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
          <button onClick={handleConfirm} className="btn-glow mt-4 flex w-full items-center justify-center py-3 text-sm">
            Agregar — {formatCOP(total)}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
