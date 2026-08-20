"use client";

import { useEffect, useState } from "react";
import { formatCOP } from "@/lib/data";
import type { Driver, Order } from "@/lib/types";

export default function PanelDomiciliarioPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [driverId, setDriverId] = useState<string>("");
  const [orders, setOrders] = useState<Order[]>([]);

  async function loadDrivers() {
    const res = await fetch("/api/drivers");
    const data: Driver[] = await res.json();
    setDrivers(data);
    if (!driverId && data[0]) setDriverId(data[0].id);
  }

  async function loadOrders() {
    const res = await fetch("/api/orders");
    setOrders(await res.json());
  }

  useEffect(() => {
    loadDrivers();
    loadOrders();
    const interval = setInterval(loadOrders, 6000);
    return () => clearInterval(interval);
  }, []);

  const driver = drivers.find((d) => d.id === driverId);
  const myOrders = orders.filter((o) => o.driverId === driverId && !["entregado", "cancelado"].includes(o.status));
  const available = orders.filter(
    (o) => !o.driverId && (o.status === "confirmado" || o.status === "preparando") && (!driver || o.zone === driver.zone)
  );

  async function setDriverStatus(status: Driver["status"]) {
    if (!driver) return;
    await fetch(`/api/drivers/${driver.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadDrivers();
  }

  async function takeOrder(orderId: string) {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId }),
    });
    loadOrders();
  }

  async function markDelivered(orderId: string) {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "entregado" }),
    });
    loadOrders();
  }

  function mapsLink(address: string) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address + " Cúcuta")}`;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-light">🏍️ Panel del domiciliario</p>
          <h1 className="text-2xl font-extrabold">{driver ? driver.name : "Cargando..."}</h1>
        </div>
        <select
          value={driverId}
          onChange={(e) => setDriverId(e.target.value)}
          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none"
        >
          {drivers.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      {driver && (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="card p-4"><p className="text-2xl font-extrabold">{formatCOP(driver.earningsWeek)}</p><p className="text-sm text-muted">Ganancias esta semana</p></div>
            <div className="card p-4"><p className="text-2xl font-extrabold">{driver.deliveriesCompleted}</p><p className="text-sm text-muted">Entregas completadas</p></div>
            <div className="card p-4"><p className="text-2xl font-extrabold">⭐ {driver.rating}</p><p className="text-sm text-muted">Calificación</p></div>
          </div>

          <div className="card mt-4 flex flex-wrap items-center justify-between gap-3 p-4">
            <p className="text-sm text-muted">Zona asignada: <span className="text-foreground">{driver.zone}</span></p>
            <div className="flex gap-2">
              <button onClick={() => setDriverStatus("disponible")} className={`btn-secondary px-3 py-1.5 text-xs ${driver.status === "disponible" ? "border-success text-success" : ""}`}>🟢 Disponible</button>
              <button onClick={() => setDriverStatus("en_ruta")} className={`btn-secondary px-3 py-1.5 text-xs ${driver.status === "en_ruta" ? "border-brand-light text-brand-light" : ""}`}>🟣 En ruta</button>
              <button onClick={() => setDriverStatus("desconectado")} className={`btn-secondary px-3 py-1.5 text-xs ${driver.status === "desconectado" ? "border-muted" : ""}`}>⚪ Desconectar</button>
            </div>
          </div>
        </>
      )}

      <div className="mt-6">
        <h2 className="font-semibold">Mis entregas en curso</h2>
        <div className="mt-3 space-y-3">
          {myOrders.map((o) => (
            <div key={o.id} className="card p-4">
              <p className="font-semibold">{o.orderNumber} · {o.restaurantName}</p>
              <p className="text-sm text-muted">Cliente: {o.customerName} · {formatCOP(o.total)}</p>
              <p className="text-sm text-muted">{o.address} {o.addressReference ? `(${o.addressReference})` : ""}</p>
              <div className="mt-2 flex gap-2">
                <a href={mapsLink(o.address)} target="_blank" rel="noopener noreferrer" className="btn-secondary px-3 py-1.5 text-xs">
                  📍 Ubicar dirección
                </a>
                <a href={`https://wa.me/${o.customerPhone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn-secondary px-3 py-1.5 text-xs">
                  💬 Contactar cliente
                </a>
                <button onClick={() => markDelivered(o.id)} className="btn-primary px-3 py-1.5 text-xs">
                  Marcar entregado
                </button>
              </div>
            </div>
          ))}
          {myOrders.length === 0 && <p className="card p-5 text-center text-muted">No tienes entregas activas.</p>}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold">Pedidos disponibles en tu zona</h2>
        <div className="mt-3 space-y-3">
          {available.map((o) => (
            <div key={o.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{o.orderNumber} · {o.restaurantName}</p>
                <p className="text-sm text-muted">{o.zone} · {formatCOP(o.total)}</p>
              </div>
              <button onClick={() => takeOrder(o.id)} className="btn-primary px-4 py-1.5 text-xs">
                Tomar pedido
              </button>
            </div>
          ))}
          {available.length === 0 && <p className="card p-5 text-center text-muted">No hay pedidos disponibles en tu zona ahora mismo.</p>}
        </div>
      </div>
    </div>
  );
}
