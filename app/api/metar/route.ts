import { NextResponse } from "next/server";
import { getLatestMetar } from "@/services/metar.service";

export async function GET() {
  const metar = await getLatestMetar();

  return NextResponse.json({
    metar,
  });
}
