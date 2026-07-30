import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const observation = await prisma.weatherObservation.create({
      data: {
        station: data.station,
        temperature: Number(data.temperature),
        humidity: Number(data.humidity),
        pressure: Number(data.pressure),
        windSpeed: Number(data.windSpeed),
        windDirection: data.windDirection,
        visibility: Number(data.visibility),
        cloudCover: data.cloudCover,
        metar: data.metar ?? null,
        observationTime: new Date(),
      },
    });

    return NextResponse.json(observation, { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save observation." },
      { status: 500 }
    );
  }
}