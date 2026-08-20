import Link from "next/link";
import type { Restaurant } from "@/lib/types";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link href={`/restaurantes/${restaurant.slug}`} className="card group overflow-hidden">
      <div className={`flex h-28 items-end bg-gradient-to-br p-4 ${restaurant.cover}`}>
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background/90 text-3xl shadow-lg">
          {restaurant.logo}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold group-hover:text-brand-light">{restaurant.name}</h3>
          <span className="shrink-0 rounded-full bg-surface-alt px-2 py-0.5 text-xs text-muted">
            ⭐ {restaurant.rating}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">{restaurant.category} · {restaurant.zone}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span>⏱ {restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min</span>
          {restaurant.offPeakPromo ? (
            <span className="rounded-full bg-brand/15 px-2 py-1 font-medium text-brand-light">
              {restaurant.offPeakPromo.label}
            </span>
          ) : restaurant.freeShippingThreshold ? (
            <span className="rounded-full bg-success/15 px-2 py-1 font-medium text-success">
              Domicilio gratis desde {new Intl.NumberFormat("es-CO").format(restaurant.freeShippingThreshold)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
