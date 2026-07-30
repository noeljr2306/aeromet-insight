import { prisma } from "@/lib/prisma";
import { generateMetar } from "@/lib/metar";

export async function getLatestMetar() {
  const observation = await prisma.weatherObservation.findFirst({
    orderBy: {
      observationTime: "desc",
    },
  });

  if (!observation) {
    return null;
  }

  return generateMetar(observation);
}
