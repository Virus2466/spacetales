import React from "react";
import { Star } from "../objects/Star";
import { COLORS, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

// Deterministic pseudo-random star positions seeded by index
function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

interface StarData {
  x: number;
  y: number;
  r: number;
  seed: number;
}

function generateStars(count: number, w: number, h: number): StarData[] {
  return Array.from({ length: count }, (_, i) => ({
    x: seededRandom(i * 3)     * w,
    y: seededRandom(i * 3 + 1) * h,
    r: seededRandom(i * 3 + 2) * 2.4 + 0.5,
    seed: i,
  }));
}

const BG_STARS = generateStars(140, VIDEO_WIDTH, VIDEO_HEIGHT);

export interface StarFieldProps {
  density?: "low" | "medium" | "high";
  width?: number;
  height?: number;
}

export const StarField: React.FC<StarFieldProps> = ({
  density = "medium",
  width = VIDEO_WIDTH,
  height = VIDEO_HEIGHT,
}) => {
  const counts: Record<string, number> = { low: 60, medium: 140, high: 220 };
  const stars =
    density === "medium"
      ? BG_STARS
      : generateStars(counts[density], width, height);

  return (
    <g>
      {stars.map((s, i) => (
        <Star
          key={i}
          x={s.x}
          y={s.y}
          radius={s.r}
          twinkle
          twinkleSeed={s.seed}
        />
      ))}
    </g>
  );
};
