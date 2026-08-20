import DriverApplyForm from "@/components/DriverApplyForm";

const BENEFITS = [
  { icon: "💰", title: "Comisión justa por entrega", text: "Empiezas sin cuota de afiliación con el plan Arranque Gratis. Pagas solo cuando ya estás generando ingresos." },
  { icon: "📅", title: "Pago semanal garantizado", text: "Tus ganancias se consignan cada semana, sin retrasos ni sorpresas." },
  { icon: "🔥", title: "Bonos por hora pico y zona", text: "Gana extra en horas de alta demanda y por cubrir zonas con menos domiciliarios activos." },
  { icon: "🗺️", title: "Ubicación fácil del cliente", text: "La app te muestra la dirección, el punto de referencia y la ruta más corta, sin perder tiempo llamando." },
  { icon: "🎯", title: "Pedidos garantizados", text: "Con promos en horas valle mantenemos pedidos activos todo el día, no solo en las horas pico." },
  { icon: "🤝", title: "Bono por referidos", text: "Invita a otro domiciliario y gana un bono cuando complete sus primeras entregas." },
  { icon: "🛡️", title: "Respaldo en caso de imprevistos", text: "Acompañamiento y apoyo de la empresa ante accidentes o novedades en ruta." },
  { icon: "📈", title: "Sube de nivel", text: "Con más entregas subes a planes con mejores comisiones y prioridad de pedidos." },
];

const PLANS = [
  { name: "Arranque Gratis", price: "$0/mes", detail: "Ideal para empezar. Comisión estándar por entrega, sin cuota fija.", highlight: false },
  { name: "Estándar", price: "Cuota baja/mes", detail: "Menor comisión por entrega + prioridad media en asignación de pedidos.", highlight: true },
  { name: "Pro", price: "Cuota mensual", detail: "La comisión más baja, prioridad alta y acceso a bonos exclusivos por desempeño.", highlight: false },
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
            <a href="#postulate" className="btn-primary mt-6 inline-block px-6 py-3 text-sm">
              Quiero postularme ahora
            </a>
          </div>
          <div id="postulate">
            <DriverApplyForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold">¿Por qué unirte a En-Bio?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.title} className="card p-5">
              <span className="text-2xl">{b.icon}</span>
              <h3 className="mt-3 font-semibold">{b.title}</h3>
              <p className="mt-1 text-sm text-muted">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface/50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold">Planes de afiliación</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Empieza gratis y sube de plan a tu ritmo. A más entregas, menor comisión y más prioridad en la asignación de pedidos.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.name} className={`card p-6 ${p.highlight ? "border-brand-light ring-1 ring-brand-light/50" : ""}`}>
                {p.highlight && <span className="mb-2 inline-block rounded-full bg-brand/20 px-2 py-0.5 text-xs font-semibold text-brand-light">Más popular</span>}
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-1 text-2xl font-extrabold text-brand-light">{p.price}</p>
                <p className="mt-2 text-sm text-muted">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-2xl font-bold">¿Listo para empezar a ganar?</h2>
        <p className="mt-2 text-muted">Postúlate hoy y activa tu cuenta en menos de 24 horas.</p>
        <a href="#postulate" className="btn-primary mt-6 inline-block px-6 py-3 text-sm">
          Postularme por WhatsApp
        </a>
      </section>
    </div>
  );
}
