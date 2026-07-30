import { WeatherMap } from "@/components/maps/weather-map";

export default function MapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Weather Map</h1>

        <p className="text-slate-500">Live airport weather monitoring</p>
      </div>

      <WeatherMap />
    </div>
  );
}
