export interface Observation {
  station: string;
  observationTime: Date;

  windDirection: string;
  windSpeed: number;

  visibility: number;

  cloudCover: string;

  temperature: number;
  humidity: number;
  pressure: number;
}

function formatDate(date: Date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hour = String(date.getUTCHours()).padStart(2, "0");
  const minute = String(date.getUTCMinutes()).padStart(2, "0");

  return `${day}${hour}${minute}Z`;
}

function dewPoint(temp: number, humidity: number) {
  return Math.round(temp - (100 - humidity) / 5);
}

export function generateMetar(obs: Observation) {
  const dew = dewPoint(obs.temperature, obs.humidity);

  return [
    obs.station,
    formatDate(obs.observationTime),
    `${obs.windDirection}${String(obs.windSpeed).padStart(2, "0")}KT`,
    `${obs.visibility.toString().padStart(4, "0")}`,
    obs.cloudCover,
    `${Math.round(obs.temperature)}/${dew}`,
    `Q${Math.round(obs.pressure)}`,
    "NOSIG",
  ].join(" ");
}
