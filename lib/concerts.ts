import type { Concert } from "./types";
import { createClient } from "./supabase/server";

export async function fetchUserConcerts(): Promise<Concert[]> {
  const supabase = await createClient();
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
