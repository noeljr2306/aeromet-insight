"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ObservationFormData } from "./types";

interface Props {
  form: ObservationFormData;
  update: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AtmosphericSection({ form, update }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Atmospheric Conditions</h2>

        <p className="text-sm text-muted-foreground">
          Enter the current atmospheric readings.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="temperature">Temperature (°C)</Label>

          <Input
            id="temperature"
            name="temperature"
            type="number"
            placeholder="29"
            value={form.temperature}
            onChange={update}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="humidity">Humidity (%)</Label>

          <Input
            id="humidity"
            name="humidity"
            type="number"
            placeholder="72"
            value={form.humidity}
            onChange={update}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pressure">Pressure (hPa)</Label>

          <Input
            id="pressure"
            name="pressure"
            type="number"
            placeholder="1013"
            value={form.pressure}
            onChange={update}
          />
        </div>
      </div>
    </section>
  );
}
