"use client";

import { Palette } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import type { DaisyTheme } from "@/lib/themes";

type ThemeSelectorProps = {
  className?: string;
  compact?: boolean;
};

export function ThemeSelector({ className = "", compact = false }: ThemeSelectorProps) {
  const { theme, setTheme, themes } = useTheme();

  return (
    <label className={`flex items-center gap-2 ${className}`}>
      {!compact && (
        <span className="hidden items-center gap-1 text-sm opacity-70 sm:flex">
          <Palette className="h-4 w-4" aria-hidden />
          Theme
        </span>
      )}
      <select
        className="select select-bordered select-sm w-full max-w-[10rem] capitalize"
        value={theme}
        onChange={(e) => setTheme(e.target.value as DaisyTheme)}
        aria-label="Choose app theme"
      >
        {themes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}
