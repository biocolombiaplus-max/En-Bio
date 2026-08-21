"use client";

import { Handshake, MessageCircle, Percent, Rocket, Store, TrendingUp, Zap } from "lucide-react";
import RestaurantApplyForm from "@/components/RestaurantApplyForm";
import { PromoBanner, type PromoSlide } from "@/components/PromoBanner";
import { Reveal } from "@/components/Reveal";
import { RESTAURANTS, ZONES } from "@/lib/data";
import { COMMISSION_TIERS, INTRO_COMMISSION_RATE } from "@enbio/pricing";

const lowestTier = COMMISSION_TIERS[0];

const BENEFITS = [
  { icon: Rocket, title: "Cero costo de afiliación", text: "Publica tu carta completa y empieza a recibir pedidos sin pagar nada por adelantado." },
  { icon: Percent, title: "Comisión más baja que la competencia", text: "Empieza con una comisión de arranque reducida y baja aún más según tu volumen de pedidos." },
  { icon: Zap, title: "Activa promos en horas muertas", text: "Tú decides el descuento y el horario. Llenamos tus mesas virtuales cuando menos pedidos tienes." },
  { icon: MessageCircle, title: "Pedidos directo a tu WhatsApp", text: "La comanda llega lista, con número de orden, ítems y datos del cliente. Cero apps nuevas que aprender." },
  { icon: TrendingUp, title: "Panel con tus ventas", text: "Ve tus pedidos, productos más vendidos y horarios de mayor demanda en tiempo real." },
  { icon: Handshake, title: "Soporte cercano", text: "Un equipo local en Cúcuta acompañando tu crecimiento, no un call center genérico." },
];

const STEPS = [
  "Regístrate gratis con el formulario de abajo.",
  "Te ayudamos a montar tu carta con fotos y precios.",
  "Empiezas a recibir pedidos por WhatsApp con número de orden automático.",
  "Revisas tus ventas y activas promos en tus horas de menor demanda.",
];

const PROMO_SLIDES: PromoSlide[] = [
  {
    icon: Rocket,
    title: `Comisión de lanzamiento: ${Math.round(INTRO_COMMISSION_RATE * 100)}% tus primeros 30 días`,
    subtitle: "Frente al 20-30% que cobran históricamente las plataformas tradicionales.",
  },
  {
    icon: Store,
    title: `${RESTAURANTS.length} restaurantes aliados ya están en En-Bio`,
    subtitle: `Cobertura activa en ${ZONES.length} zonas de Cúcuta y creciendo.`,
  },
  {
    icon: Percent,
    title: `Desde ${Math.round(lowestTier.rate * 100)}% de comisión según tu volumen`,
    subtitle: "Entre más pedidos recibes, más baja tu comisión — nunca al revés.",
  },
];

export default function AliadosPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-dark/50 to-background px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-brand-light/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-light">
              Para restaurantes de Cúcuta
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight">
              Vende más, <span className="brand-gradient-text">sin costo inicial.</span>
            </h1>
            <p className="mt-4 text-lg text-muted">
              Únete a En-Bio y llena tus horas muertas con promos automáticas, recibe pedidos directo a tu WhatsApp
              con número de orden y crece con comisiones más bajas que las plataformas tradicionales.
            </p>
            <a href="#registro" className="btn-glow-gold mt-6 inline-block px-6 py-3 text-sm">
              Quiero ser aliado
            </a>

            <div className="mt-8">
              <PromoBanner slides={PROMO_SLIDES} intervalMs={4500} />
            </div>
          </div>
          <div id="registro">
            <RestaurantApplyForm />
          </div>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold">Ventajas de ser aliado En-Bio</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card p-5 transition-transform hover:-translate-y-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/12 text-brand-light">
                  <b.icon size={19} strokeWidth={2} />
                </span>
                <h3 className="mt-3 font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-surface/50 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold">Así de fácil es empezar</h2>
            <ol className="mt-6 space-y-4">
              {STEPS.map((step, i) => (
                <li key={step} className="card flex items-center gap-4 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="text-sm text-muted">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-2xl font-bold">¿Listo para vender más?</h2>
        <p className="mt-2 text-muted">Regístrate hoy y publica tu carta esta misma semana.</p>
        <a href="#registro" className="btn-glow-gold mt-6 inline-block px-6 py-3 text-sm">
          Registrar mi restaurante
        </a>
      </section>
    </div>
  );
}
