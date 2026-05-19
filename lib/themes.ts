export const DAISY_THEMES = [
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "aqua",
  "lofi",
  "night",
  "dracula",
  "forest",
  "autumn",
] as const;

export type DaisyTheme = (typeof DAISY_THEMES)[number];

export const THEME_STORAGE_KEY = "concert-cost-theme";

export const DEFAULT_THEME: DaisyTheme = "emerald";
