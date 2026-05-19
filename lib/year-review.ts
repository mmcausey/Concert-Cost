import type { Concert } from "./types";
import {
  calculateDashboardStats,
  enrichConcerts,
  type ConcertWithMetrics,
} from "./concert-metrics";

export function getConcertYear(dateStr: string): number {
  return parseInt(dateStr.split("-")[0], 10);
}

export function getAvailableYears(concerts: Concert[]): number[] {
  const years = new Set(
    concerts.map((c) => getConcertYear(c.concert_date)).filter(Boolean)
  );
  return Array.from(years).sort((a, b) => b - a);
}

export function filterConcertsByYear(
  concerts: Concert[],
  year: number
): Concert[] {
  return concerts.filter((c) => getConcertYear(c.concert_date) === year);
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function getMonthlySpending(concerts: ConcertWithMetrics[]) {
  const totals = Array(12).fill(0) as number[];
  for (const c of concerts) {
    const month = parseInt(c.concert_date.split("-")[1], 10) - 1;
    if (month >= 0 && month < 12) totals[month] += c.totalCost;
  }
  return MONTH_NAMES.map((name, i) => ({ name, total: totals[i] }));
}

export type YearReviewStats = ReturnType<typeof calculateDashboardStats> & {
  uniqueCities: number;
  cities: string[];
  totalMiles: number;
  cheapestNight: ConcertWithMetrics | null;
  splurgeNight: ConcertWithMetrics | null;
};

export function calculateYearReviewStats(
  concerts: ConcertWithMetrics[]
): YearReviewStats {
  const base = calculateDashboardStats(concerts);
  const citySet = new Set(
    concerts.map((c) => `${c.city}, ${c.state}`.trim())
  );

  const withFunPoints = concerts.filter((c) => c.funPointsPer100 !== null);
  const cheapestNight =
    withFunPoints.length > 0
      ? withFunPoints.reduce((best, c) =>
          (c.funPointsPer100 ?? 0) > (best.funPointsPer100 ?? 0) ? c : best
        )
      : null;

  return {
    ...base,
    uniqueCities: citySet.size,
    cities: Array.from(citySet).sort(),
    totalMiles: concerts.reduce(
      (sum, c) => sum + (Number(c.distance_from_home) || 0),
      0
    ),
    cheapestNight,
    splurgeNight: base.mostExpensive,
  };
}

export function getYearReviewData(concerts: Concert[], year: number) {
  const filtered = filterConcertsByYear(concerts, year);
  const enriched = enrichConcerts(filtered);
  return {
    concerts: enriched,
    stats: calculateYearReviewStats(enriched),
    monthlySpending: getMonthlySpending(enriched),
  };
}
