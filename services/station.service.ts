import { prisma } from "@/lib/prisma";

export async function getStations() {
  return prisma.weatherStation.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

export async function getStation(id: string) {
  return prisma.weatherStation.findUnique({
    where: {
      id,
    },
  });
}
