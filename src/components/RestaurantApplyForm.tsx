"use client";

import { useState } from "react";
import { COMPANY_WHATSAPP, ZONES } from "@/lib/data";
import type { ZoneName } from "@enbio/pricing";

export default function RestaurantApplyForm() {
  const [restaurantName, setRestaurantName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [zone, setZone] = useState<ZoneName>(ZONES[0]);
  const [category, setCategory] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    if (!restaurantName.trim() || !contactName.trim() || !phone.trim()) {
      setError("Completa el nombre del restaurante, tu nombre y celular.");
      return;
    }
    setError(null);
    const message = [
      `🏪 *Quiero afiliar mi restaurante a En-Bio*`,
      `Restaurante: ${restaurantName}`,
      `Tipo de comida: ${category || "No especificado"}`,
      `Contacto: ${contactName}`,
      `Celular: ${phone}`,
      `Zona: ${zone}`,
    ].join("\n");
    window.open(`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="card space-y-3 p-6">
      <h3 className="font-semibold">Regístrate gratis, sin costo inicial</h3>
      <input
        placeholder="Nombre del restaurante"
        value={restaurantName}
        onChange={(e) => setRestaurantName(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
      />
      <input
        placeholder="Tipo de comida (ej: comida rápida, colombiana...)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
      />
      <input
        placeholder="Nombre de quien atiende la solicitud"
        value={contactName}
        onChange={(e) => setContactName(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          placeholder="Celular / WhatsApp"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
        />
        <select value={zone} onChange={(e) => setZone(e.target.value as ZoneName)} className="min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none">
          {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <button onClick={handleSubmit} className="btn-primary-gold w-full py-3 text-sm">
        Enviar solicitud por WhatsApp 📲
      </button>
    </div>
  );
}
