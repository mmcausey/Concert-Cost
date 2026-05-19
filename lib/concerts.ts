import type { Concert } from "./types";
import { createClient } from "./supabase/server";

export async function fetchUserConcerts(): Promise<Concert[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("concerts")
    .select("*")
    .order("concert_date", { ascending: false });

  if (error) {
    console.error("fetchUserConcerts:", error.message);
    return [];
  }

  return (data ?? []) as Concert[];
}

export async function fetchConcertById(id: string): Promise<Concert | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("concerts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("fetchConcertById:", error.message);
    return null;
  }

  return (data ?? null) as Concert | null;
}
