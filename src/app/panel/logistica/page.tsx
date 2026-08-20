"use client";

import { useEffect, useMemo, useState } from "react";
import { ZONES, formatCOP } from "@/lib/data";
import type { Driver, Order, OrderStatus } from "@/lib/types";

const BOARD_COLUMNS: { status: OrderStatus; label: string }[] = [
  { status: "recibido", label: "Recibidos" },
  { status: "confirmado", label: "Confirmados" },
  { status: "preparando", label: "Preparando" },
  { status: "en_camino", label: "En camino" },
];

export default function PanelLogisticaPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);

  async function load() {
    const [ordersRes, driversRes] = await Promise.all([fetch("/api/orders"), fetch("/api/drivers")]);
    setOrders(await ordersRes.json());
    setDrivers(await driversRes.json());
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 6000);
    return () => clearInterval(interval);
  }, []);

  async function assignDriver(orderId: string, driverId: string) {
    if (!driverId) return;
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId }),
    });
    load();
  }

  const zoneStats = useMemo(
    () =>
      ZONES.map((zone) => ({
        zone,
        pendingOrders: orders.filter((o) => o.zone === zone && !["entregado", "cancelado"].includes(o.status)).length,
        driversAvailable: drivers.filter((d) => d.zone === zone && d.status === "disponible").length,
      })).filter((z) => z.pendingOrders > 0 || z.driversAvailable > 0),
    [orders, drivers]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-light">🧭 Panel de logística</p>
      <h1 className="text-2xl font-extrabold">Tablero operativo en tiempo real</h1>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {zoneStats.map((z) => (
          <div key={z.zone} className="card p-4">
            <p className="font-semibold">{z.zone}</p>
            <p className="mt-1 text-sm text-muted">{z.pendingOrders} pedidos activos · {z.driversAvailable} domiciliarios disponibles</p>
            {z.pendingOrders > z.driversAvailable && (
              <p className="mt-1 text-xs font-medium text-warning">⚠ Puede faltar cobertura</p>
            )}
          </div>
        ))}
        {zoneStats.length === 0 && <p className="text-muted">Sin actividad por zona en este momento.</p>}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        {BOARD_COLUMNS.map((col) => (
          <div key={col.status} className="card min-h-[200px] p-3">
            <h2 className="mb-2 text-sm font-semibold text-muted">{col.label}</h2>
            <div className="space-y-2">
              {orders.filter((o) => o.status === col.status).map((o) => (
                <div key={o.id} className="rounded-lg border border-border bg-surface-alt p-3 text-sm">
                  <p className="font-medium">{o.orderNumber}</p>
                  <p className="text-xs text-muted">{o.restaurantName} · {o.zone}</p>
                  <p className="text-xs text-muted">{formatCOP(o.total)}</p>
                  {!o.driverId && (
                    <select
                      defaultValue=""
                      onChange={(e) => assignDriver(o.id, e.target.value)}
                      className="mt-2 w-full rounded-md border border-border bg-surface px-2 py-1 text-xs outline-none"
                    >
                      <option value="" disabled>Asignar domiciliario</option>
                      {drivers.filter((d) => d.status !== "desconectado").map((d) => (
                        <option key={d.id} value={d.id}>{d.name} ({d.zone})</option>
                      ))}
                    </select>
                  )}
                  {o.driverId && (
                    <p className="mt-2 text-xs text-brand-light">
                      🏍️ {drivers.find((d) => d.id === o.driverId)?.name ?? "Asignado"}
                    </p>
                  )}
                </div>
              ))}
              {orders.filter((o) => o.status === col.status).length === 0 && (
                <p className="text-xs text-muted">Sin pedidos</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
