import { ReactNode } from "react";

interface AviationCardProps {
  title: string;
  value: string;
  icon: ReactNode;
}

export function AviationCard({ title, value, icon }: AviationCardProps) {
  return (
    <div
      className="
rounded-3xl
border
bg-white
p-5
shadow-sm
transition
hover:shadow-lg
"
    >
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h3 className="mt-2 text-3xl font-bold">{value}</h3>
        </div>

        <div
          className="
rounded-2xl
bg-blue-100
p-3
text-blue-600
"
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
