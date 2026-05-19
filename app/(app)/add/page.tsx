import { AddConcertForm } from "@/components/AddConcertForm";

export default function AddConcertPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Concert</h1>
        <p className="mt-1 text-base-content/70">
          Log a show you attended and break down what you spent.
        </p>
      </div>
      <AddConcertForm />
    </div>
  );
}
