import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, FONT_FAMILY, CAPTION_SAFE_BOTTOM, VIDEO_WIDTH } from "../../shared/constants";

export interface CaptionWord {
  text: string;
  highlight?: boolean; // render in COLORS.cosmicGold
}

export interface CaptionLine {
  words: CaptionWord[];
}

export interface CaptionProps {
  lines: CaptionLine[];
  /** Frame (relative to Sequence) at which the caption appears */
  startFrame?: number;
  /** Duration in frames the caption stays on screen */
  durationInFrames?: number;
  fontSize?: number;
  bottomOffset?: number;
}

export const Caption: React.FC<CaptionProps> = ({
  lines,
  startFrame = 0,
  durationInFrames = 60,
  fontSize = 56,
  bottomOffset = CAPTION_SAFE_BOTTOM,
}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame || frame > startFrame + durationInFrames) return null;

  const relFrame = frame - startFrame;
  const fadeIn  = 8;
  const fadeOut = 10;

  const opacity = interpolate(
    relFrame,
    [0, fadeIn, durationInFrames - fadeOut, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.ease) }
  );

  const scale = interpolate(
    relFrame,
    [0, fadeIn],
    [0.88, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.5)) }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: bottomOffset,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "bottom center",
        padding: "0 48px",
        pointerEvents: "none",
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 6,
          }}
        >
          {line.words.map((word, wi) => (
            <span
              key={wi}
              style={{
                fontFamily: FONT_FAMILY,
                fontSize,
                fontWeight: 900,
                color: word.highlight ? COLORS.cosmicGold : COLORS.starlight,
                textShadow: "0 2px 12px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.6)",
                lineHeight: 1.1,
                letterSpacing: "0.02em",
              }}
            >
              {word.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Convert a plain string to a single-line CaptionLine (no highlights) */
export function plainLine(text: string): CaptionLine {
  return { words: text.split(" ").map((t) => ({ text: t })) };
}

/** Convert a string with **word** markers to highlighted words */
export function parseLine(text: string): CaptionLine {
  const words: CaptionWord[] = [];
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (part.startsWith("**") && part.endsWith("**")) {
      const inner = part.slice(2, -2);
      inner.split(" ").forEach((t) => words.push({ text: t, highlight: true }));
    } else {
      part.split(" ").filter(Boolean).forEach((t) => words.push({ text: t }));
    }
  }
  return { words };
}
