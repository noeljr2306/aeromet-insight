import { prisma } from "@/lib/prisma";

export async function getLatestObservation() {
  return await prisma.weatherObservation.findFirst({
    orderBy: {
      observationTime: "desc",
    },
  });
}

export async function getRecentObservations(limit = 24) {
  return await prisma.weatherObservation.findMany({
    orderBy: {
      observationTime: "desc",
    },
    take: limit,
  });
}
