"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatCOP } from "@/lib/data";
import { useCart } from "./CartContext";

export function CartDrawer() {
  const { cart, isDrawerOpen, closeDrawer, updateQuantity, removeItem, itemCount, subtotal } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={closeDrawer}
          />
          <motion.aside
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="font-bold">Tu pedido</h2>
                {cart.restaurantName && <p className="text-xs text-muted">{cart.restaurantName}</p>}
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-alt text-muted transition-colors hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>

            {cart.lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-alt text-muted">
                  <ShoppingBag size={24} />
                </span>
                <p className="text-sm text-muted">Aún no has agregado productos.</p>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                  {cart.lines.map((line) => (
                    <div key={line.lineId} className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{line.name}</p>
                        <p className="font-tabular text-xs text-muted">{formatCOP(line.price)} c/u</p>
                        {Boolean(line.removedIngredients?.length) && (
                          <p className="mt-0.5 text-[11px] text-danger">Sin: {line.removedIngredients!.join(", ")}</p>
                        )}
                        {Boolean(line.selectedExtras?.length) && (
                          <p className="mt-0.5 text-[11px] text-brand-light">
                            + {line.selectedExtras!.map((e) => e.name).join(", ")}
                          </p>
                        )}
                        {line.notes && <p className="mt-0.5 text-[11px] italic text-muted-2">&ldquo;{line.notes}&rdquo;</p>}
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          className="btn-secondary flex h-7 w-7 items-center justify-center"
                          onClick={() => updateQuantity(line.lineId, line.quantity - 1)}
                          aria-label="Quitar una unidad"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-tabular w-5 text-center text-sm">{line.quantity}</span>
                        <button
                          className="btn-secondary flex h-7 w-7 items-center justify-center"
                          onClick={() => updateQuantity(line.lineId, line.quantity + 1)}
                          aria-label="Agregar una unidad"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          className="ml-1 text-[11px] text-danger hover:underline"
                          onClick={() => removeItem(line.lineId)}
                        >
                          Quitar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border px-5 py-4">
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>Subtotal ({itemCount} {itemCount === 1 ? "producto" : "productos"})</span>
                    <span className="font-tabular font-semibold text-foreground">{formatCOP(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-2">El domicilio y descuentos se calculan al confirmar.</p>
                  <Link
                    href="/carrito"
                    onClick={closeDrawer}
                    className="btn-primary mt-4 flex w-full items-center justify-center py-3 text-sm"
                  >
                    Ir a confirmar pedido →
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
