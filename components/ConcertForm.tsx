"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import {
  concertToForm,
  emptyConcertForm,
  formCostNumbers,
  formToConcertPayload,
  formToConcertUpdate,
  type ConcertFormState,
} from "@/lib/concert-form";
import { calculateTotalCost, formatCurrency } from "@/lib/concert-metrics";
import type { Concert } from "@/lib/types";
import { COST_FIELDS } from "@/lib/types";
import { AlignedField } from "./AlignedField";
import { ArtistAlbumArt } from "./ArtistAlbumArt";

type ConcertFormProps = {
  mode: "add" | "edit";
  concert?: Concert;
};

export function ConcertForm({ mode, concert }: ConcertFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<ConcertFormState>(
    concert ? concertToForm(concert) : emptyConcertForm
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  useEffect(() => {
    if (concert) setForm(concertToForm(concert));
  }, [concert]);

  const costNumbers = useMemo(() => formCostNumbers(form), [form]);
  const totalCost = useMemo(() => calculateTotalCost(costNumbers), [costNumbers]);

  function updateField<K extends keyof ConcertFormState>(
    key: K,
    value: ConcertFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSuccess(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (!supabase) {
      setError("App is still loading. Please try again.");
      setLoading(false);
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You need to be logged in.");
      setLoading(false);
      return;
    }

    if (mode === "add") {
      const { error: insertError } = await supabase
        .from("concerts")
        .insert(formToConcertPayload(form, user.id));

      setLoading(false);
      if (insertError) {
        setError(insertError.message);
        return;
      }
      setSuccess(true);
      setForm({ ...emptyConcertForm, fun_rating: 7 });
      return;
    }

    if (!concert) {
      setError("Concert not found.");
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase
      .from("concerts")
      .update(formToConcertUpdate(form))
      .eq("id", concert.id);

    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }

    router.push("/concerts");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {success && mode === "add" && (
        <div role="alert" className="alert alert-success">
          <span>Concert saved! Add another or check My Concerts.</span>
        </div>
      )}
      {error && (
        <div role="alert" className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <section className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <h2 className="card-title text-lg">Concert details</h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <AlignedField label="Concert name" htmlFor="concert_name">
              <input
                id="concert_name"
                className="input input-bordered w-full"
                value={form.concert_name}
                onChange={(e) => updateField("concert_name", e.target.value)}
                required
                placeholder="Summer Tour Night 1"
              />
            </AlignedField>
            <AlignedField label="Artist / band" htmlFor="artist">
              <input
                id="artist"
                className="input input-bordered w-full"
                value={form.artist}
                onChange={(e) => updateField("artist", e.target.value)}
                required
              />
            </AlignedField>
          </div>
          {form.artist.trim().length >= 2 && (
            <ArtistAlbumArt artist={form.artist} compact />
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            <AlignedField label="Venue" htmlFor="venue">
              <input
                id="venue"
                className="input input-bordered w-full"
                value={form.venue}
                onChange={(e) => updateField("venue", e.target.value)}
                required
              />
            </AlignedField>
            <AlignedField label="City" htmlFor="city">
              <input
                id="city"
                className="input input-bordered w-full"
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                required
              />
            </AlignedField>
            <AlignedField label="State" htmlFor="state" helper="e.g. CA or California">
              <input
                id="state"
                className="input input-bordered w-full"
                value={form.state}
                onChange={(e) => updateField("state", e.target.value)}
                required
              />
            </AlignedField>
            <AlignedField label="Concert date" htmlFor="concert_date">
              <input
                id="concert_date"
                type="date"
                className="input input-bordered w-full"
                value={form.concert_date}
                onChange={(e) => updateField("concert_date", e.target.value)}
                required
              />
            </AlignedField>
            <AlignedField label="Distance (mi)" htmlFor="distance" helper="Miles from home">
              <input
                id="distance"
                type="number"
                min="0"
                step="0.1"
                className="input input-bordered w-full"
                value={form.distance_from_home}
                onChange={(e) => updateField("distance_from_home", e.target.value)}
              />
            </AlignedField>
            <AlignedField label="Hours at event" htmlFor="hours" helper="Approximate time at the venue">
              <input
                id="hours"
                type="number"
                min="0.5"
                step="0.5"
                className="input input-bordered w-full"
                value={form.hours_at_event}
                onChange={(e) => updateField("hours_at_event", e.target.value)}
                required
              />
            </AlignedField>
          </div>
          <AlignedField label="Notes" htmlFor="notes" helper="Optional memories or tips">
            <textarea
              id="notes"
              className="textarea textarea-bordered w-full"
              rows={3}
              value={form.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Great opener, pricey drinks…"
            />
          </AlignedField>
        </div>
      </section>

      <section className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="card-title text-lg">Costs</h2>
            <div className="stat place-items-end bg-primary/10 rounded-box px-4 py-2">
              <div className="stat-title text-xs">Total concert cost</div>
              <div className="stat-value text-primary text-2xl">
                {formatCurrency(totalCost)}
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {COST_FIELDS.map(({ key, label }) => (
              <AlignedField key={key} label={label} htmlFor={key}>
                <label className="input input-bordered flex items-center gap-2 w-full">
                  <span className="opacity-50">$</span>
                  <input
                    id={key}
                    type="number"
                    min="0"
                    step="0.01"
                    className="grow"
                    value={form[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                  />
                </label>
              </AlignedField>
            ))}
          </div>
        </div>
      </section>

      <section className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <h2 className="card-title text-lg">Fun rating</h2>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-medium opacity-70">Terrible Time</span>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={form.fun_rating}
              onChange={(e) =>
                updateField("fun_rating", parseInt(e.target.value, 10))
              }
              className="range range-primary flex-1 max-w-md"
            />
            <span className="text-xs font-medium opacity-70">Best Time Ever</span>
            <div className="badge badge-primary badge-lg font-bold">
              {form.fun_rating}
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={loading}
        >
          {loading
            ? "Saving…"
            : mode === "add"
              ? "Save concert"
              : "Save changes"}
        </button>
        {mode === "edit" && (
          <button
            type="button"
            className="btn btn-ghost btn-lg"
            onClick={() => router.push("/concerts")}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
