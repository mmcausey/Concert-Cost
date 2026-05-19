import { YearReview } from "@/components/YearReview";
import { fetchUserConcerts } from "@/lib/concerts";

export default async function YearReviewPage() {
  const concerts = await fetchUserConcerts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Year in review</h1>
        <p className="mt-1 text-base-content/70">
          See how your concert year stacked up — spending, fun, and where you
          went.
        </p>
      </div>
      <YearReview concerts={concerts} />
    </div>
  );
}
