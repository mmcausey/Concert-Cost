import type { Concert } from "./types";
import { COST_FIELDS } from "./types";

export type ConcertFormState = {
  concert_name: string;
  artist: string;
  venue: string;
  city: string;
  state: string;
  concert_date: string;
  distance_from_home: string;
  hours_at_event: string;
  notes: string;
  fun_rating: number;
} & Record<(typeof COST_FIELDS)[number]["key"], string>;

export const emptyCostFields = Object.fromEntries(
  COST_FIELDS.map(({ key }) => [key, "0"])
) as Record<(typeof COST_FIELDS)[number]["key"], string>;

export const emptyConcertForm: ConcertFormState = {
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
  ...emptyCostFields,
};

export function concertToForm(concert: Concert): ConcertFormState {
  return {
    concert_name: concert.concert_name,
    artist: concert.artist,
    venue: concert.venue,
    city: concert.city,
    state: concert.state,
    concert_date: concert.concert_date,
    distance_from_home: String(concert.distance_from_home),
    hours_at_event: String(concert.hours_at_event),
    notes: concert.notes ?? "",
    fun_rating: concert.fun_rating,
    ticket_cost: String(concert.ticket_cost),
    ticket_fees: String(concert.ticket_fees),
    parking_cost: String(concert.parking_cost),
    food_drink_cost: String(concert.food_drink_cost),
    merchandise_cost: String(concert.merchandise_cost),
    lodging_cost: String(concert.lodging_cost),
    travel_cost: String(concert.travel_cost),
    other_cost: String(concert.other_cost),
  };
}

export function formCostNumbers(form: ConcertFormState) {
  return Object.fromEntries(
    COST_FIELDS.map(({ key }) => [key, parseFloat(form[key]) || 0])
  ) as Record<(typeof COST_FIELDS)[number]["key"], number>;
}

export function formToConcertPayload(form: ConcertFormState, userId: string) {
  const costs = formCostNumbers(form);
  return {
    user_id: userId,
    concert_name: form.concert_name.trim(),
    artist: form.artist.trim(),
    venue: form.venue.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    concert_date: form.concert_date,
    distance_from_home: parseFloat(form.distance_from_home) || 0,
    hours_at_event: parseFloat(form.hours_at_event) || 1,
    ...costs,
    fun_rating: form.fun_rating,
    notes: form.notes.trim() || null,
  };
}

export function formToConcertUpdate(form: ConcertFormState) {
  const costs = formCostNumbers(form);
  return {
    concert_name: form.concert_name.trim(),
    artist: form.artist.trim(),
    venue: form.venue.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    concert_date: form.concert_date,
    distance_from_home: parseFloat(form.distance_from_home) || 0,
    hours_at_event: parseFloat(form.hours_at_event) || 1,
    ...costs,
    fun_rating: form.fun_rating,
    notes: form.notes.trim() || null,
  };
}
