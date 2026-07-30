import { ReactNode } from "react";
import clsx from "clsx";

interface MetricCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  subtitle?: string;
  status?: "success" | "warning" | "danger" | "primary";
}

const statusColors = {
  success: "bg-green-100 text-green-700",
  warning: "bg-yellow-100 text-yellow-700",
  danger: "bg-red-100 text-red-700",
  primary: "bg-blue-100 text-blue-700",
};

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  status = "primary",
}: MetricCardProps) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight">{value}</h2>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
          )}
        </div>

        <div
          className={clsx(
            "flex h-12 w-12 items-center justify-center rounded-2xl",
            statusColors[status],
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
