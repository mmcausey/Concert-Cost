import { NextResponse } from "next/server";
import { fetchTopAlbumsFromItunes } from "@/lib/music/itunes";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const artist = searchParams.get("artist")?.trim();

  if (!artist) {
    return NextResponse.json({ albums: [] });
  }

  try {
    const albums = await fetchTopAlbumsFromItunes(artist);
    return NextResponse.json({ albums });
  } catch {
    return NextResponse.json(
      { albums: [], error: "Could not load album art" },
      { status: 502 }
    );
  }
}
