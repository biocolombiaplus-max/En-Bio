import { NextRequest, NextResponse } from "next/server";
import { updateDriverStatus } from "@/lib/driverStore";
import type { Driver } from "@/lib/types";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const driver = updateDriverStatus(id, body.status as Driver["status"]);
  if (!driver) {
    return NextResponse.json({ error: "Domiciliario no encontrado." }, { status: 404 });
  }
  return NextResponse.json(driver);
}
