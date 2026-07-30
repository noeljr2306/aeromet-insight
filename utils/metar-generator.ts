interface MetarData {
  station: string;
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDirection: string;
  visibility: number;
  cloudCover: string;
  observationTime: Date;
}

export function generateMetar(data: MetarData) {
  const time = data.observationTime;

  const day = String(time.getUTCDate()).padStart(2, "0");

  const hour = String(time.getUTCHours()).padStart(2, "0");

  const minute = String(time.getUTCMinutes()).padStart(2, "0");

  const timestamp = `${day}${hour}${minute}Z`;

  const wind = `${data.windDirection}${String(data.windSpeed).padStart(2, "0")}KT`;

  const visibility = data.visibility >= 10 ? "9999" : `${data.visibility}000`;

  const pressure = `Q${data.pressure}`;

  return `${data.station} ${timestamp} ${wind} ${visibility} ${data.cloudCover} ${data.temperature}/22 ${pressure}`;
}
