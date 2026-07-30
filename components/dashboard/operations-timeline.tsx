import {
  CloudRain,
  FileText,
  ShieldAlert,
  UserCheck,
  Activity,
} from "lucide-react";

const timeline = [
  {
    id: 1,
    title: "Observation Submitted",
    description: "Lagos Airport",
    time: "09:45",
    icon: CloudRain,
  },
  {
    id: 2,
    title: "METAR Generated",
    description: "DNMM",
    time: "09:37",
    icon: FileText,
  },
  {
    id: 3,
    title: "Weather Alert Issued",
    description: "Heavy Rain Warning",
    time: "09:31",
    icon: ShieldAlert,
  },
  {
    id: 4,
    title: "Observation Approved",
    description: "Supervisor Approval",
    time: "09:20",
    icon: UserCheck,
  },
  {
    id: 5,
    title: "Station Online",
    description: "Abuja Station",
    time: "09:10",
    icon: Activity,
  },
];

export default function OperationsTimeline() {
  return (
    <div className="rounded-xl border bg-background p-6">
      <h2 className="mb-6 text-lg font-semibold">Operations Timeline</h2>

      <div className="space-y-5">
        {timeline.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={item.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>

                {index !== timeline.length - 1 && (
                  <div className="mt-2 h-full w-px bg-border" />
                )}
              </div>

              <div className="flex-1 pb-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{item.title}</h3>

                  <span className="text-xs text-muted-foreground">
                    {item.time}
                  </span>
                </div>

                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
