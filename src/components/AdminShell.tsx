"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const LINKS = [
  { href: "/admin", label: "Resumen", icon: "📊" },
  { href: "/admin/restaurantes", label: "Restaurantes", icon: "🏪" },
  { href: "/admin/domiciliarios", label: "Domiciliarios", icon: "🏍️" },
  { href: "/admin/pedidos", label: "Pedidos", icon: "🧾" },
  { href: "/admin/crm", label: "CRM & Marketing", icon: "🎯" },
];

export default function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-light">
        <span>👑 Súper administrador</span>
      </div>
      <div className="grid gap-6 md:grid-cols-[200px_1fr]">
        <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === link.href ? "bg-brand text-white" : "text-muted hover:bg-surface-alt hover:text-foreground"
              }`}
            >
              {link.icon} {link.label}
            </Link>
          ))}
        </nav>
        <div>
          <h1 className="mb-4 text-2xl font-extrabold">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
