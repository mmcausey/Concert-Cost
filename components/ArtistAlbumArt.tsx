"use client";

import { useEffect, useState } from "react";
import { Disc3 } from "lucide-react";
import type { AlbumArt } from "@/lib/music/types";

type ArtistAlbumArtProps = {
  artist: string;
  /** Shorter labels on the add-concert form */
  compact?: boolean;
};

export function ArtistAlbumArt({ artist, compact = false }: ArtistAlbumArtProps) {
  const [albums, setAlbums] = useState<AlbumArt[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const name = artist.trim();
    if (name.length < 2) {
      setAlbums([]);
      setFailed(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setFailed(false);

      try {
        const res = await fetch(
          `/api/artist-albums?artist=${encodeURIComponent(name)}`,
          { signal: controller.signal }
        );
        const data = (await res.json()) as { albums?: AlbumArt[] };
        setAlbums(data.albums ?? []);
        setFailed(!data.albums?.length);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setAlbums([]);
          setFailed(true);
        }
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [artist]);

  const name = artist.trim();
  if (name.length < 2) return null;

  return (
    <div className="rounded-xl border border-base-300 bg-base-200/40 p-3">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-medium opacity-70">
        <Disc3 className="h-3.5 w-3.5" aria-hidden />
        {compact ? "Popular albums" : `Popular albums — ${name}`}
      </p>

      {loading && (
        <div className="flex gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="skeleton h-24 w-24 shrink-0 rounded-lg sm:h-28 sm:w-28"
            />
          ))}
        </div>
      )}

      {!loading && albums.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {albums.map((album) => (
            <li key={album.name} className="w-24 shrink-0 sm:w-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={album.artworkUrl}
                alt={`${album.name} cover`}
                className="aspect-square w-full rounded-lg object-cover shadow-md"
                loading="lazy"
              />
              <p className="mt-1 line-clamp-2 text-center text-[10px] leading-tight opacity-80">
                {album.name}
              </p>
            </li>
          ))}
        </ul>
      )}

      {!loading && failed && (
        <p className="text-xs opacity-60">
          No album art found for this artist. Try the exact spelling used on
          Apple Music.
        </p>
      )}
    </div>
  );
}
