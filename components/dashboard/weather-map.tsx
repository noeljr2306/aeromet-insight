"use client";

import dynamic from "next/dynamic";

const WeatherMapClient = dynamic(() => import("./weather-map-client"), {
  ssr: false,
}) as any;

interface Observation {
  id: string;
  station: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
}

interface Props {
  observations: Observation[];
}

export default function WeatherMap({ observations }: Props) {
  return <WeatherMapClient observations={observations} />;
}
