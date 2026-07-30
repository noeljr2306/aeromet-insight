interface Props {
  metar: string;
}

export default function MetarCard({ metar }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">Generated METAR</h2>

      <div className="rounded-xl bg-muted p-4">
        <code className="break-all text-sm">{metar}</code>
      </div>
    </div>
  );
}
