import { Wind, Eye, Gauge, Cloud } from "lucide-react";

import { AirportStatus } from "@/components/dashboard/airport-status";

import { AviationCard } from "@/components/dashboard/aviation-card";

export default function OperationsPage() {
  return (
    <div className="space-y-8">
      <AirportStatus status="normal" />

      <div
        className="
grid
gap-5
sm:grid-cols-2
xl:grid-cols-4
"
      >
        <AviationCard title="Surface Wind" value="320° 12KT" icon={<Wind />} />

        <AviationCard title="Visibility" value="10 KM" icon={<Eye />} />

        <AviationCard title="Pressure QNH" value="1013 hPa" icon={<Gauge />} />

        <AviationCard title="Cloud Base" value="3000 FT" icon={<Cloud />} />
      </div>
    </div>
  );
}
