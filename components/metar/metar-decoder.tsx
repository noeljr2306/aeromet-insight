"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export default function MetarDecoder() {
  const [metar, setMetar] = useState("");

  const [decoded, setDecoded] = useState<any>();

  async function decode() {
    const response = await fetch("/api/metar/decode", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        metar,
      }),
    });

    const result = await response.json();

    setDecoded(result);
  }

  return (
    <div className="rounded-xl border bg-background p-6">
      <h2 className="mb-5 text-xl font-semibold">Decode METAR</h2>

      <textarea
        value={metar}
        onChange={(e) => setMetar(e.target.value)}
        className="mb-4 min-h-[180px] w-full rounded-lg border p-4 font-mono"
        placeholder="Paste a METAR..."
      />

      <Button onClick={decode}>Decode</Button>

      {decoded && (
        <div className="mt-6 space-y-3 rounded-lg border p-5">
          <div>
            <strong>Station</strong>

            <p>{decoded.station}</p>
          </div>

          <div>
            <strong>Observation Time</strong>

            <p>{decoded.observationTime}</p>
          </div>

          <div>
            <strong>Wind</strong>

            <p>{decoded.wind}</p>
          </div>

          <div>
            <strong>Visibility</strong>

            <p>{decoded.visibility}</p>
          </div>

          <div>
            <strong>Clouds</strong>

            <p>{decoded.clouds}</p>
          </div>

          <div>
            <strong>Temperature</strong>

            <p>{decoded.temperature}</p>
          </div>
          <div>
            <strong>Dew Point</strong>

            <p>{decoded.dewPoint}</p>
          </div>
          <div>
            <strong>Pressure</strong>

            <p>{decoded.pressure}</p>
          </div>

          <div>
            <strong>Trend</strong>

            <p>{decoded.trend}</p>
          </div>
        </div>
      )}
    </div>
  );
}
