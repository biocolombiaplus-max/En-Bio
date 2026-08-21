import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Clock, Star, Truck, Zap } from "lucide-react";
import type { Restaurant } from "@/lib/types";
import { RestaurantMark } from "./RestaurantMark";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <Link
        href={`/restaurantes/${restaurant.slug}`}
        className="card-elevated group block overflow-hidden transition-shadow duration-200 hover:shadow-[var(--shadow-lg)]"
      >
        <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${restaurant.cover}`}>
          {restaurant.coverImageUrl ? (
            <Image
              src={restaurant.coverImageUrl}
              alt={restaurant.name}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover"
            />
          ) : (
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />
          )}

          {restaurant.offPeakPromo && (
            <motion.span
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-danger px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg"
            >
              <Zap size={11} strokeWidth={3} />
              -{restaurant.offPeakPromo.discountPercent}%
            </motion.span>
          )}

          <span className="chip-glass absolute right-2.5 top-2.5 flex items-center gap-1 px-2 py-1 text-xs font-semibold text-white">
            <Star size={12} className="fill-warning text-warning" strokeWidth={0} />
            {restaurant.rating}
          </span>
        </div>

        <div className="px-4 pb-4 pt-0">
          {/* relative z-10: el banner de arriba es `position: relative` para su
              overlay absoluto — sin esto pintaría encima del avatar estático
              que se le monta encima, aunque venga antes en el DOM. */}
          <div className="relative z-10 -mt-6 mb-2.5">
            <RestaurantMark restaurant={restaurant} size={52} rounded="rounded-xl" haloClassName="border-[3px] border-surface" />
          </div>

          <h3 className="truncate font-bold text-foreground group-hover:text-brand-light">{restaurant.name}</h3>
          <p className="mt-0.5 truncate text-sm text-muted">
            {restaurant.category} · {restaurant.zone}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-xs text-muted-2">
              <Clock size={13} />
              {restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min
            </span>

            {restaurant.offPeakPromo ? (
              <span className="truncate text-[11px] font-semibold text-danger">{restaurant.offPeakPromo.label}</span>
            ) : restaurant.freeShippingThreshold ? (
              <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-1 text-[11px] font-semibold text-success">
                <Truck size={11} strokeWidth={2.5} />
                Domicilio gratis
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
