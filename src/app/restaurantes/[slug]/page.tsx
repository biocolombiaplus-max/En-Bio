import { notFound } from "next/navigation";
import { getRestaurantBySlug } from "@/lib/data";
import MenuBrowser from "@/components/MenuBrowser";

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);
  if (!restaurant) notFound();

  return (
    <div>
      <div className={`bg-gradient-to-br p-6 sm:p-10 ${restaurant.cover}`}>
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-2">
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-background/90 text-4xl shadow-xl">
            {restaurant.logo}
          </span>
          <div className="text-white">
            <h1 className="text-2xl font-extrabold sm:text-3xl">{restaurant.name}</h1>
            <p className="mt-1 text-sm text-white/85">{restaurant.category} · {restaurant.zone}</p>
            <p className="text-sm text-white/85">{restaurant.address}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap gap-3 text-sm text-muted">
          <span className="card px-3 py-1.5">⭐ {restaurant.rating} ({restaurant.reviews} reseñas)</span>
          <span className="card px-3 py-1.5">⏱ {restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min</span>
          <span className="card px-3 py-1.5">🕐 {restaurant.openHours}</span>
          {restaurant.freeShippingThreshold && (
            <span className="card px-3 py-1.5 text-success">
              Domicilio gratis desde ${new Intl.NumberFormat("es-CO").format(restaurant.freeShippingThreshold)}
            </span>
          )}
        </div>

        {restaurant.offPeakPromo && (
          <div className="card mt-4 flex items-center gap-3 border-brand-light/40 bg-brand/10 p-4">
            <span className="text-2xl">⏰</span>
            <div>
              <p className="font-semibold text-brand-light">{restaurant.offPeakPromo.label}</p>
              <p className="text-sm text-muted">Válido: {restaurant.offPeakPromo.windows}</p>
            </div>
          </div>
        )}

        <div className="mt-6">
          <MenuBrowser restaurant={restaurant} />
        </div>
      </div>
    </div>
  );
}
