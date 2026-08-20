"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartContext";
import { RESTAURANTS, ZONES, formatCOP } from "@/lib/data";

const DELIVERY_FEE = 5000;

function isOffPeakHour(date = new Date()) {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

function buildWhatsAppMessage(params: {
  orderNumber: string;
  restaurantName: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  customerName: string;
  address: string;
  addressReference?: string;
  paymentMethod: string;
  isFreeReward?: boolean;
}) {
  const lines = params.items
    .map((i) => `• ${i.quantity}x ${i.name} — ${formatCOP(i.price * i.quantity)}`)
    .join("\n");

  return [
    `🟣 *En-Bio - Nuevo pedido*`,
    `*N° de orden:* ${params.orderNumber}`,
    `*Restaurante:* ${params.restaurantName}`,
    ``,
    `*Detalle:*`,
    lines,
    ``,
    `Subtotal: ${formatCOP(params.subtotal)}`,
    `Domicilio: ${params.deliveryFee === 0 ? "GRATIS 🎉" : formatCOP(params.deliveryFee)}`,
    params.discount > 0 ? `Descuento aplicado: -${formatCOP(params.discount)}` : null,
    params.isFreeReward ? `🎁 Pedido de fidelidad: ¡domicilio gratis por tus 10 pedidos!` : null,
    `*Total: ${formatCOP(params.total)}*`,
    ``,
    `*Cliente:* ${params.customerName}`,
    `*Dirección:* ${params.address}${params.addressReference ? " (" + params.addressReference + ")" : ""}`,
    `*Pago:* ${params.paymentMethod}`,
    ``,
    `Por favor confirma la disponibilidad y el tiempo estimado. ¡Gracias! 🙌`,
  ]
    .filter(Boolean)
    .join("\n");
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
  const [zone, setZone] = useState(ZONES[0]);
  const [paymentMethod, setPaymentMethod] = useState<"efectivo" | "transferencia" | "datafono">("efectivo");
  const [applyOffPeak, setApplyOffPeak] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const offPeakAvailable = Boolean(restaurant?.offPeakPromo) && isOffPeakHour();
  const freeShipping = restaurant?.freeShippingThreshold && subtotal >= restaurant.freeShippingThreshold;
  const deliveryFeePreview = freeShipping ? 0 : DELIVERY_FEE;
  const discountPreview =
    applyOffPeak && restaurant?.offPeakPromo ? Math.round((subtotal * restaurant.offPeakPromo.discountPercent) / 100) : 0;
  const totalPreview = Math.max(subtotal + deliveryFeePreview - discountPreview, 0);

  if (!restaurant || cart.lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <span className="text-5xl">🛒</span>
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
          restaurantName: restaurant!.name,
          items: cart.lines.map((l) => ({ menuItemId: l.menuItemId, name: l.name, price: l.price, quantity: l.quantity })),
          customerName,
          customerPhone,
          address,
          addressReference,
          zone,
          paymentMethod,
          freeShippingThreshold: restaurant!.freeShippingThreshold,
          offPeakPromo: restaurant!.offPeakPromo ? { discountPercent: restaurant!.offPeakPromo.discountPercent } : null,
          applyOffPeak: applyOffPeak && offPeakAvailable,
        }),
      });

      if (!res.ok) throw new Error("No se pudo crear el pedido");
      const order = await res.json();

      const message = buildWhatsAppMessage({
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

      const waLink = `https://wa.me/${restaurant!.whatsapp}?text=${encodeURIComponent(message)}`;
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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold">Tu carrito</h1>
      <p className="text-sm text-muted">Pedido de {restaurant.name}</p>

      <div className="mt-5 space-y-3">
        {cart.lines.map((line) => (
          <div key={line.menuItemId} className="card flex items-center justify-between gap-3 p-4">
            <div>
              <p className="font-medium">{line.name}</p>
              <p className="text-sm text-muted">{formatCOP(line.price)} c/u</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="btn-secondary h-8 w-8 text-sm"
                onClick={() => updateQuantity(line.menuItemId, line.quantity - 1)}
              >
                −
              </button>
              <span className="w-6 text-center">{line.quantity}</span>
              <button
                className="btn-secondary h-8 w-8 text-sm"
                onClick={() => updateQuantity(line.menuItemId, line.quantity + 1)}
              >
                +
              </button>
              <button
                className="ml-2 text-xs text-danger hover:underline"
                onClick={() => removeItem(line.menuItemId)}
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
            <p className="font-medium">{restaurant.offPeakPromo.label}</p>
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
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
          />
          <input
            placeholder="Teléfono / WhatsApp"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
          />
        </div>
        <input
          placeholder="Dirección de entrega"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
        />
        <input
          placeholder="Punto de referencia (opcional)"
          value={addressReference}
          onChange={(e) => setAddressReference(e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand-light"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none"
          >
            {ZONES.map((z) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none"
          >
            <option value="efectivo">Efectivo</option>
            <option value="transferencia">Transferencia</option>
            <option value="datafono">Datáfono contraentrega</option>
          </select>
        </div>
      </div>

      <div className="card mt-6 space-y-2 p-5 text-sm">
        <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatCOP(subtotal)}</span></div>
        <div className="flex justify-between">
          <span className="text-muted">Domicilio</span>
          <span>{deliveryFeePreview === 0 ? "Gratis 🎉" : formatCOP(deliveryFeePreview)}</span>
        </div>
        {discountPreview > 0 && (
          <div className="flex justify-between text-brand-light"><span>Descuento hora valle</span><span>-{formatCOP(discountPreview)}</span></div>
        )}
        <div className="flex justify-between border-t border-border pt-2 text-base font-bold"><span>Total</span><span>{formatCOP(totalPreview)}</span></div>
      </div>

      {error && <p className="mt-3 text-sm text-danger">{error}</p>}

      <button
        onClick={handleConfirm}
        disabled={submitting}
        className="btn-primary mt-5 w-full py-3 text-sm disabled:opacity-60"
      >
        {submitting ? "Confirmando..." : "Confirmar pedido y enviar por WhatsApp 📲"}
      </button>
      <p className="mt-2 text-center text-xs text-muted">
        Al confirmar, se abrirá WhatsApp con tu comanda y número de orden listo para enviar al restaurante.
      </p>
    </div>
  );
}
