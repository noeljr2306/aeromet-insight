import PageHeader from "@/components/shared/page-header";
import ObservationTable from "@/components/observations/observation-table";
import { getRecentObservations } from "@/services/weather.service";

export default async function ObservationsPage() {
  const observations = await getRecentObservations(100);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Weather Observations"
        description="View and manage all recorded weather observations."
      />

      <ObservationTable observations={observations} />
    </div>
  );
}
