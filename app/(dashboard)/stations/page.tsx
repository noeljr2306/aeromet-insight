import PageHeader from "@/components/shared/page-header";

export default function StationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Weather Stations"
        description="Manage weather stations across the country."
      />

      <div className="rounded-xl border bg-background p-8">
        <p className="text-muted-foreground">
          Station management coming next...
        </p>
      </div>
    </div>
  );
}