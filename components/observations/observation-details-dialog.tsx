"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Thermometer, Droplets, Gauge, Wind, Eye, Cloud } from "lucide-react";

interface Observation {
  id: string;
  station: string;
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDirection: string;
  visibility: number;
  cloudCover: string;
  observationTime: string;
}

interface Props {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  observationId: string | null;
}

export default function ObservationDetailsDialog({
  open,
  onOpenChange,
  observationId,
}: Props) {
  const [observation, setObservation] = useState<Observation | null>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !observationId) return;

    async function fetchObservation() {
      try {
        setLoading(true);

        const response = await fetch(`/api/observations/${observationId}`);

        const data = await response.json();

        setObservation(data);
      } finally {
        setLoading(false);
      }
    }

    fetchObservation();
  }, [open, observationId]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Observation Details</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        ) : observation ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard
              icon={<Cloud />}
              title="Station"
              value={observation.station}
            />

            <InfoCard
              icon={<Thermometer />}
              title="Temperature"
              value={`${observation.temperature}°C`}
            />

            <InfoCard
              icon={<Droplets />}
              title="Humidity"
              value={`${observation.humidity}%`}
            />

            <InfoCard
              icon={<Gauge />}
              title="Pressure"
              value={`${observation.pressure} hPa`}
            />

            <InfoCard
              icon={<Wind />}
              title="Wind"
              value={`${observation.windSpeed} km/h ${observation.windDirection}`}
            />

            <InfoCard
              icon={<Eye />}
              title="Visibility"
              value={`${observation.visibility} km`}
            />

            <InfoCard
              icon={<Cloud />}
              title="Cloud Cover"
              value={observation.cloudCover}
            />

            <InfoCard
              icon={<Cloud />}
              title="Observed"
              value={new Date(observation.observationTime).toLocaleString()}
            />
          </div>
        ) : (
          <p className="text-muted-foreground">No observation found.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

function InfoCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border p-4">
      <div className="rounded-lg bg-muted p-2">{icon}</div>

      <div>
        <p className="text-sm text-muted-foreground">{title}</p>

        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
