// ─────────────────────────────────────────────────────────────────────────────
// Visual design constants — single source of truth for the whole project
// ─────────────────────────────────────────────────────────────────────────────

export const FPS = 30;

export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/** Convert seconds to frames at 30 FPS */
export const sec = (s: number) => Math.round(s * FPS);

// ── Colour palette ────────────────────────────────────────────────────────────
export const COLORS = {
  deepSpace: "#080D1B",
  nebulaNavy: "#17233D",
  starlight: "#FFFFFF",
  cosmicGold: "#FFD166",
  electricCyan: "#55D6FF",
  galaxyPurple: "#A78BFA",
  starlightDim: "rgba(255,255,255,0.6)",
  black: "#000000",
} as const;

// ── Typography ────────────────────────────────────────────────────────────────
export const FONT_FAMILY = "'Poppins', 'Nunito Sans', 'Inter', sans-serif";

// ── Safe-area insets for captions (px) ────────────────────────────────────────
export const CAPTION_SAFE_BOTTOM = 220;
export const CAPTION_SAFE_TOP = 120;
