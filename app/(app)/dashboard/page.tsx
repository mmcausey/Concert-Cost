import { DashboardCharts } from "@/components/DashboardCharts";
import { DashboardStats } from "@/components/DashboardStats";
import { EmptyState } from "@/components/EmptyState";
import {
  calculateDashboardStats,
  enrichConcerts,
} from "@/lib/concert-metrics";
import { fetchUserConcerts } from "@/lib/concerts";

export default async function DashboardPage() {
  const concerts = enrichConcerts(await fetchUserConcerts());
  const stats = calculateDashboardStats(concerts);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-base-content/70">
          See how much you&apos;ve spent and which concerts were the best deal.
        </p>
      </div>

      {concerts.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <DashboardStats stats={stats} />
          <DashboardCharts concerts={concerts} />
        </>
      )}
    </div>
  );
}
