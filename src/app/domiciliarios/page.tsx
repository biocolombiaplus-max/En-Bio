"use client";

import { Bike, Gift, MapPin, Shield, Target, TrendingUp, Users, Wallet } from "lucide-react";
import DriverApplyForm from "@/components/DriverApplyForm";
import { PromoBanner, type PromoSlide } from "@/components/PromoBanner";
import { Reveal } from "@/components/Reveal";
import { DRIVERS } from "@/lib/data";
import { DRIVER_PLANS } from "@enbio/pricing";

const activeDrivers = DRIVERS.filter((d) => d.status !== "desconectado").length;

const BENEFITS = [
  { icon: Wallet, title: "Comisión justa por entrega", text: "Empiezas sin cuota de afiliación con el plan Arranque Gratis. Pagas solo cuando ya estás generando ingresos." },
  { icon: TrendingUp, title: "Pago semanal garantizado", text: "Tus ganancias se consignan cada semana, sin retrasos ni sorpresas." },
  { icon: Target, title: "Bonos por hora pico y zona", text: "Gana extra en horas de alta demanda y por cubrir zonas con menos domiciliarios activos." },
  { icon: MapPin, title: "Ubicación fácil del cliente", text: "La app te muestra la dirección, el punto de referencia y la ruta más corta, sin perder tiempo llamando." },
  { icon: Bike, title: "Pedidos garantizados", text: "Con promos en horas valle mantenemos pedidos activos todo el día, no solo en las horas pico." },
  { icon: Users, title: "Bono por referidos", text: "Invita a otro domiciliario y gana un bono cuando complete sus primeras entregas." },
  { icon: Shield, title: "Respaldo en caso de imprevistos", text: "Acompañamiento y apoyo de la empresa ante accidentes o novedades en ruta." },
  { icon: Gift, title: "Sube de nivel", text: "Con más entregas subes a planes con mejores comisiones y prioridad de pedidos." },
];

const PLANS = [
  {
    plan: DRIVER_PLANS.gratis_arranque,
    detail: "Ideal para empezar. Sin cuota fija, sin compromiso.",
    highlight: false,
  },
  {
    plan: DRIVER_PLANS.estandar,
    detail: "Menor comisión por entrega + prioridad media en asignación de pedidos.",
    highlight: true,
  },
  {
    plan: DRIVER_PLANS.pro,
    detail: "La comisión más baja, prioridad alta y acceso a bonos exclusivos por desempeño.",
    highlight: false,
  },
];

const PROMO_SLIDES: PromoSlide[] = [
  {
    icon: Bike,
    title: `Ya somos ${activeDrivers}+ domiciliarios activos en Cúcuta`,
    subtitle: "Únete al equipo que está construyendo el delivery de la ciudad.",
  },
  {
    icon: Wallet,
    title: "Hasta 92% de la tarifa de domicilio es tuya",
    subtitle: "Con el plan Pro. En el plan gratuito ya te llevas el 75% desde el primer día.",
  },
  {
    icon: TrendingUp,
    title: "Pagos cada semana, sin vueltas",
    subtitle: "Tus ganancias se consignan puntual, cada semana, sin excusas.",
  },
];

export default function DomiciliariosPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-dark/50 to-background px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-brand-light/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-light">
              Para domiciliarios de Cúcuta
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight">
              Gana más, con <span className="brand-gradient-text">pedidos garantizados</span> todos los días.
            </h1>
            <p className="mt-4 text-lg text-muted">
              En-Bio nació para que trabajar como domiciliario sea rentable de verdad: comisiones justas, pagos semanales
              y promos que mantienen pedidos activos hasta en las horas muertas.
            </p>
            <a href="#postulate" className="btn-glow mt-6 inline-block px-6 py-3 text-sm">
              Quiero postularme ahora
            </a>

            <div className="mt-8">
              <PromoBanner slides={PROMO_SLIDES} intervalMs={4200} />
            </div>
          </div>
          <div id="postulate">
            <DriverApplyForm />
          </div>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold">¿Por qué unirte a En-Bio?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <h2 className="text-2xl font-bold">Planes de afiliación</h2>
            <p className="mt-2 max-w-2xl text-muted">
              Empieza gratis y sube de plan a tu ritmo. A más entregas, menor comisión y más prioridad en la asignación de pedidos.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {PLANS.map(({ plan, detail, highlight }) => (
                <div
                  key={plan.id}
                  className={`card relative overflow-hidden p-6 transition-transform hover:-translate-y-1 ${highlight ? "border-brand-light ring-1 ring-brand-light/50" : ""}`}
                >
                  {highlight && (
                    <span className="mb-2 inline-block rounded-full bg-brand/20 px-2 py-0.5 text-xs font-semibold text-brand-light">
                      Más popular
                    </span>
                  )}
                  <h3 className="text-lg font-bold">{plan.label}</h3>
                  <p className="mt-1 text-2xl font-extrabold text-brand-light">
                    {plan.monthlyFee === 0 ? "$0/mes" : `$${plan.monthlyFee.toLocaleString("es-CO")}/mes`}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-success">
                    Te llevas el {Math.round((1 - plan.platformShareOfFee) * 100)}% de cada domicilio
                  </p>
                  <p className="mt-2 text-sm text-muted">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-2xl font-bold">¿Listo para empezar a ganar?</h2>
        <p className="mt-2 text-muted">Postúlate hoy y activa tu cuenta en menos de 24 horas.</p>
        <a href="#postulate" className="btn-glow mt-6 inline-block px-6 py-3 text-sm">
          Postularme por WhatsApp
        </a>
      </section>
    </div>
  );
}
