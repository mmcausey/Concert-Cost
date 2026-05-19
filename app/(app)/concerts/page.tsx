import { ConcertCard } from "@/components/ConcertCard";
import { EmptyState } from "@/components/EmptyState";
import { enrichConcerts } from "@/lib/concert-metrics";
import { fetchUserConcerts } from "@/lib/concerts";

export default async function MyConcertsPage() {
  const concerts = enrichConcerts(await fetchUserConcerts());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Concerts</h1>
        <p className="mt-1 text-base-content/70">
          Every show you&apos;ve logged, with costs and fun scores.
        </p>
      </div>

      {concerts.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="grid gap-4">
          {concerts.map((concert) => (
            <li key={concert.id}>
              <ConcertCard concert={concert} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
