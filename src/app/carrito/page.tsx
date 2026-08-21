"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartContext";
import { RESTAURANTS, ZONES, formatCOP, buildOrderWhatsAppMessage, whatsAppLink } from "@/lib/data";
import { computeDeliveryFee, distanceBetweenZonesKm, type ZoneName } from "@enbio/pricing";
import { Clock, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";

function isOffPeakHour(date = new Date()) {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

export default function CarritoPage() {
  const { cart, updateQuantity, removeItem, clearCart, subtotal } = useCart();
  const router = useRouter();

  const restaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === cart.restaurantId),
    [cart.restaurantId]
  );

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [addressReference, setAddressReference] = useState("");
  const [zone, setZone] = useState<ZoneName>(ZONES[0]);
  const [paymentMethod, setPaymentMethod] = useState<"efectivo" | "transferencia" | "datafono">("efectivo");
  const [applyOffPeak, setApplyOffPeak] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const distanceKm = restaurant ? distanceBetweenZonesKm(restaurant.zone, zone) : 0;
  const offPeakAvailable = Boolean(restaurant?.offPeakPromo) && isOffPeakHour();
  const freeShipping = restaurant?.freeShippingThreshold && subtotal >= restaurant.freeShippingThreshold;
  const deliveryFeePreview = freeShipping ? 0 : computeDeliveryFee(distanceKm);
  const discountPreview =
    applyOffPeak && restaurant?.offPeakPromo ? Math.round((subtotal * restaurant.offPeakPromo.discountPercent) / 100) : 0;
  const totalPreview = Math.max(subtotal + deliveryFeePreview - discountPreview, 0);

  if (!restaurant || cart.lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-alt text-muted">
          <ShoppingBag size={28} />
        </span>
        <h1 className="mt-4 text-2xl font-bold">Tu carrito está vacío</h1>
        <p className="mt-2 text-muted">Explora los restaurantes aliados y arma tu pedido.</p>
        <Link href="/restaurantes" className="btn-primary mt-6 inline-block px-6 py-3 text-sm">
          Ver restaurantes
        </Link>
      </div>
    );
  }

  async function handleConfirm() {
    setError(null);
    if (!customerName.trim() || !customerPhone.trim() || !address.trim()) {
      setError("Completa tu nombre, teléfono y dirección para confirmar el pedido.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId: restaurant!.id,
          items: cart.lines.map((l) => ({
            menuItemId: l.menuItemId,
            name: l.name,
            price: l.price,
            quantity: l.quantity,
            notes: l.notes,
            removedIngredients: l.removedIngredients,
            selectedExtras: l.selectedExtras,
          })),
          customerName,
          customerPhone,
          address,
          addressReference,
          customerZone: zone,
          paymentMethod,
          applyOffPeak: applyOffPeak && offPeakAvailable,
        }),
      });

      if (!res.ok) throw new Error("No se pudo crear el pedido");
      const order = await res.json();

      const message = buildOrderWhatsAppMessage({
        orderNumber: order.orderNumber,
        restaurantName: restaurant!.name,
        items: order.items,
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        discount: order.discount,
        total: order.total,
        customerName,
        address,
        addressReference,
        paymentMethod,
        isFreeReward: order.isFreeReward,
      });

      const waLink = whatsAppLink(restaurant!.whatsapp, message);
      clearCart();
      window.open(waLink, "_blank", "noopener,noreferrer");
      router.push(`/pedido/${order.id}`);
    } catch {
      setError("Ocurrió un error al confirmar el pedido. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-10 sm:px-6 sm:pb-32">
      <h1 className="text-2xl font-extrabold">Tu carrito</h1>
      <p className="text-sm text-muted">Pedido de {restaurant.name}</p>

      <div className="mt-5 space-y-3">
        {cart.lines.map((line) => (
          <div key={line.lineId} className="card flex items-start justify-between gap-3 p-4">
            <div>
              <p className="font-medium">{line.name}</p>
              <p className="text-sm text-muted">{formatCOP(line.price)} c/u</p>
              {Boolean(line.removedIngredients?.length) && (
                <p className="mt-1 text-xs text-danger">Sin: {line.removedIngredients!.join(", ")}</p>
              )}
              {Boolean(line.selectedExtras?.length) && (
                <p className="mt-1 text-xs text-brand-light">+ {line.selectedExtras!.map((e) => e.name).join(", ")}</p>
              )}
              {line.notes && <p className="mt-1 text-xs italic text-muted-2">&ldquo;{line.notes}&rdquo;</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                className="btn-secondary flex h-8 w-8 items-center justify-center text-sm"
                onClick={() => updateQuantity(line.lineId, line.quantity - 1)}
                aria-label="Quitar una unidad"
              >
                <Minus size={14} />
              </button>
              <span className="font-tabular w-6 text-center">{line.quantity}</span>
              <button
                className="btn-secondary flex h-8 w-8 items-center justify-center text-sm"
                onClick={() => updateQuantity(line.lineId, line.quantity + 1)}
                aria-label="Agregar una unidad"
              >
                <Plus size={14} />
              </button>
              <button
                className="ml-2 text-xs text-danger hover:underline"
                onClick={() => removeItem(line.lineId)}
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
      </div>

      {restaurant.offPeakPromo && (
        <label className={`card mt-4 flex items-center gap-3 p-4 ${offPeakAvailable ? "border-brand-light/50" : "opacity-60"}`}>
          <input
            type="checkbox"
            disabled={!offPeakAvailable}
            checked={applyOffPeak}
            onChange={(e) => setApplyOffPeak(e.target.checked)}
            className="h-4 w-4 accent-purple-600"
          />
          <div className="text-sm">
            <p className="flex items-center gap-1.5 font-medium">
              <Clock size={14} className="text-brand-light" />
              {restaurant.offPeakPromo.label}
            </p>
            <p className="text-muted">
              {offPeakAvailable ? "¡Disponible ahora! Actívala para tu pedido." : `Válido: ${restaurant.offPeakPromo.windows}`}
            </p>
          </div>
        </label>
      )}

      <div className="card mt-6 space-y-4 p-5">
        <h2 className="font-semibold">Datos de entrega</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            placeholder="Nombre completo"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="input-field px-3 py-2 text-sm"
          />
          <input
            placeholder="Teléfono / WhatsApp"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="input-field px-3 py-2 text-sm"
          />
        </div>
        <input
          placeholder="Dirección de entrega"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="input-field w-full px-3 py-2 text-sm"
        />
        <input
          placeholder="Punto de referencia (opcional)"
          value={addressReference}
          onChange={(e) => setAddressReference(e.target.value)}
          className="input-field w-full px-3 py-2 text-sm"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value as ZoneName)}
            className="input-field px-3 py-2 text-sm"
          >
            {ZONES.map((z) => (
              <option key={z} value={z} className="bg-surface">{z}</option>
            ))}
          </select>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
            className="input-field px-3 py-2 text-sm"
          >
            <option value="efectivo" className="bg-surface">Efectivo</option>
            <option value="transferencia" className="bg-surface">Transferencia</option>
            <option value="datafono" className="bg-surface">Datáfono contraentrega</option>
          </select>
        </div>
      </div>

      <div className="card mt-6 space-y-2 p-5 text-sm">
        <div className="flex justify-between"><span className="text-muted">Subtotal</span><span className="font-tabular">{formatCOP(subtotal)}</span></div>
        <div className="flex justify-between">
          <span className="text-muted">Domicilio · ~{distanceKm.toFixed(1)} km</span>
          <span className="font-tabular">{deliveryFeePreview === 0 ? "Gratis" : formatCOP(deliveryFeePreview)}</span>
        </div>
        {discountPreview > 0 && (
          <div className="flex justify-between text-brand-light"><span>Descuento hora valle</span><span className="font-tabular">-{formatCOP(discountPreview)}</span></div>
        )}
        <div className="flex justify-between border-t border-border pt-2 text-base font-bold"><span>Total</span><span className="font-tabular">{formatCOP(totalPreview)}</span></div>
      </div>

      {error && <p className="mt-3 text-sm text-danger">{error}</p>}

      <p className="mt-4 text-center text-xs text-muted">
        Al confirmar, se abrirá WhatsApp con tu comanda y número de orden listo para enviar al restaurante.
      </p>

      {/* Barra fija: el total y el botón de confirmar siempre visibles,
          sin que el cliente tenga que desplazarse hasta el final del
          formulario para completar el pedido — menos fricción, más
          pedidos confirmados. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-3 sm:px-6">
          <div className="shrink-0">
            <p className="text-[11px] text-muted">Total</p>
            <p className="font-tabular text-lg font-extrabold">{formatCOP(totalPreview)}</p>
          </div>
          <button
            onClick={handleConfirm}
            disabled={submitting}
            className="btn-primary flex flex-1 items-center justify-center gap-2 py-3 text-sm disabled:opacity-60"
          >
            {submitting ? "Confirmando..." : <>
              <MessageCircle size={16} /> Confirmar por WhatsApp
            </>}
          </button>
        </div>
      </div>
    </div>
  );
}
