"use client";

import { useEffect, useMemo, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { calculateTotalCost, formatCurrency } from "@/lib/concert-metrics";
import { COST_FIELDS } from "@/lib/types";
import { AlignedField } from "./AlignedField";

const emptyCosts = Object.fromEntries(
  COST_FIELDS.map(({ key }) => [key, "0"])
) as Record<(typeof COST_FIELDS)[number]["key"], string>;

const initialForm = {
  concert_name: "",
  artist: "",
  venue: "",
  city: "",
  state: "",
  concert_date: "",
  distance_from_home: "",
  hours_at_event: "3",
  notes: "",
  fun_rating: 7,
  ...emptyCosts,
};

export function AddConcertForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  const costNumbers = useMemo(
    () =>
      Object.fromEntries(
        COST_FIELDS.map(({ key }) => [key, parseFloat(form[key]) || 0])
      ) as Record<(typeof COST_FIELDS)[number]["key"], number>,
    [form]
  );

  const totalCost = useMemo(() => calculateTotalCost(costNumbers), [costNumbers]);

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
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
      setError("You need to be logged in to save a concert.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("concerts").insert({
      user_id: user.id,
      concert_name: form.concert_name.trim(),
      artist: form.artist.trim(),
      venue: form.venue.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      concert_date: form.concert_date,
      distance_from_home: parseFloat(form.distance_from_home) || 0,
      hours_at_event: parseFloat(form.hours_at_event) || 1,
      ticket_cost: costNumbers.ticket_cost,
      ticket_fees: costNumbers.ticket_fees,
      parking_cost: costNumbers.parking_cost,
      food_drink_cost: costNumbers.food_drink_cost,
      merchandise_cost: costNumbers.merchandise_cost,
      lodging_cost: costNumbers.lodging_cost,
      travel_cost: costNumbers.travel_cost,
      other_cost: costNumbers.other_cost,
      fun_rating: form.fun_rating,
      notes: form.notes.trim() || null,
    });

    setLoading(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setSuccess(true);
    setForm({ ...initialForm, fun_rating: 7 });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {success && (
        <div role="alert" className="alert alert-success">
          <span>Concert saved! Add another or check your dashboard.</span>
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
            <AlignedField
              label="Distance (mi)"
              htmlFor="distance"
              helper="Miles from home"
            >
              <input
                id="distance"
                type="number"
                min="0"
                step="0.1"
                className="input input-bordered w-full"
                value={form.distance_from_home}
                onChange={(e) =>
                  updateField("distance_from_home", e.target.value)
                }
              />
            </AlignedField>
            <AlignedField
              label="Hours at event"
              htmlFor="hours"
              helper="Approximate time at the venue"
            >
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
          <p className="text-sm opacity-70">
            Enter what you spent in each category. Leave blank or 0 if it
            doesn&apos;t apply.
          </p>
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
          <p className="text-sm opacity-70">
            How much fun was this concert? 1 = Terrible Time, 10 = Best Time
            Ever.
          </p>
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

      <button type="submit" className="btn btn-primary btn-lg w-full sm:w-auto" disabled={loading}>
        {loading ? "Saving…" : "Save concert"}
      </button>
    </form>
  );
}
