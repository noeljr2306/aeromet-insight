import PageHeader from "@/components/shared/page-header";
import MetarGenerator from "@/components/metar/metar-generator";
import MetarDecoder from "@/components/metar/metar-decoder";

export default function MetarPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="METAR Center"
        description="Generate and decode METAR reports."
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <MetarGenerator />

        <MetarDecoder />
      </div>
    </div>
  );
}
