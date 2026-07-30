import { z } from "zod";

export const observationSchema = z.object({
  station: z.string().min(3, "Station is required"),

  temperature: z.number().min(-100).max(60),

  humidity: z.number().min(0).max(100),

  pressure: z.number().min(800).max(1200),

  windSpeed: z.number().min(0),

  windDirection: z.string().min(1),

  visibility: z.number().min(0),

  cloudCover: z.string().min(1),
});

export type ObservationFormValues = z.infer<typeof observationSchema>;
