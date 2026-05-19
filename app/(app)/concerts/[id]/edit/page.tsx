import Link from "next/link";
import { notFound } from "next/navigation";
import { ConcertForm } from "@/components/ConcertForm";
import { fetchConcertById } from "@/lib/concerts";

type EditConcertPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditConcertPage({ params }: EditConcertPageProps) {
  const { id } = await params;
  const concert = await fetchConcertById(id);

  if (!concert) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/concerts" className="link link-hover text-sm">
          ← Back to My Concerts
        </Link>
        <h1 className="mt-2 text-3xl font-bold">Edit concert</h1>
        <p className="mt-1 text-base-content/70">
          Update details for {concert.concert_name}
        </p>
      </div>
      <ConcertForm mode="edit" concert={concert} />
    </div>
  );
}
