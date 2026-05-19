import type { AlbumArt } from "./types";

type ItunesAlbumResult = {
  collectionName?: string;
  artworkUrl100?: string;
  artistName?: string;
};

type ItunesSearchResponse = {
  resultCount: number;
  results: ItunesAlbumResult[];
};

function upscaleArtwork(url: string): string {
  return url
    .replace("100x100bb.jpg", "300x300bb.jpg")
    .replace("100x100bb.png", "300x300bb.png")
    .replace("100x100", "300x300");
}

/** Fetches up to 3 album covers for an artist via the public iTunes Search API. */
export async function fetchTopAlbumsFromItunes(
  artist: string
): Promise<AlbumArt[]> {
  const term = artist.trim();
  if (!term) return [];

  const url = new URL("https://itunes.apple.com/search");
  url.searchParams.set("term", term);
  url.searchParams.set("entity", "album");
  url.searchParams.set("limit", "25");
  url.searchParams.set("country", "US");

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 * 60 * 24 },
  });

  if (!response.ok) {
    throw new Error("Could not load album art");
  }

  const data = (await response.json()) as ItunesSearchResponse;
  const seen = new Set<string>();
  const albums: AlbumArt[] = [];

  for (const item of data.results ?? []) {
    const name = item.collectionName?.trim();
    const art = item.artworkUrl100;
    if (!name || !art) continue;

    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    albums.push({
      name,
      artworkUrl: upscaleArtwork(art),
    });

    if (albums.length >= 3) break;
  }

  return albums;
}
