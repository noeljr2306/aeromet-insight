"use client";

import { AlertTriangle, CircleAlert, CircleCheck } from "lucide-react";

const alerts = [
  {
    id: 1,
    title: "Heavy Rain Warning",
    station: "Lagos",
    severity: "High",
    time: "5 mins ago",
  },
  {
    id: 2,
    title: "Strong Wind Advisory",
    station: "Abuja",
    severity: "Medium",
    time: "18 mins ago",
  },
  {
    id: 3,
    title: "Visibility Restored",
    station: "Port Harcourt",
    severity: "Low",
    time: "42 mins ago",
  },
];

function Badge({ severity }: { severity: string }) {
  if (severity === "High") {
    return (
      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
        High
      </span>
    );
  }

  if (severity === "Medium") {
    return (
      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
        Medium
      </span>
    );
  }

  return (
    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
      Low
    </span>
  );
}

export default function RecentAlerts() {
  return (
    <div className="rounded-xl border bg-background p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent Weather Alerts</h2>

        <AlertTriangle className="h-5 w-5 text-red-500" />
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="rounded-lg border p-4 transition hover:bg-muted/40"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-medium">{alert.title}</h3>

              <Badge severity={alert.severity} />
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{alert.station}</span>

              <span>{alert.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
