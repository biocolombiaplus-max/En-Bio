"use client";

import { useMemo, useState } from "react";
import { RESTAURANTS, ZONES } from "@/lib/data";
import RestaurantCard from "@/components/RestaurantCard";

const CATEGORIES = ["Todas", ...Array.from(new Set(RESTAURANTS.map((r) => r.category)))];

export default function RestaurantesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [zone, setZone] = useState("Todas");

  const filtered = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      const matchesQuery = r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "Todas" || r.category === category;
      const matchesZone = zone === "Todas" || r.zone === zone;
      return matchesQuery && matchesCategory && matchesZone;
    });
  }, [query, category, zone]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold">Restaurantes en Cúcuta</h1>
      <p className="mt-1 text-muted">Explora la carta interactiva de cada aliado y arma tu pedido en segundos.</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar restaurante o tipo de comida..."
          className="card flex-1 bg-surface px-4 py-2.5 text-sm outline-none placeholder:text-muted/70 focus:border-brand-light"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="card bg-surface px-4 py-2.5 text-sm outline-none"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="card bg-surface px-4 py-2.5 text-sm outline-none"
        >
          <option value="Todas">Todas las zonas</option>
          {ZONES.map((z) => (
            <option key={z} value={z}>{z}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-muted">No encontramos restaurantes con ese filtro.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
}
