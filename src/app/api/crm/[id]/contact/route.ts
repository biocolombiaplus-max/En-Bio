import { NextRequest, NextResponse } from "next/server";
import { markContacted } from "@/lib/crmStore";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = markContacted(id);
  if (!customer) {
    return NextResponse.json({ error: "Cliente no encontrado." }, { status: 404 });
  }
  return NextResponse.json(customer);
}
