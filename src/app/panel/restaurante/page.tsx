"use client";

import { useEffect, useState } from "react";
import { RESTAURANTS, formatCOP } from "@/lib/data";
import type { Order, OrderStatus } from "@/lib/types";

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  recibido: "confirmado",
  confirmado: "preparando",
  preparando: "en_camino",
};

const ACTION_LABEL: Partial<Record<OrderStatus, string>> = {
  recibido: "Confirmar pedido",
  confirmado: "Marcar en preparación",
  preparando: "Marcar listo / en camino",
};

export default function PanelRestaurantePage() {
  const [restaurantId, setRestaurantId] = useState(RESTAURANTS[0].id);
  const [orders, setOrders] = useState<Order[]>([]);
  const restaurant = RESTAURANTS.find((r) => r.id === restaurantId)!;

  async function load() {
    const res = await fetch("/api/orders");
    const all: Order[] = await res.json();
    setOrders(all.filter((o) => o.restaurantId === restaurantId));
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 6000);
    return () => clearInterval(interval);
  }, [restaurantId]);

  async function advance(order: Order) {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    await fetch(`/api/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    load();
  }

  const active = orders.filter((o) => !["entregado", "cancelado"].includes(o.status));
  const revenueTotal = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-light">🏪 Panel del restaurante</p>
          <h1 className="text-2xl font-extrabold">{restaurant.logo} {restaurant.name}</h1>
        </div>
        <select
          value={restaurantId}
          onChange={(e) => setRestaurantId(e.target.value)}
          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none"
        >
          {RESTAURANTS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-4"><p className="text-2xl font-extrabold">{active.length}</p><p className="text-sm text-muted">Pedidos activos</p></div>
        <div className="card p-4"><p className="text-2xl font-extrabold">{orders.length}</p><p className="text-sm text-muted">Pedidos totales (demo)</p></div>
        <div className="card p-4"><p className="text-2xl font-extrabold">{formatCOP(revenueTotal)}</p><p className="text-sm text-muted">Ventas totales (demo)</p></div>
      </div>

      <div className="mt-6 space-y-3">
        <h2 className="font-semibold">Pedidos entrantes</h2>
        {active.length === 0 && <p className="card p-5 text-center text-muted">No hay pedidos activos por ahora.</p>}
        {active.map((o) => (
          <div key={o.id} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold">{o.orderNumber} · {o.customerName}</p>
                <p className="text-sm text-muted">{o.address} {o.addressReference ? `(${o.addressReference})` : ""}</p>
              </div>
              <span className="rounded-full bg-surface-alt px-3 py-1 text-xs capitalize text-brand-light">{o.status.replace("_", " ")}</span>
            </div>
            <ul className="mt-2 text-sm text-muted">
              {o.items.map((i) => <li key={i.menuItemId}>{i.quantity}x {i.name}</li>)}
            </ul>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-semibold">{formatCOP(o.total)}</span>
              {NEXT_STATUS[o.status] && (
                <button onClick={() => advance(o)} className="btn-primary px-4 py-1.5 text-xs">
                  {ACTION_LABEL[o.status]}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {restaurant.offPeakPromo && (
        <div className="card mt-6 p-5">
          <h2 className="font-semibold">Promo de hora valle activa</h2>
          <p className="mt-1 text-sm text-muted">{restaurant.offPeakPromo.label} · {restaurant.offPeakPromo.windows}</p>
        </div>
      )}
    </div>
  );
}
