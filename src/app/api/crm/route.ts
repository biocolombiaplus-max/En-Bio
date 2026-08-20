import { NextResponse } from "next/server";
import { listCustomers } from "@/lib/crmStore";

export async function GET() {
  return NextResponse.json(listCustomers());
}
