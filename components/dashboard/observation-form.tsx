"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  observationSchema,
  ObservationInput,
} from "@/lib/validations/observation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ObservationForm() {
  const { register, handleSubmit, reset } = useForm<ObservationInput>({
    resolver: zodResolver(observationSchema),
  });

  async function onSubmit(data: ObservationInput) {
    await fetch("/api/observations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-5 md:grid-cols-2"
    >
      <div>
        <Label>Station</Label>
        <Input {...register("station")} />
      </div>

      <div>
        <Label>Temperature °C</Label>
        <Input type="number" {...register("temperature")} />
      </div>

      <div>
        <Label>Humidity %</Label>
        <Input type="number" {...register("humidity")} />
      </div>

      <div>
        <Label>Pressure hPa</Label>
        <Input type="number" {...register("pressure")} />
      </div>

      <div>
        <Label>Wind Speed knots</Label>
        <Input type="number" {...register("windSpeed")} />
      </div>

      <div>
        <Label>Wind Direction</Label>
        <Input placeholder="NW" {...register("windDirection")} />
      </div>

      <div>
        <Label>Visibility km</Label>
        <Input type="number" {...register("visibility")} />
      </div>

      <div>
        <Label>Cloud Cover</Label>
        <Input
          placeholder="Few / Scattered / Overcast"
          {...register("cloudCover")}
        />
      </div>

      <Button className="md:col-span-2">Save Observation</Button>
    </form>
  );
}
