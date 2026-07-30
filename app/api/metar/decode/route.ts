import { NextRequest, NextResponse } from "next/server";

import { decodeMetar } from "@/lib/metar-decoder";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const decoded = decodeMetar(body.metar);

  return NextResponse.json(decoded);
}
