export interface DecodedMetar {
  station: string;
  observationTime: string;
  wind: string;
  visibility: string;
  clouds: string;
  temperature: string;
  dewPoint: string;
  pressure: string;
  trend: string;
}

function decodeWind(code: string) {
  if (!code.endsWith("KT")) return code;

  const direction = code.substring(0, 3);
  const speed = code.substring(3, 5);

  return `Wind from ${direction}° at ${Number(speed)} knots`;
}

function decodeVisibility(code: string) {
  if (code === "9999") {
    return "Visibility 10 km or more";
  }

  return `${code} metres`;
}

function decodeCloud(code: string) {
  const amount: Record<string, string> = {
    FEW: "Few clouds",
    SCT: "Scattered clouds",
    BKN: "Broken clouds",
    OVC: "Overcast",
    NSC: "No significant cloud",
  };

  const prefix = code.substring(0, 3);
  const altitude = Number(code.substring(3)) * 100;

  if (!amount[prefix]) {
    return code;
  }

  return `${amount[prefix]} at ${altitude.toLocaleString()} ft`;
}

function decodeTemperature(code: string) {
  const [temp, dew] = code.split("/");

  return {
    temperature: `${temp}°C`,
    dewPoint: `${dew}°C`,
  };
}

function decodePressure(code: string) {
  return `${code.replace("Q", "")} hPa`;
}

function decodeTrend(code: string) {
  if (code === "NOSIG") {
    return "No significant weather changes expected";
  }

  return code;
}

export function decodeMetar(metar: string): DecodedMetar {
  const parts = metar.trim().split(/\s+/);

  const temp = decodeTemperature(parts[5] ?? "");

  return {
    station: parts[0] ?? "-",

    observationTime: parts[1] ?? "-",

    wind: decodeWind(parts[2] ?? ""),

    visibility: decodeVisibility(parts[3] ?? ""),

    clouds: decodeCloud(parts[4] ?? ""),

    temperature: temp.temperature,

    dewPoint: temp.dewPoint,

    pressure: decodePressure(parts[6] ?? ""),

    trend: decodeTrend(parts[7] ?? ""),
  };
}
