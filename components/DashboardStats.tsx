import type { DashboardStats as Stats } from "@/lib/concert-metrics";
import { formatCurrency, formatNumber } from "@/lib/concert-metrics";

type DashboardStatsProps = {
  stats: Stats;
};

function StatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description?: string;
}) {
  return (
    <div className="stat rounded-box border border-base-300 bg-base-100 shadow-sm">
      <div className="stat-title text-xs">{title}</div>
      <div className="stat-value text-2xl text-primary">{value}</div>
      {description && (
        <div className="stat-desc text-xs line-clamp-2">{description}</div>
      )}
    </div>
  );
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total concerts" value={String(stats.totalConcerts)} />
      <StatCard
        title="Total amount spent"
        value={formatCurrency(stats.totalSpent)}
      />
      <StatCard
        title="Average cost per concert"
        value={formatCurrency(stats.avgCostPerConcert)}
      />
      <StatCard
        title="Average fun rating"
        value={formatNumber(stats.avgFunRating, 1)}
      />
      <StatCard
        title="Average cost per hour"
        value={
          stats.avgCostPerHour != null
            ? formatCurrency(stats.avgCostPerHour)
            : "—"
        }
      />
      <StatCard
        title="Best value concert"
        value={
          stats.bestValue
            ? formatNumber(stats.bestValue.funPointsPer100 ?? 0, 2)
            : "—"
        }
        description={
          stats.bestValue
            ? `${stats.bestValue.concert_name} (Fun Points per $100)`
            : undefined
        }
      />
      <StatCard
        title="Most expensive concert"
        value={
          stats.mostExpensive
            ? formatCurrency(stats.mostExpensive.totalCost)
            : "—"
        }
        description={stats.mostExpensive?.concert_name}
      />
      <StatCard
        title="Highest fun rating"
        value={
          stats.highestFun ? `${stats.highestFun.fun_rating}/10` : "—"
        }
        description={stats.highestFun?.concert_name}
      />
    </div>
  );
}
