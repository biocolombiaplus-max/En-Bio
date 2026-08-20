"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";
import { RESTAURANTS, formatCOP } from "@/lib/data";
import type { Order, Driver, CrmCustomer } from "@/lib/types";

export default function AdminHomePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [customers, setCustomers] = useState<CrmCustomer[]>([]);

  useEffect(() => {
    fetch("/api/orders").then((r) => r.json()).then(setOrders);
    fetch("/api/drivers").then((r) => r.json()).then(setDrivers);
    fetch("/api/crm").then((r) => r.json()).then(setCustomers);
  }, []);

  const todayStr = new Date().toDateString();
  const ordersToday = orders.filter((o) => new Date(o.createdAt).toDateString() === todayStr);
  const revenueToday = ordersToday.reduce((sum, o) => sum + o.total, 0);
  const activeDrivers = drivers.filter((d) => d.status !== "desconectado").length;
  const conversionRate = customers.length ? Math.round((customers.filter((c) => c.converted).length / customers.length) * 100) : 0;
  const pendingRewards = customers.filter((c) => c.freeRewardsEarned > c.freeRewardsRedeemed).length;

  const cards = [
    { label: "Pedidos hoy", value: ordersToday.length, icon: "🧾" },
    { label: "Ventas hoy", value: formatCOP(revenueToday), icon: "💵" },
    { label: "Restaurantes aliados", value: RESTAURANTS.length, icon: "🏪" },
    { label: "Domiciliarios activos", value: `${activeDrivers}/${drivers.length}`, icon: "🏍️" },
    { label: "Conversión CRM", value: `${conversionRate}%`, icon: "🎯" },
    { label: "Recompensas por entregar", value: pendingRewards, icon: "🎁" },
  ];

  return (
    <AdminShell title="Resumen general">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <span className="text-2xl">{c.icon}</span>
            <p className="mt-2 text-2xl font-extrabold">{c.value}</p>
            <p className="text-sm text-muted">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="card mt-6 p-5">
        <h2 className="font-semibold">Últimos pedidos</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-2">N° orden</th>
                <th className="pb-2">Restaurante</th>
                <th className="pb-2">Cliente</th>
                <th className="pb-2">Total</th>
                <th className="pb-2">Estado</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="py-2 font-medium">{o.orderNumber}</td>
                  <td className="py-2 text-muted">{o.restaurantName}</td>
                  <td className="py-2 text-muted">{o.customerName}</td>
                  <td className="py-2">{formatCOP(o.total)}</td>
                  <td className="py-2 capitalize text-brand-light">{o.status.replace("_", " ")}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={5} className="py-4 text-center text-muted">Aún no hay pedidos registrados.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
