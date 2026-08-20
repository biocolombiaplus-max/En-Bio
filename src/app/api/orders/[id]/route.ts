import { NextRequest, NextResponse } from "next/server";
import { assignDriver, getOrder, updateOrderStatus } from "@/lib/orderStore";
import type { OrderStatus } from "@/lib/types";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = getOrder(id);
  if (!order) {
    return NextResponse.json({ error: "Pedido no encontrado." }, { status: 404 });
  }
  return NextResponse.json(order);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  let order = getOrder(id);
  if (!order) {
    return NextResponse.json({ error: "Pedido no encontrado." }, { status: 404 });
  }

  if (body.status) {
    order = updateOrderStatus(id, body.status as OrderStatus);
  }
  if (body.driverId) {
    order = assignDriver(id, body.driverId);
  }

  return NextResponse.json(order);
}
