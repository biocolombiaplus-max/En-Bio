"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";
import { COMPANY_WHATSAPP } from "@/lib/data";
import type { CrmCustomer } from "@/lib/types";

const SOURCE_LABEL: Record<CrmCustomer["source"], string> = {
  meta_ads: "📣 Meta Ads",
  instagram: "📷 Instagram",
  referido: "🤝 Referido",
  organico: "🌿 Orgánico",
  google: "🔍 Google",
};

export default function AdminCrmPage() {
  const [customers, setCustomers] = useState<CrmCustomer[]>([]);

  async function load() {
    const res = await fetch("/api/crm");
    setCustomers(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function markContacted(id: string) {
    await fetch(`/api/crm/${id}/contact`, { method: "POST" });
    load();
  }

  function remarketingLink(customer: CrmCustomer) {
    const msg = `Hola ${customer.name} 👋 Vimos que estabas armando un pedido en En-Bio y no lo terminaste. ¿Te ayudamos a completarlo? Tenemos promos activas hoy 🍽️💜`;
    return `https://wa.me/${customer.phone.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
  }

  const leads = customers.filter((c) => !c.converted);
  const closeToReward = customers.filter((c) => c.converted && c.loyaltyProgress >= 7 && c.loyaltyProgress < 10);
  const rewardsToRedeem = customers.filter((c) => c.freeRewardsEarned > c.freeRewardsRedeemed);

  return (
    <AdminShell title="CRM & Marketing">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-4"><p className="text-2xl font-extrabold">{leads.length}</p><p className="text-sm text-muted">Leads sin convertir</p></div>
        <div className="card p-4"><p className="text-2xl font-extrabold">{closeToReward.length}</p><p className="text-sm text-muted">A punto de su recompensa (7-9/10)</p></div>
        <div className="card p-4"><p className="text-2xl font-extrabold">{rewardsToRedeem.length}</p><p className="text-sm text-muted">Recompensas ganadas sin redimir</p></div>
      </div>

      <div className="card mt-6 p-5">
        <h2 className="font-semibold">Leads de campañas (Meta Ads y otras) sin concretar pedido</h2>
        <p className="mt-1 text-sm text-muted">Envíales un recordatorio directo por WhatsApp para reactivarlos.</p>
        <div className="mt-3 space-y-2">
          {leads.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3">
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-muted">{SOURCE_LABEL[c.source]} {c.campaign ? `· ${c.campaign}` : ""}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={remarketingLink(c)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => markContacted(c.id)}
                  className="btn-primary px-3 py-1.5 text-xs"
                >
                  Recordar por WhatsApp
                </a>
              </div>
            </div>
          ))}
          {leads.length === 0 && <p className="text-sm text-muted">No hay leads pendientes por convertir 🎉</p>}
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h2 className="font-semibold">Progreso de fidelidad (10 pedidos = 1 domicilio gratis)</h2>
        <div className="mt-3 space-y-3">
          {customers.filter((c) => c.converted).map((c) => (
            <div key={c.id}>
              <div className="flex items-center justify-between text-sm">
                <span>{c.name}</span>
                <span className="text-muted">
                  {c.freeRewardsEarned > c.freeRewardsRedeemed ? "🎁 Recompensa disponible" : `${c.loyaltyProgress}/10 pedidos`}
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface-alt">
                <div
                  className="h-full bg-gradient-to-r from-brand to-accent"
                  style={{ width: `${(c.loyaltyProgress / 10) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        Contacto general de campañas: wa.me/{COMPANY_WHATSAPP} (reemplazar por el número oficial de WhatsApp Business).
      </p>
    </AdminShell>
  );
}
