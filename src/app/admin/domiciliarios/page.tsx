"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";
import { formatCOP } from "@/lib/data";
import type { Driver } from "@/lib/types";

const STATUS_LABEL: Record<Driver["status"], string> = {
  disponible: "🟢 Disponible",
  en_ruta: "🟣 En ruta",
  desconectado: "⚪ Desconectado",
};

export default function AdminDomiciliariosPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    fetch("/api/drivers").then((r) => r.json()).then(setDrivers);
  }, []);

  return (
    <AdminShell title="Domiciliarios">
      <div className="card overflow-x-auto p-5">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="pb-2">Nombre</th>
              <th className="pb-2">Zona</th>
              <th className="pb-2">Plan</th>
              <th className="pb-2">Estado</th>
              <th className="pb-2">Entregas</th>
              <th className="pb-2">Ganancias semana</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((d) => (
              <tr key={d.id} className="border-t border-border">
                <td className="py-2 font-medium">{d.name}</td>
                <td className="py-2 text-muted">{d.zone}</td>
                <td className="py-2 text-muted capitalize">{d.affiliationPlan.replace("_", " ")}</td>
                <td className="py-2">{STATUS_LABEL[d.status]}</td>
                <td className="py-2">{d.deliveriesCompleted}</td>
                <td className="py-2">{formatCOP(d.earningsWeek)}</td>
              </tr>
            ))}
            {drivers.length === 0 && (
              <tr><td colSpan={6} className="py-4 text-center text-muted">Cargando domiciliarios...</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
