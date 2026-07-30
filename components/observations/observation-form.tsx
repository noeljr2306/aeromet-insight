"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { toast } from "sonner";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

import StationSelect from "./station-select";
import AtmosphericSection from "./atmospheric-section";
import WindSection from "./wind-section";
import VisibilitySection from "./visibility-section";

import { ObservationFormData } from "./types";

export default function ObservationForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<ObservationFormData>({
    station: "",
    temperature: "",
    humidity: "",
    pressure: "",
    windSpeed: "",
    windDirection: "",
    visibility: "",
    cloudCover: "",
  });

  function update(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  const setStation = (value: string) => {
    setForm((prev) => ({
      ...prev,
      station: value,
    }));
  };

  const setWindDirection = (value: string | null) => {
    setForm((prev) => ({
      ...prev,
      windDirection: value ?? "",
    }));
  };

  const setCloudCover = (value: string) => {
    setForm((prev) => ({
      ...prev,
      cloudCover: value,
    }));
  };

  async function submit() {
    try {
      setLoading(true);

      const response = await fetch("/api/observations", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          station: form.station,
          temperature: Number(form.temperature),
          humidity: Number(form.humidity),
          pressure: Number(form.pressure),
          windSpeed: Number(form.windSpeed),
          windDirection: form.windDirection,
          visibility: Number(form.visibility),
          cloudCover: form.cloudCover,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save observation");
      }

      toast.success("Observation saved successfully.");

      setForm({
        station: "",
        temperature: "",
        humidity: "",
        pressure: "",
        windSpeed: "",
        windDirection: "",
        visibility: "",
        cloudCover: "",
      });

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.error("Unable to save observation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-6xl">
      <CardHeader>
        <CardTitle>Weather Observation Entry</CardTitle>

        <CardDescription>
          Record a new weather observation for an airport station.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        <StationSelect value={form.station} onChange={setStation} />

        <Separator />

        <AtmosphericSection form={form} update={update} />

        <Separator />

        <WindSection
          form={form}
          update={update}
          setWindDirection={setWindDirection}
        />

        <Separator />

        <VisibilitySection
          form={form}
          update={update}
          setCloudCover={setCloudCover}
        />

        <Button onClick={submit} disabled={loading} className="w-full h-12">
          {loading ? "Submitting..." : "Submit Weather Observation"}
        </Button>
      </CardContent>
    </Card>
  );
}
