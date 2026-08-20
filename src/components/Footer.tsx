import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">
            Mucho más que domicilios, soluciones que te mueven. La plataforma de delivery más completa de Cúcuta.
          </p>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-brand-light">
            Rápido · Seguro · Confiable · Siempre para ti
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Clientes</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/restaurantes" className="hover:text-brand-light">Pedir comida</Link></li>
            <li><Link href="/carrito" className="hover:text-brand-light">Mi carrito</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Aliados</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/domiciliarios" className="hover:text-brand-light">Sé domiciliario</Link></li>
            <li><Link href="/aliados" className="hover:text-brand-light">Registra tu restaurante</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Administración</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/admin" className="hover:text-brand-light">Súper admin</Link></li>
            <li><Link href="/panel/logistica" className="hover:text-brand-light">Logística</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted/70">
        © {new Date().getFullYear()} En-Bio · Cúcuta, Colombia
      </div>
    </footer>
  );
}
