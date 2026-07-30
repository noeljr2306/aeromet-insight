interface Alert {
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
}

interface Props {
  alerts: Alert[];
}

export default function AlertPanel({ alerts = [] }: Props) {
  if (alerts.length === 0) {
    return (
      <div className="rounded-2xl border bg-card p-6">
        <h2 className="mb-6 text-lg font-semibold">Weather Alerts</h2>

        <div className="rounded-xl border border-green-300 bg-green-50 p-4">
          ✅ No active weather alerts.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="mb-6 text-lg font-semibold">Weather Alerts</h2>

      <div className="space-y-3">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className="rounded-xl border-l-4 border-red-500 bg-red-50 p-4"
          >
            <h3 className="font-semibold">{alert.title}</h3>

            <p className="text-sm text-muted-foreground">{alert.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
