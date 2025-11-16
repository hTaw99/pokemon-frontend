export const DISPLAY_MODES = [
  { label: "Page Controls", value: "pagination" as const },
  { label: "Infinite Scroll", value: "infinite" as const },
] as const;

export type DisplayMode = (typeof DISPLAY_MODES)[number]["value"];

export const DEFAULT_MODE: DisplayMode = "pagination";
export const MODE_PARAM = "mode" as const;
