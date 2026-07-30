export function getWeatherStatus(visibility: number, windSpeed: number) {
  if (visibility < 2 || windSpeed > 25) {
    return "danger";
  }

  if (visibility < 5 || windSpeed > 15) {
    return "warning";
  }

  return "normal";
}
