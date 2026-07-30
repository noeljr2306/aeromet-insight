import { WeatherObservation } from "@prisma/client";

export interface WeatherAlert {
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
}

export function generateAlerts(
  observation: WeatherObservation,
): WeatherAlert[] {
  const alerts: WeatherAlert[] = [];

  if (observation.temperature >= 40) {
    alerts.push({
      severity: "high",
      title: "Extreme Heat",
      description: "Temperature has exceeded 40°C.",
    });
  }

  if (observation.visibility <= 1) {
    alerts.push({
      severity: "high",
      title: "Low Visibility",
      description: "Visibility below 1 km.",
    });
  }

  if (observation.windSpeed >= 60) {
    alerts.push({
      severity: "medium",
      title: "Strong Wind",
      description: "Wind speed exceeds safe threshold.",
    });
  }

  if (observation.pressure <= 990) {
    alerts.push({
      severity: "medium",
      title: "Low Pressure",
      description: "Atmospheric pressure is unusually low.",
    });
  }

  if (observation.humidity >= 95) {
    alerts.push({
      severity: "low",
      title: "High Humidity",
      description: "Humidity is extremely high.",
    });
  }

  return alerts;
}
