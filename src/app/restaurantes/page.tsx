"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { RESTAURANTS, ZONES } from "@/lib/data";
import RestaurantCard from "@/components/RestaurantCard";

const CATEGORIES = ["Todas", ...Array.from(new Set(RESTAURANTS.map((r) => r.category)))];

function RestaurantesContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("categoria") ?? "Todas");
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
      <span className="eyebrow">Cúcuta</span>
      <h1 className="mt-1 text-3xl font-extrabold">Restaurantes</h1>
      <p className="mt-1 text-muted">Explora la carta interactiva de cada aliado y arma tu pedido en segundos.</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="input-field flex flex-1 items-center gap-2 px-4 py-2.5">
          <Search size={16} className="shrink-0 text-muted-2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar restaurante o tipo de comida..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-2"
          />
        </div>
        <div className="input-field flex items-center gap-2 px-3 py-2.5">
          <SlidersHorizontal size={15} className="shrink-0 text-muted-2" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-transparent text-sm outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-surface">{c}</option>
            ))}
          </select>
        </div>
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="input-field px-4 py-2.5 text-sm outline-none"
        >
          <option value="Todas" className="bg-surface">Todas las zonas</option>
          {ZONES.map((z) => (
            <option key={z} value={z} className="bg-surface">{z}</option>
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

export default function RestaurantesPage() {
  return (
    <Suspense>
      <RestaurantesContent />
    </Suspense>
  );
}
