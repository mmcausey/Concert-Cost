"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Concert } from "@/lib/types";
import {
  formatCurrency,
  formatNumber,
} from "@/lib/concert-metrics";
import {
  getAvailableYears,
  getYearReviewData,
} from "@/lib/year-review";
import { EmptyState } from "./EmptyState";

type YearReviewProps = {
  concerts: Concert[];
};

export function YearReview({ concerts }: YearReviewProps) {
  const years = useMemo(() => getAvailableYears(concerts), [concerts]);
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(
    years[0] ?? currentYear
  );

  const { stats, monthlySpending } = useMemo(
    () => getYearReviewData(concerts, year),
    [concerts, year]
  );

  if (concerts.length === 0) {
    return <EmptyState />;
  }

  const hasYearData = stats.totalConcerts > 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-4">
        <label className="form-control w-full max-w-xs">
          <span className="label-text font-medium">Concert year</span>
          <select
            className="select select-bordered"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {(years.length > 0 ? years : [currentYear]).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      {!hasYearData ? (
        <div className="alert">
          <span>
            No concerts in {year}. Pick another year or add a concert for this
            year.
          </span>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatBox title="Shows this year" value={String(stats.totalConcerts)} />
            <StatBox
              title="Total spent"
              value={formatCurrency(stats.totalSpent)}
            />
            <StatBox
              title="Average fun rating"
              value={formatNumber(stats.avgFunRating, 1)}
            />
            <StatBox
              title="Cities visited"
              value={String(stats.uniqueCities)}
              hint={stats.cities.join(" · ")}
            />
            <StatBox
              title="Miles traveled"
              value={formatNumber(stats.totalMiles, 0)}
              hint="Round-trip miles from home (all shows)"
            />
            <StatBox
              title="Best value night"
              value={
                stats.cheapestNight
                  ? formatNumber(stats.cheapestNight.funPointsPer100 ?? 0, 2)
                  : "—"
              }
              hint={
                stats.cheapestNight
                  ? `${stats.cheapestNight.concert_name} (Fun Points per $100)`
                  : undefined
              }
            />
            <StatBox
              title="Biggest splurge"
              value={
                stats.splurgeNight
                  ? formatCurrency(stats.splurgeNight.totalCost)
                  : "—"
              }
              hint={stats.splurgeNight?.concert_name}
            />
            <StatBox
              title="Highest fun"
              value={
                stats.highestFun ? `${stats.highestFun.fun_rating}/10` : "—"
              }
              hint={stats.highestFun?.concert_name}
            />
          </div>

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-base">
                Spending by month ({year})
              </h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={(v) => `$${v}`} width={56} />
                    <Tooltip
                      formatter={(value: number) => [
                        formatCurrency(value),
                        "Spent",
                      ]}
                    />
                    <Bar
                      dataKey="total"
                      fill="oklch(var(--p))"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatBox({
  title,
  value,
  hint,
}: {
  title: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="stat rounded-box border border-base-300 bg-base-100 shadow-sm">
      <div className="stat-title text-xs">{title}</div>
      <div className="stat-value text-xl text-primary">{value}</div>
      {hint && (
        <div className="stat-desc text-xs line-clamp-2">{hint}</div>
      )}
    </div>
  );
}
