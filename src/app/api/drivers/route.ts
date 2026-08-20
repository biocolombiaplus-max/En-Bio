import { NextResponse } from "next/server";
import { listDrivers } from "@/lib/driverStore";

export async function GET() {
  return NextResponse.json(listDrivers());
}
