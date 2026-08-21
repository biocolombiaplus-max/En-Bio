import Image from "next/image";
import type { Restaurant } from "@/lib/types";

// Paleta curada de degradados dentro de la familia de marca — cuando un
// restaurante no tiene logoUrl todavía, se le asigna uno de forma
// determinística (mismo restaurante = siempre el mismo degradado) en vez
// de un color al azar o un emoji flotando en una caja.
const GRADIENTS = [
  "from-violet-600 to-fuchsia-500",
  "from-fuchsia-600 to-rose-500",
  "from-indigo-600 to-violet-500",
  "from-purple-600 to-pink-500",
  "from-violet-700 to-purple-400",
  "from-pink-600 to-violet-500",
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

const STOPWORDS = new Set(["la", "el", "los", "las", "de", "del", "y"]);

function initials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !STOPWORDS.has(w.toLowerCase()));
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function RestaurantMark({
  restaurant,
  size = 56,
  rounded = "rounded-2xl",
  /** Borde sólido para separar el avatar de un fondo del mismo color de marca (ej. cuando flota sobre la portada). Usa `border`, no `ring`, para no chocar con el halo por defecto del componente. */
  haloClassName = "",
}: {
  restaurant: Pick<Restaurant, "id" | "name" | "logoUrl">;
  size?: number;
  rounded?: string;
  haloClassName?: string;
}) {
  if (restaurant.logoUrl) {
    return (
      <span
        className={`relative block shrink-0 overflow-hidden ${rounded} ring-1 ring-white/10 shadow-lg ${haloClassName}`}
        style={{ width: size, height: size }}
      >
        <Image src={restaurant.logoUrl} alt={restaurant.name} fill sizes={`${size}px`} className="object-cover" />
      </span>
    );
  }

  const gradient = GRADIENTS[hashString(restaurant.id) % GRADIENTS.length];

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${rounded} ring-1 ring-white/10 shadow-lg ${haloClassName}`}
      style={{ width: size, height: size }}
    >
      <span className="font-extrabold leading-none text-white" style={{ fontSize: size * 0.36 }}>
        {initials(restaurant.name)}
      </span>
    </span>
  );
}
