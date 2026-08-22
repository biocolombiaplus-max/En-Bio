"use client";

import { useState } from "react";
import { COMPANY_WHATSAPP, ZONES } from "@/lib/data";
import type { ZoneName } from "@enbio/pricing";

export default function DriverApplyForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("moto");
  const [zone, setZone] = useState<ZoneName>(ZONES[0]);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    if (!name.trim() || !phone.trim()) {
      setError("Completa tu nombre y número de celular.");
      return;
    }
    setError(null);
    const message = [
      `🏍️ *Quiero ser domiciliario En-Bio*`,
      `Nombre: ${name}`,
      `Celular: ${phone}`,
      `Vehículo: ${vehicle}`,
      `Zona donde vivo/trabajo: ${zone}`,
    ].join("\n");
    window.open(`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="card space-y-3 p-6">
      <h3 className="font-semibold">Postúlate en 1 minuto</h3>
      <input
        placeholder="Nombre completo"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
      />
      <input
        placeholder="Número de celular / WhatsApp"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <select value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none">
          <option value="moto">Moto</option>
          <option value="bicicleta">Bicicleta</option>
          <option value="carro">Carro</option>
        </select>
        <select value={zone} onChange={(e) => setZone(e.target.value as ZoneName)} className="min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none">
          {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <button onClick={handleSubmit} className="btn-primary w-full py-3 text-sm">
        Enviar postulación por WhatsApp 📲
      </button>
    </div>
  );
}
