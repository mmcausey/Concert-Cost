import type { Concert } from "./types";
import { COST_FIELDS } from "./types";

export type CostFields = {
  ticket_cost: number;
  ticket_fees: number;
  parking_cost: number;
  food_drink_cost: number;
  merchandise_cost: number;
  lodging_cost: number;
  travel_cost: number;
  other_cost: number;
};

export function getCostValues(concert: CostFields): number[] {
  return COST_FIELDS.map(({ key }) => Number(concert[key]) || 0);
}

export function calculateTotalCost(concert: CostFields): number {
  return getCostValues(concert).reduce((sum, value) => sum + value, 0);
}

export function calculateCostPerHour(
  totalCost: number,
  hoursAtEvent: number
): number | null {
  if (!hoursAtEvent || hoursAtEvent <= 0) return null;
  return totalCost / hoursAtEvent;
}

export function calculateFunPointsPer100(
  funRating: number,
  totalCost: number
): number | null {
  if (!totalCost || totalCost <= 0) return null;
  return (funRating / totalCost) * 100;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(value: number, decimals = 2): string {
  return value.toFixed(decimals);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getTopCostCategories(concert: Concert, limit = 3) {
  return COST_FIELDS.map(({ key, label }) => ({
    label,
    amount: Number(concert[key]) || 0,
  }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function getCategoryTotals(concerts: Concert[]) {
  return COST_FIELDS.map(({ key, label }) => ({
    name: label,
    total: concerts.reduce((sum, c) => sum + (Number(c[key]) || 0), 0),
  }));
}

export type ConcertWithMetrics = Concert & {
  totalCost: number;
  costPerHour: number | null;
  funPointsPer100: number | null;
};

export function enrichConcert(concert: Concert): ConcertWithMetrics {
  const totalCost = calculateTotalCost(concert);
  return {
    ...concert,
    totalCost,
    costPerHour: calculateCostPerHour(totalCost, Number(concert.hours_at_event)),
    funPointsPer100: calculateFunPointsPer100(
      concert.fun_rating,
      totalCost
    ),
  };
}

export function enrichConcerts(concerts: Concert[]): ConcertWithMetrics[] {
  return concerts.map(enrichConcert);
}

export type DashboardStats = {
  totalConcerts: number;
  totalSpent: number;
  avgCostPerConcert: number;
  avgFunRating: number;
  avgCostPerHour: number | null;
  bestValue: ConcertWithMetrics | null;
  mostExpensive: ConcertWithMetrics | null;
  highestFun: ConcertWithMetrics | null;
};

export function calculateDashboardStats(
  concerts: ConcertWithMetrics[]
): DashboardStats {
  if (concerts.length === 0) {
    return {
      totalConcerts: 0,
      totalSpent: 0,
      avgCostPerConcert: 0,
      avgFunRating: 0,
      avgCostPerHour: null,
      bestValue: null,
      mostExpensive: null,
      highestFun: null,
    };
  }

  const totalSpent = concerts.reduce((sum, c) => sum + c.totalCost, 0);
  const costPerHours = concerts
    .map((c) => c.costPerHour)
    .filter((v): v is number => v !== null);

  const funPoints = concerts.filter((c) => c.funPointsPer100 !== null);

  return {
    totalConcerts: concerts.length,
    totalSpent,
    avgCostPerConcert: totalSpent / concerts.length,
    avgFunRating:
      concerts.reduce((sum, c) => sum + c.fun_rating, 0) / concerts.length,
    avgCostPerHour:
      costPerHours.length > 0
        ? costPerHours.reduce((a, b) => a + b, 0) / costPerHours.length
        : null,
    bestValue:
      funPoints.length > 0
        ? funPoints.reduce((best, c) =>
            (c.funPointsPer100 ?? 0) > (best.funPointsPer100 ?? 0) ? c : best
          )
        : null,
    mostExpensive: concerts.reduce((best, c) =>
      c.totalCost > best.totalCost ? c : best
    ),
    highestFun: concerts.reduce((best, c) =>
      c.fun_rating > best.fun_rating ? c : best
    ),
  };
}
