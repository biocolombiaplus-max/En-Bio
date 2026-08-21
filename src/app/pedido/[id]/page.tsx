"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { Bike, CheckCircle2, ChefHat, Gift, Inbox, PartyPopper, Receipt } from "lucide-react";
import type { Order, OrderStatus } from "@/lib/types";
import { formatCOP } from "@/lib/data";

const STEPS: { status: OrderStatus; label: string; icon: typeof Inbox }[] = [
  { status: "recibido", label: "Recibido", icon: Inbox },
  { status: "confirmado", label: "Confirmado por el restaurante", icon: CheckCircle2 },
  { status: "preparando", label: "Preparando tu pedido", icon: ChefHat },
  { status: "en_camino", label: "En camino", icon: Bike },
  { status: "entregado", label: "Entregado", icon: PartyPopper },
];

export default function PedidoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const res = await fetch(`/api/orders/${id}`, { cache: "no-store" });
      if (!active) return;
      if (res.ok) {
        setOrder(await res.json());
      }
      setLoading(false);
    }
    load();
    const interval = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-xl px-4 py-20 text-center text-muted">Cargando pedido...</div>;
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Pedido no encontrado</h1>
        <Link href="/restaurantes" className="btn-primary mt-6 inline-block px-6 py-3 text-sm">
          Volver a pedir
        </Link>
      </div>
    );
  }

  const currentIndex = order.status === "cancelado" ? -1 : STEPS.findIndex((s) => s.status === order.status);

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <div className="card-elevated p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 text-brand-light">
          <Receipt size={26} />
        </span>
        <h1 className="font-tabular mt-3 text-xl font-extrabold">{order.orderNumber}</h1>
        <p className="text-sm text-muted">{order.restaurantName}</p>
        {order.isFreeReward && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand-light">
            <Gift size={13} /> Domicilio gratis por fidelidad
          </p>
        )}
      </div>

      {order.status === "cancelado" ? (
        <div className="card mt-6 p-6 text-center text-danger">Este pedido fue cancelado.</div>
      ) : (
        <div className="card mt-6 p-6">
          <ol className="space-y-5">
            {STEPS.map((step, i) => {
              const done = i <= currentIndex;
              const Icon = step.icon;
              return (
                <li key={step.status} className="flex items-center gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      done ? "bg-brand text-white shadow-[var(--shadow-glow)]" : "bg-surface-alt text-muted"
                    }`}
                  >
                    <Icon size={17} strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className={`text-sm font-medium ${done ? "text-foreground" : "text-muted"}`}>{step.label}</p>
                    {i === currentIndex && <p className="text-xs text-brand-light">Estado actual</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <div className="card mt-6 space-y-2 p-6 text-sm">
        <h2 className="font-semibold">Resumen</h2>
        {order.items.map((item) => (
          <div key={item.menuItemId} className="flex justify-between text-muted">
            <span>{item.quantity}x {item.name}</span>
            <span className="font-tabular">{formatCOP(item.price * item.quantity)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-border pt-2 font-bold">
          <span>Total</span>
          <span className="font-tabular">{formatCOP(order.total)}</span>
        </div>
        <p className="pt-2 text-xs text-muted">Entrega en: {order.address}</p>
      </div>

      <Link href="/restaurantes" className="btn-secondary mt-6 block w-full py-3 text-center text-sm">
        Hacer otro pedido
      </Link>
    </div>
  );
}
