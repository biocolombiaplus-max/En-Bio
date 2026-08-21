"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ShoppingCart } from "lucide-react";
import Logo from "./Logo";
import { useCart } from "./cart/CartContext";

const NAV_LINKS = [
  { href: "/restaurantes", label: "Restaurantes" },
  { href: "/domiciliarios", label: "Para domiciliarios" },
  { href: "/aliados", label: "Para restaurantes" },
];

const PANEL_LINKS = [
  { href: "/admin", label: "Súper administrador" },
  { href: "/panel/restaurante", label: "Panel restaurante" },
  { href: "/panel/domiciliario", label: "Panel domiciliario" },
  { href: "/panel/logistica", label: "Panel logística" },
];

export default function Header() {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  const [panelOpen, setPanelOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brand-light ${
                pathname === link.href ? "text-brand-light" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <button
              onClick={() => setPanelOpen((v) => !v)}
              onBlur={() => setTimeout(() => setPanelOpen(false), 150)}
              className="btn-secondary flex items-center gap-1.5 px-3 py-2 text-sm"
            >
              Panel de acceso <ChevronDown size={14} />
            </button>
            {panelOpen && (
              <div className="card absolute right-0 mt-2 w-56 overflow-hidden p-1 shadow-2xl">
                {PANEL_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface-alt hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
                <p className="px-3 pt-1 pb-2 text-[11px] text-muted/70">Demo sin autenticación real</p>
              </div>
            )}
          </div>

          <button onClick={openDrawer} className="btn-primary relative flex items-center gap-2 px-3 py-2 text-sm">
            <ShoppingCart size={16} /> <span className="hidden sm:inline">Carrito</span>
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>

          <button
            className="btn-secondary px-3 py-2 text-sm md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {[...NAV_LINKS, ...PANEL_LINKS].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface-alt hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
