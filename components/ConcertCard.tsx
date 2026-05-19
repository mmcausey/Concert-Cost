import type { ConcertWithMetrics } from "@/lib/concert-metrics";
import {
  formatCurrency,
  formatDate,
  formatNumber,
} from "@/lib/concert-metrics";
import { ArtistAlbumArt } from "./ArtistAlbumArt";
import { ConcertCardActions } from "./ConcertCardActions";

type ConcertCardProps = {
  concert: ConcertWithMetrics;
};

export function ConcertCard({ concert }: ConcertCardProps) {
  const categories = [
    { label: "Tickets", amount: concert.ticket_cost + concert.ticket_fees },
    { label: "Parking", amount: concert.parking_cost },
    { label: "Food & drink", amount: concert.food_drink_cost },
    { label: "Merch", amount: concert.merchandise_cost },
    { label: "Lodging", amount: concert.lodging_cost },
    { label: "Travel", amount: concert.travel_cost },
    { label: "Other", amount: concert.other_cost },
  ].filter((c) => c.amount > 0);

  return (
    <article className="card bg-base-100 border border-base-300 shadow-sm">
      <div className="card-body gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="card-title text-xl">{concert.concert_name}</h3>
            <p className="text-base-content/70">{concert.artist}</p>
          </div>
          <div className="badge badge-primary badge-lg">
            Fun: {concert.fun_rating}/10
          </div>
        </div>

        <ArtistAlbumArt artist={concert.artist} />

        <p className="text-sm">
          {concert.venue} · {concert.city}, {concert.state}
        </p>
        <p className="text-sm opacity-70">{formatDate(concert.concert_date)}</p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-base-200 p-3">
            <p className="text-xs opacity-60">Total cost</p>
            <p className="font-semibold">{formatCurrency(concert.totalCost)}</p>
          </div>
          <div className="rounded-lg bg-base-200 p-3">
            <p className="text-xs opacity-60">Cost per hour</p>
            <p className="font-semibold">
              {concert.costPerHour != null
                ? formatCurrency(concert.costPerHour)
                : "—"}
            </p>
          </div>
          <div className="rounded-lg bg-base-200 p-3 col-span-2 sm:col-span-2">
            <p className="text-xs opacity-60">Fun Points per $100</p>
            <p className="font-semibold">
              {concert.funPointsPer100 != null
                ? formatNumber(concert.funPointsPer100, 2)
                : "—"}
            </p>
          </div>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <span key={c.label} className="badge badge-outline badge-sm">
                {c.label}: {formatCurrency(c.amount)}
              </span>
            ))}
          </div>
        )}

        {concert.notes && (
          <p className="rounded-lg bg-base-200/80 p-3 text-sm italic">
            {concert.notes}
          </p>
        )}

        <ConcertCardActions
          concertId={concert.id}
          concertName={concert.concert_name}
        />
      </div>
    </article>
  );
}
