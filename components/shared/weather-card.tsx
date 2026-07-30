import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface WeatherCardProps {
  title: string;
  value: string;
  icon: ReactNode;
}

export function WeatherCard({ title, value, icon }: WeatherCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h2 className="mt-2 text-3xl font-bold">{value}</h2>
        </div>

        <div>{icon}</div>
      </CardContent>
    </Card>
  );
}
