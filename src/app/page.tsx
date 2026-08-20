import Link from "next/link";
import { RESTAURANTS } from "@/lib/data";
import RestaurantCard from "@/components/RestaurantCard";

const HOW_IT_WORKS = [
  { icon: "🍽️", title: "Elige tu restaurante", text: "Explora la carta interactiva con fotos, precios y promos activas." },
  { icon: "🛒", title: "Arma tu pedido", text: "Agrega productos, ajusta cantidades y confirma en segundos." },
  { icon: "💬", title: "Confirma por WhatsApp", text: "Tu pedido llega directo al restaurante con número de orden, listo para la comanda." },
  { icon: "📍", title: "Sigue tu domicilio", text: "Mira el estado en tiempo real hasta que el domiciliario llegue a tu puerta." },
];

const DIFFERENTIATORS = [
  { icon: "🎁", title: "Fideliza y gana", text: "Después de 10 pedidos, el domicilio del siguiente va totalmente gratis." },
  { icon: "⏰", title: "Promos en horas valle", text: "Descuentos automáticos en horarios de baja demanda para que restaurantes y domiciliarios nunca paren." },
  { icon: "💸", title: "Cero costo inicial", text: "Los restaurantes se afilian gratis desde el día uno. Sin letra pequeña." },
  { icon: "🏍️", title: "Rentable para el domiciliario", text: "Comisiones justas, bonos por zona y pagos semanales garantizados." },
];

export default function Home() {
  const featured = RESTAURANTS.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-dark/40 via-background to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full border border-brand-light/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-light">
              Cúcuta, Colombia
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Mucho más que domicilios, <span className="brand-gradient-text">soluciones que te mueven.</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted">
              Pide comida de tus restaurantes favoritos, envía paquetes, haz trámites en tu EPS o reclama medicamentos.
              Todo con seguimiento en tiempo real y confirmación directa por WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/restaurantes" className="btn-primary px-6 py-3 text-sm">
                Pedir ahora 🍔
              </Link>
              <Link href="/domiciliarios" className="btn-secondary px-6 py-3 text-sm">
                Quiero ser domiciliario
              </Link>
              <Link href="/aliados" className="btn-secondary px-6 py-3 text-sm">
                Registrar mi restaurante
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <span>🚀 Rápido</span>
              <span>🛡️ Seguro</span>
              <span>🤝 Confiable</span>
              <span>💜 Siempre para ti</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-3 text-center">
            {[
              ["🛍️", "Domicilios de comida"],
              ["📦", "Envíos de paquetes"],
              ["🏥", "Trámites en EPS"],
              ["💊", "Reclamo de medicamentos"],
              ["✅", "Cualquier diligencia"],
            ].map(([icon, label]) => (
              <div key={label} className="card flex flex-col items-center justify-center gap-2 p-3 py-5">
                <span className="text-2xl">{icon}</span>
                <span className="text-[11px] leading-tight text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold">¿Cómo funciona?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.title} className="card p-5">
              <span className="text-2xl">{step.icon}</span>
              <p className="mt-3 text-sm font-semibold text-brand-light">Paso {i + 1}</p>
              <h3 className="mt-1 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface/50 py-14">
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

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold">Lo que nos hace diferentes</h2>
        <p className="mt-2 max-w-2xl text-muted">
          En-Bio no es solo otra app de domicilios: está diseñada para que clientes, restaurantes y domiciliarios ganen todos.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((d) => (
            <div key={d.title} className="card p-5">
              <span className="text-2xl">{d.icon}</span>
              <h3 className="mt-3 font-semibold">{d.title}</h3>
              <p className="mt-1 text-sm text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="card flex flex-col items-center gap-4 bg-gradient-to-br from-brand-dark/60 via-surface to-surface-alt p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="text-xl font-bold">¿Tienes un restaurante en Cúcuta?</h3>
            <p className="mt-1 text-muted">Únete gratis, sin costo de afiliación inicial, y activa promos en tus horas muertas.</p>
          </div>
          <Link href="/aliados" className="btn-primary shrink-0 px-6 py-3 text-sm">
            Quiero ser aliado
          </Link>
        </div>
      </section>
    </div>
  );
}
