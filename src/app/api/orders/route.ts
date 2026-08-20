import { NextRequest, NextResponse } from "next/server";
import { createOrder, listOrders } from "@/lib/orderStore";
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
    items.length === 0
  ) {
    return NextResponse.json({ error: "Datos incompletos para crear el pedido." }, { status: 400 });
  }

  const order = createOrder({
    restaurantId: body.restaurantId,
    restaurantName: body.restaurantName,
    items,
    customerName: body.customerName,
    customerPhone: body.customerPhone,
    address: body.address,
    addressReference: body.addressReference,
    zone: body.zone ?? "",
    paymentMethod: body.paymentMethod ?? "efectivo",
    freeShippingThreshold: body.freeShippingThreshold,
    offPeakPromo: body.offPeakPromo ?? null,
    applyOffPeak: Boolean(body.applyOffPeak),
  });

  return NextResponse.json(order, { status: 201 });
}
