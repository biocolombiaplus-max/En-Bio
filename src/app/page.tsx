"use client";

import Link from "next/link";
import {
  Bike,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  MessageCircle,
  Package,
  Pill,
  Rocket,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import { RESTAURANTS, DRIVERS, ZONES } from "@/lib/data";
import RestaurantCard from "@/components/RestaurantCard";
import { CategoryRail } from "@/components/CategoryRail";
import { PromoBanner, type PromoSlide } from "@/components/PromoBanner";
import { Reveal } from "@/components/Reveal";

const activeDrivers = DRIVERS.filter((d) => d.status !== "desconectado").length;

// Gatillos reales, no inventados: comisión de introducción tal como está
// programada en @enbio/pricing, y conteos reales de la base de datos
// (restaurantes, domiciliarios, zonas) — crecen solos a medida que el
// negocio crece, nunca hay que "actualizar una cifra falsa" a mano.
const PROMO_SLIDES: PromoSlide[] = [
  {
    icon: Rocket,
    title: "Restaurantes nuevos: 5% de comisión de lanzamiento",
    subtitle: "Válido tus primeros 30 días o 40 pedidos — luego baja según tu volumen.",
    href: "/aliados",
    cta: "Registrar restaurante",
  },
  {
    icon: Bike,
    title: `Ya somos ${activeDrivers}+ domiciliarios activos en Cúcuta`,
    subtitle: "Empieza gratis, sin cuota de afiliación, con el plan Arranque.",
    href: "/domiciliarios",
    cta: "Quiero postularme",
  },
  {
    icon: Gift,
    title: "Cada 10 pedidos, el domicilio del siguiente es gratis",
    subtitle: "La fidelidad se acumula sola, sin cupones que buscar.",
    href: "/restaurantes",
    cta: "Pedir ahora",
  },
  {
    icon: Store,
    title: `${RESTAURANTS.length} restaurantes aliados en ${ZONES.length} zonas de Cúcuta`,
    subtitle: "Cero costo de afiliación inicial para restaurantes. Sin letra pequeña.",
    href: "/aliados",
    cta: "Ver ventajas",
  },
];

const SERVICES = [
  { icon: ShoppingBag, label: "Domicilios de comida" },
  { icon: Package, label: "Envíos de paquetes" },
  { icon: Stethoscope, label: "Trámites en EPS" },
  { icon: Pill, label: "Reclamo de medicamentos" },
  { icon: CheckCircle2, label: "Cualquier diligencia" },
];

const HOW_IT_WORKS = [
  { icon: UtensilsCrossed, title: "Elige tu restaurante", text: "Explora la carta interactiva con fotos, precios y promos activas." },
  { icon: ShoppingBag, title: "Arma tu pedido", text: "Agrega productos, ajusta cantidades y confirma en segundos." },
  { icon: MessageCircle, title: "Confirma por WhatsApp", text: "Tu pedido llega directo al restaurante con número de orden, listo para la comanda." },
  { icon: MapPin, title: "Sigue tu domicilio", text: "Mira el estado en tiempo real hasta que el domiciliario llegue a tu puerta." },
];

const DIFFERENTIATORS = [
  { icon: Gift, title: "Fideliza y gana", text: "Después de 10 pedidos, el domicilio del siguiente va totalmente gratis." },
  { icon: Clock, title: "Promos en horas valle", text: "Descuentos automáticos en horarios de baja demanda para que restaurantes y domiciliarios nunca paren." },
  { icon: Sparkles, title: "Cero costo inicial", text: "Los restaurantes se afilian gratis desde el día uno. Sin letra pequeña." },
  { icon: Bike, title: "Rentable para el domiciliario", text: "Comisiones justas, bonos por zona y pagos semanales garantizados." },
];

export default function Home() {
  const featured = RESTAURANTS.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <span className="eyebrow">Cúcuta, Colombia</span>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Mucho más que domicilios, <span className="brand-gradient-text">soluciones que te mueven.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Pide comida de tus restaurantes favoritos, envía paquetes, haz trámites en tu EPS o reclama medicamentos —
            con seguimiento en tiempo real y confirmación directa por WhatsApp.
          </p>

          <form action="/restaurantes" className="mt-7 flex max-w-lg items-center gap-2">
            <div className="input-field flex flex-1 items-center gap-2 px-4 py-3">
              <Search size={18} className="shrink-0 text-muted-2" />
              <input
                name="q"
                placeholder="Busca un restaurante o antojo..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-2"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0 px-5 py-3 text-sm">
              Buscar
            </button>
          </form>

          <div className="mt-8">
            <CategoryRail />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/domiciliarios" className="btn-glow px-5 py-2.5 text-sm">
              Quiero un domicilio
            </Link>
            <Link href="/aliados" className="btn-glow-gold px-5 py-2.5 text-sm">
              Registrar mi restaurante
            </Link>
          </div>

          <div className="mt-8">
            <PromoBanner slides={PROMO_SLIDES} />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 px-4 py-6 sm:px-6">
          {SERVICES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex min-w-[110px] flex-1 flex-col items-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/12 text-brand-light">
                <Icon size={20} strokeWidth={2} />
              </span>
              <span className="text-xs leading-tight text-muted">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold">¿Cómo funciona?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.title} className="card p-5 transition-transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-alt text-brand-light">
                    <step.icon size={19} strokeWidth={2} />
                  </span>
                  <span className="font-tabular text-xs text-muted-2">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-surface/40 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-bold">Restaurantes destacados</h2>
              <Link href="/restaurantes" className="text-sm font-medium text-brand-light hover:underline">
                Ver todos →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold">Lo que nos hace diferentes</h2>
          <p className="mt-2 max-w-2xl text-muted">
            En-Bio no es solo otra app de domicilios: está diseñada para que clientes, restaurantes y domiciliarios ganen todos.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="card p-5 transition-transform hover:-translate-y-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/12 text-brand-light">
                  <d.icon size={19} strokeWidth={2} />
                </span>
                <h3 className="mt-4 font-semibold">{d.title}</h3>
                <p className="mt-1 text-sm text-muted">{d.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="card-elevated flex flex-col items-center gap-4 overflow-hidden bg-gradient-to-br from-brand-dark/70 via-surface to-surface-alt p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="text-xl font-bold">¿Tienes un restaurante en Cúcuta?</h3>
            <p className="mt-1 text-muted">Únete gratis, sin costo de afiliación inicial, y activa promos en tus horas muertas.</p>
          </div>
          <Link href="/aliados" className="btn-primary-gold shrink-0 px-6 py-3 text-sm">
            Quiero ser aliado
          </Link>
        </div>
      </section>
    </div>
  );
}
