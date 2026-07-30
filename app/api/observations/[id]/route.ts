import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

interface Context {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: Context) {
  try {
    const { id } = await params;

    const observation = await prisma.weatherObservation.findUnique({
      where: {
        id,
      },
    });

    if (!observation) {
      return NextResponse.json(
        { message: "Observation not found." },
        { status: 404 },
      );
    }

    return NextResponse.json(observation);
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch observation." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: NextRequest, { params }: Context) {
  try {
    const { id } = await params;

    const body = await request.json();

    const observation = await prisma.weatherObservation.update({
      where: {
        id,
      },
      data: body,
    });

    return NextResponse.json(observation);
  } catch {
    return NextResponse.json(
      { message: "Failed to update observation." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest, { params }: Context) {
  try {
    const { id } = await params;

    await prisma.weatherObservation.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Observation deleted successfully.",
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to delete observation." },
      { status: 500 },
    );
  }
}
