import { formatCOP } from "./data";

/**
 * Arma el texto de la comanda que se envía por WhatsApp al restaurante —
 * usado tanto por la web como por la app móvil para que el mensaje se vea
 * idéntico sin importar desde dónde se hizo el pedido.
 */
export function buildOrderWhatsAppMessage(params: {
  orderNumber: string;
  restaurantName: string;
  items: {
    name: string;
    quantity: number;
    price: number;
    removedIngredients?: string[];
    selectedExtras?: { name: string; price: number }[];
    notes?: string;
  }[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  customerName: string;
  address: string;
  addressReference?: string;
  paymentMethod: string;
  isFreeReward?: boolean;
}): string {
  const lines = params.items
    .map((i) => {
      const parts = [`• ${i.quantity}x ${i.name} — ${formatCOP(i.price * i.quantity)}`];
      if (i.removedIngredients?.length) parts.push(`   ❌ Sin: ${i.removedIngredients.join(", ")}`);
      if (i.selectedExtras?.length) parts.push(`   ➕ Con: ${i.selectedExtras.map((e) => e.name).join(", ")}`);
      if (i.notes) parts.push(`   📝 Nota: ${i.notes}`);
      return parts.join("\n");
    })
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

export function whatsAppLink(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
