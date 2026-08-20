"use client";

import AdminShell from "@/components/AdminShell";
import { RESTAURANTS } from "@/lib/data";

export default function AdminRestaurantesPage() {
  return (
    <AdminShell title="Restaurantes aliados">
      <div className="card overflow-x-auto p-5">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="pb-2">Restaurante</th>
              <th className="pb-2">Categoría</th>
              <th className="pb-2">Zona</th>
              <th className="pb-2">Rating</th>
              <th className="pb-2">Promo hora valle</th>
              <th className="pb-2">Ítems en carta</th>
            </tr>
          </thead>
          <tbody>
            {RESTAURANTS.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <td className="py-2 font-medium">{r.logo} {r.name}</td>
                <td className="py-2 text-muted">{r.category}</td>
                <td className="py-2 text-muted">{r.zone}</td>
                <td className="py-2">⭐ {r.rating}</td>
                <td className="py-2 text-muted">{r.offPeakPromo ? r.offPeakPromo.label : "—"}</td>
                <td className="py-2">{r.menu.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">
        En esta versión los restaurantes se administran desde datos base. El siguiente paso es conectar un formulario de alta/edición con base de datos.
      </p>
    </AdminShell>
  );
}
