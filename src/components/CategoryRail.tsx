import Link from "next/link";
import { Coffee, Pizza, Salad, Sandwich, Soup, UtensilsCrossed } from "lucide-react";

const CATEGORIES: { label: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number }>; tint: string }[] = [
  { label: "Comida rápida", icon: Sandwich, tint: "from-orange-500 to-amber-500" },
  { label: "Comida colombiana", icon: Soup, tint: "from-emerald-500 to-teal-500" },
  { label: "Pizza", icon: Pizza, tint: "from-red-500 to-rose-500" },
  { label: "Comida asiática", icon: UtensilsCrossed, tint: "from-sky-500 to-blue-500" },
  { label: "Comida saludable", icon: Salad, tint: "from-lime-500 to-green-500" },
  { label: "Postres y café", icon: Coffee, tint: "from-fuchsia-500 to-pink-500" },
];

export function CategoryRail() {
  return (
    <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      {CATEGORIES.map(({ label, icon: Icon, tint }) => (
        <Link
          key={label}
          href={`/restaurantes?categoria=${encodeURIComponent(label)}`}
          className="flex shrink-0 flex-col items-center gap-2 transition-transform hover:-translate-y-0.5"
        >
          <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-lg`}>
            <Icon size={22} strokeWidth={2} />
          </span>
          <span className="max-w-[76px] text-center text-[11px] font-medium leading-tight text-muted">{label}</span>
        </Link>
      ))}
    </div>
  );
}
