import RestaurantApplyForm from "@/components/RestaurantApplyForm";

const BENEFITS = [
  { icon: "🆓", title: "Cero costo de afiliación", text: "Publica tu carta completa y empieza a recibir pedidos sin pagar nada por adelantado." },
  { icon: "📊", title: "Comisión más baja que la competencia", text: "Empieza con una comisión de arranque reducida y baja aún más según tu volumen de pedidos." },
  { icon: "⏰", title: "Activa promos en horas muertas", text: "Tú decides el descuento y el horario. Llenamos tus mesas virtuales cuando menos pedidos tienes." },
  { icon: "💬", title: "Pedidos directo a tu WhatsApp", text: "La comanda llega lista, con número de orden, ítems y datos del cliente. Cero apps nuevas que aprender." },
  { icon: "📈", title: "Panel con tus ventas", text: "Ve tus pedidos, productos más vendidos y horarios de mayor demanda en tiempo real." },
  { icon: "🤝", title: "Soporte cercano", text: "Un equipo local en Cúcuta acompañando tu crecimiento, no un call center genérico." },
];

const STEPS = [
  "Regístrate gratis con el formulario de abajo.",
  "Te ayudamos a montar tu carta con fotos y precios.",
  "Empiezas a recibir pedidos por WhatsApp con número de orden automático.",
  "Revisas tus ventas y activas promos en tus horas de menor demanda.",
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
          </div>
          <RestaurantApplyForm />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold">Ventajas de ser aliado En-Bio</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
}
