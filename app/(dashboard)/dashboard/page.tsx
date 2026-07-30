import { Thermometer, Wind, Eye, Droplets, TriangleAlert } from "lucide-react";

import DashboardHeader from "@/components/dashboard/dashboard-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import RecentObservations from "@/components/dashboard/recent-observations";
import QuickActions from "@/components/dashboard/quick-actions";
import WeatherMap from "@/components/dashboard/weather-map";
import { getDashboardData } from "@/services/dashboard.service";
import TemperatureChart from "@/components/dashboard/temperature-chart";
import RecentAlerts from "@/components/dashboard/recent-alert";
import OperationsTimeline from "@/components/dashboard/operations-timeline";

export default async function DashboardPage() {
  const dashboard = await getDashboardData();

  const latest = dashboard.latestObservation;

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Dashboard"
        subtitle="Monitor weather observations across all stations."
      />
      {/* Metric Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        <MetricCard
          title="Temperature"
          value={latest ? `${latest.temperature}°C` : "--"}
          subtitle="Latest Temperature"
          icon={<Thermometer />}
        />

        <MetricCard
          title="Humidity"
          value={latest ? `${latest.humidity}%` : "--"}
          subtitle="Relative Humidity"
          icon={<Droplets />}
        />

        <MetricCard
          title="Visibility"
          value={latest ? `${latest.visibility} km` : "--"}
          subtitle="Current Visibility"
          icon={<Eye />}
        />

        <MetricCard
          title="Wind Speed"
          value={latest ? `${latest.windSpeed} km/h` : "--"}
          subtitle="Current Wind Speed"
          icon={<Wind />}
        />

        <MetricCard
          title="Active Alerts"
          value={`${dashboard.activeAlerts}`}
          subtitle="Unresolved Alerts"
          icon={<TriangleAlert />}
        />
      </div>
      <WeatherMap observations={dashboard.mapObservations} />{" "}
      {/* Lower Section */}
      <TemperatureChart />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <RecentObservations observations={dashboard.latestObservations} />

          <RecentAlerts />
        </div>

        <div className="space-y-6">
          <QuickActions />

          <OperationsTimeline />
        </div>
      </div>
    </div>
  );
}
