"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import "leaflet/dist/leaflet.css";

const airportPosition = [9.0765, 7.3986];

export function WeatherMap() {
  return (
    <div className="h-[500px] overflow-hidden rounded-3xl border">
      <MapContainer
        center={airportPosition}
        zoom={13}
        className="h-full w-full"
      >
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Marker position={airportPosition}>
          <Popup>
            DNAA
            <br />
            Nnamdi Azikiwe International Airport
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
