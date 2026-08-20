import { NextRequest, NextResponse } from "next/server";
import { createOrder, listOrders } from "@/lib/orderStore";
import { isZoneName } from "@enbio/pricing";
import type { OrderItem } from "@/lib/types";

export async function GET() {
  return NextResponse.json(listOrders());
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const items: OrderItem[] = Array.isArray(body.items) ? body.items : [];
  if (
    !body.restaurantId ||
    !body.customerName ||
    !body.customerPhone ||
    !body.address ||
    !isZoneName(body.customerZone ?? "") ||
    items.length === 0
  ) {
    return NextResponse.json({ error: "Datos incompletos para crear el pedido." }, { status: 400 });
  }

  try {
    const order = createOrder({
      restaurantId: body.restaurantId,
      items,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      address: body.address,
      addressReference: body.addressReference,
      customerZone: body.customerZone,
      paymentMethod: body.paymentMethod ?? "efectivo",
      applyOffPeak: Boolean(body.applyOffPeak),
    });

    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Restaurante no encontrado." }, { status: 404 });
  }
}
