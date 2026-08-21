import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarClock, Clock, Star, Truck } from "lucide-react";
import { getRestaurantBySlug } from "@/lib/data";
import { RestaurantMark } from "@/components/RestaurantMark";
import MenuBrowser from "@/components/MenuBrowser";

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);
  if (!restaurant) notFound();

  return (
    <div>
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br sm:h-56 ${restaurant.cover}`}>
        {restaurant.coverImageUrl ? (
          <Image src={restaurant.coverImageUrl} alt={restaurant.name} fill sizes="100vw" className="object-cover" priority />
        ) : (
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* relative z-10: el banner de arriba también es `position: relative`
            (lo necesita para su overlay absoluto) — sin esto, por las reglas
            de stacking de CSS un elemento posicionado siempre pinta encima
            de uno estático sin importar el orden en el DOM, y el banner
            taparía la mitad del avatar que se le monta encima. */}
        <div className="relative z-10 -mt-10 flex items-end gap-4 sm:-mt-12">
          <RestaurantMark restaurant={restaurant} size={84} rounded="rounded-2xl" haloClassName="border-4 border-background" />
        </div>

        <div className="mt-3">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{restaurant.name}</h1>
          <p className="mt-1 text-sm text-muted">{restaurant.category} · {restaurant.zone} · {restaurant.address}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
          <span className="card flex items-center gap-1.5 px-3 py-1.5">
            <Star size={14} className="fill-warning text-warning" strokeWidth={0} />
            {restaurant.rating} ({restaurant.reviews} reseñas)
          </span>
          <span className="card flex items-center gap-1.5 px-3 py-1.5">
            <Clock size={14} />
            {restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min
          </span>
          <span className="card flex items-center gap-1.5 px-3 py-1.5">
            <CalendarClock size={14} />
            {restaurant.openHours}
          </span>
          {restaurant.freeShippingThreshold && (
            <span className="card flex items-center gap-1.5 px-3 py-1.5 text-success">
              <Truck size={14} />
              Domicilio gratis desde ${new Intl.NumberFormat("es-CO").format(restaurant.freeShippingThreshold)}
            </span>
          )}
        </div>

        {restaurant.offPeakPromo && (
          <div className="card mt-4 flex items-center gap-3 border-brand-light/40 bg-brand/10 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
              <Clock size={19} strokeWidth={2} />
            </span>
            <div>
              <p className="font-semibold text-brand-light">{restaurant.offPeakPromo.label}</p>
              <p className="text-sm text-muted">Válido: {restaurant.offPeakPromo.windows}</p>
            </div>
          </div>
        )}

        <div className="mt-6 pb-16">
          <MenuBrowser restaurant={restaurant} />
        </div>
      </div>
    </div>
  );
}
