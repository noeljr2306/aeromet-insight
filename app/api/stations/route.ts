import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const stations = await prisma.weatherStation.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return NextResponse.json(stations);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const station = await prisma.weatherStation.create({
    data: body,
  });

  return NextResponse.json(station, { status: 201 });
}
