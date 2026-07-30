import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Observation {
  id: string;
  station: string;
  temperature: number;
  observationTime: Date;
}

interface Props {
  observations: Observation[];
}

export default function RecentObservations({ observations }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Observations</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {observations.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-3 last:border-0"
            >
              <div>
                <p className="font-medium">{item.station}</p>

                <p className="text-sm text-muted-foreground">
                  {new Date(item.observationTime).toLocaleString()}
                </p>
              </div>

              <span className="font-semibold">{item.temperature}°C</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
