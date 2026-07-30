"use client";

import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const weatherIcon = new L.DivIcon({
  html: `
    <div style="
      width:18px;
      height:18px;
      border-radius:50%;
      background:#2563eb;
      border:3px solid white;
      box-shadow:0 0 10px rgba(0,0,0,.35);
    "></div>
  `,
  className: "",
  iconSize: [18, 18],
});

const observations = [
  {
    id: 1,
    station: "Lagos",
    lat: 6.5244,
    lng: 3.3792,
    temperature: 29,
    humidity: 82,
    windSpeed: 15,
  },
  {
    id: 2,
    station: "Abuja",
    lat: 9.0765,
    lng: 7.3986,
    temperature: 27,
    humidity: 72,
    windSpeed: 10,
  },
  {
    id: 3,
    station: "Port Harcourt",
    lat: 4.8156,
    lng: 7.0498,
    temperature: 28,
    humidity: 86,
    windSpeed: 18,
  },
];

export default function WeatherMapClient() {
  return (
    <div className="overflow-hidden rounded-xl border">
      <MapContainer
        center={[9.082, 8.6753]}
        zoom={6}
        style={{
          width: "100%",
          height: "450px",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {observations.map((station) => (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            icon={weatherIcon}
          >
            <Popup>
              <div className="space-y-2">
                <h3 className="font-semibold">{station.station}</h3>

                <p>🌡 {station.temperature}°C</p>

                <p>💧 {station.humidity}%</p>

                <p>💨 {station.windSpeed} km/h</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
