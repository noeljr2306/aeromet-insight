interface WeatherInput {
  visibility: number;
  windSpeed: number;
  temperature: number;
}

export function generateAlerts(weather: WeatherInput) {
  const alerts = [];

  if (weather.visibility < 3) {
    alerts.push({
      type: "visibility",
      severity: "danger",
      message: "Low visibility detected. Airport operations may be affected.",
    });
  }

  if (weather.windSpeed > 25) {
    alerts.push({
      type: "wind",
      severity: "warning",
      message: "Strong wind conditions detected.",
    });
  }

  if (weather.temperature > 40) {
    alerts.push({
      type: "temperature",
      severity: "warning",
      message: "High temperature conditions detected.",
    });
  }

  return alerts;
}
