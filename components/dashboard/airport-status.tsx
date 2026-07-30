import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface AirportStatusProps {
  status: "normal" | "warning" | "danger";
}

const statusConfig = {
  normal: {
    label: "Normal Operations",
    icon: CheckCircle,
    style: "bg-green-50 text-green-700 border-green-200",
  },

  warning: {
    label: "Monitor Conditions",
    icon: AlertTriangle,
    style: "bg-yellow-50 text-yellow-700 border-yellow-200",
  },

  danger: {
    label: "Operational Risk",
    icon: XCircle,
    style: "bg-red-50 text-red-700 border-red-200",
  },
};

export function AirportStatus({ status }: AirportStatusProps) {
  const config = statusConfig[status];

  const Icon = config.icon;

  return (
    <div className={`rounded-3xl border p-6 ${config.style}`}>
      <div className="flex items-center gap-4">
        <Icon size={40} />

        <div>
          <p className="text-sm">DNAA — Nnamdi Azikiwe International Airport</p>

          <h2 className="text-2xl font-bold">{config.label}</h2>
        </div>
      </div>
    </div>
  );
}
