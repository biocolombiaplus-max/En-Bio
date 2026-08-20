"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";
import { formatCOP } from "@/lib/data";
import type { Order, OrderStatus, Driver } from "@/lib/types";

const STATUSES: OrderStatus[] = ["recibido", "confirmado", "preparando", "en_camino", "entregado", "cancelado"];

export default function AdminPedidosPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);

  async function load() {
    const [ordersRes, driversRes] = await Promise.all([fetch("/api/orders"), fetch("/api/drivers")]);
    setOrders(await ordersRes.json());
    setDrivers(await driversRes.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: OrderStatus) {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function assignDriver(id: string, driverId: string) {
    if (!driverId) return;
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId }),
    });
    load();
  }

  return (
    <AdminShell title="Pedidos">
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">{o.orderNumber} · {o.restaurantName}</p>
              <p className="text-sm text-muted">{o.customerName} · {o.zone} · {formatCOP(o.total)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={o.status}
                onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                className="rounded-lg border border-border bg-surface px-2 py-1.5 text-sm outline-none"
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
              </select>
              <select
                defaultValue=""
                onChange={(e) => assignDriver(o.id, e.target.value)}
                className="rounded-lg border border-border bg-surface px-2 py-1.5 text-sm outline-none"
              >
                <option value="" disabled>{o.driverId ? drivers.find((d) => d.id === o.driverId)?.name ?? "Asignado" : "Asignar domiciliario"}</option>
                {drivers.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.zone})</option>)}
              </select>
            </div>
          </div>
        ))}
        {orders.length === 0 && <p className="text-center text-muted">Aún no hay pedidos registrados.</p>}
      </div>
    </AdminShell>
  );
}
