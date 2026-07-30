interface Props {
  title: string;
  subtitle: string;
}

export default function DashboardHeader({ title, subtitle }: Props) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

        <p className="text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}
