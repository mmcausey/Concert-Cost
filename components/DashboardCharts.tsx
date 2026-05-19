"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ConcertWithMetrics } from "@/lib/concert-metrics";
import {
  formatCurrency,
  formatNumber,
  getCategoryTotals,
} from "@/lib/concert-metrics";

const CHART_COLORS = [
  "oklch(var(--p))",
  "oklch(var(--s))",
  "oklch(var(--a))",
  "oklch(var(--in))",
  "oklch(var(--su))",
  "oklch(var(--wa))",
  "oklch(var(--er))",
  "oklch(var(--n))",
];

type DashboardChartsProps = {
  concerts: ConcertWithMetrics[];
};

function truncateLabel(label: string, max = 14) {
  return label.length > max ? `${label.slice(0, max)}…` : label;
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm">
      <div className="card-body">
        <h3 className="card-title text-base">{title}</h3>
        <div className="chart-container">{children}</div>
      </div>
    </div>
  );
}

export function DashboardCharts({ concerts }: DashboardChartsProps) {
  const categoryData = getCategoryTotals(
    concerts.map((c) => ({ ...c }))
  ).filter((d) => d.total > 0);

  const byConcert = concerts.map((c) => ({
    name: truncateLabel(c.concert_name),
    fullName: c.concert_name,
    totalCost: c.totalCost,
    funRating: c.fun_rating,
    funPoints: c.funPointsPer100 ?? 0,
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ChartCard title="Spending by cost category">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={categoryData} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              angle={-25}
              textAnchor="end"
              interval={0}
              height={60}
            />
            <YAxis tickFormatter={(v) => `$${v}`} width={56} />
            <Tooltip
              formatter={(value: number) => [formatCurrency(value), "Spent"]}
            />
            <Bar dataKey="total" radius={[4, 4, 0, 0]}>
              {categoryData.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Total cost by concert">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={byConcert} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              angle={-25}
              textAnchor="end"
              interval={0}
              height={60}
            />
            <YAxis tickFormatter={(v) => `$${v}`} width={56} />
            <Tooltip
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ""
              }
              formatter={(value: number) => [formatCurrency(value), "Total"]}
            />
            <Bar dataKey="totalCost" fill="oklch(var(--p))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Fun rating by concert">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={byConcert} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              angle={-25}
              textAnchor="end"
              interval={0}
              height={60}
            />
            <YAxis domain={[0, 10]} ticks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} />
            <Tooltip
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ""
              }
              formatter={(value: number) => [`${value}/10`, "Fun"]}
            />
            <Bar dataKey="funRating" fill="oklch(var(--s))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Fun Points per $100 by concert">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={byConcert} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              angle={-25}
              textAnchor="end"
              interval={0}
              height={60}
            />
            <YAxis />
            <Tooltip
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ""
              }
              formatter={(value: number) => [
                formatNumber(value, 2),
                "Fun Points per $100",
              ]}
            />
            <Bar dataKey="funPoints" fill="oklch(var(--a))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
