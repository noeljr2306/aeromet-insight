import { prisma } from "@/lib/prisma";

export async function getDashboardData() {
  const [
    latestObservation,
    latestObservations,
    mapObservations,
    totalObservations,
    activeAlerts,
  ] = await Promise.all([
    prisma.weatherObservation.findFirst({
      orderBy: {
        observationTime: "desc",
      },
    }),

    prisma.weatherObservation.findMany({
      take: 5,
      orderBy: {
        observationTime: "desc",
      },
    }),

    prisma.weatherObservation.findMany({
      orderBy: {
        observationTime: "desc",
      },
    }),

    prisma.weatherObservation.count(),

    prisma.weatherAlert.count({
      where: {
        resolved: false,
      },
    }),
  ]);

  return {
    latestObservation,
    latestObservations,
    mapObservations,
    totalObservations,
    activeAlerts,
  };
}
