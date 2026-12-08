import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../shared/constants";
import type { PlanetName } from "../../shared/types/story";

const PLANET_CONFIG: Record<
  PlanetName,
  { body: string; ring?: boolean; detail?: string; shadow: string }
> = {
  earth: { body: "#2d7dd2", shadow: "#1a4f8a", detail: "#3ebd6b" },
  mars:  { body: "#c1440e", shadow: "#7a2b08" },
  saturn:{ body: "#e8c97a", shadow: "#b89a4a", ring: true },
  jupiter: { body: "#c88b3a", shadow: "#8a5c20", detail: "#d4a85a" },
  generic: { body: COLORS.galaxyPurple, shadow: "#6b55c9" },
};

export interface PlanetProps {
  planet?: PlanetName;
  x?: number;
  y?: number;
  scale?: number;
  rotationSpeed?: number;
}

export const Planet: React.FC<PlanetProps> = ({
  planet = "generic",
  x = 0,
  y = 0,
  scale = 1,
  rotationSpeed = 0.15,
}) => {
  const frame = useCurrentFrame();
  const rotation = frame * rotationSpeed;
  const cfg = PLANET_CONFIG[planet];
  const r = 100;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Saturn ring — behind planet */}
      {cfg.ring && (
        <ellipse rx={r * 1.65} ry={r * 0.28} fill="none" stroke="#c8a860" strokeWidth={18} opacity={0.7} />
      )}

      {/* planet body */}
      <defs>
        <radialGradient id={`planet-grad-${planet}`} cx="38%" cy="35%">
          <stop offset="0%" stopColor={cfg.body} stopOpacity={1} />
          <stop offset="100%" stopColor={cfg.shadow} stopOpacity={1} />
        </radialGradient>
        <clipPath id={`planet-clip-${planet}`}>
          <circle r={r} />
        </clipPath>
      </defs>

      <circle r={r} fill={`url(#planet-grad-${planet})`} />

      {/* detail bands (Jupiter / Earth) */}
      {cfg.detail && (
        <g clipPath={`url(#planet-clip-${planet})`} transform={`rotate(${rotation})`}>
          {planet === "jupiter" && (
            <>
              <ellipse ry={12} rx={r} cy={-20} fill={cfg.detail} opacity={0.5} />
              <ellipse ry={8}  rx={r} cy={15}  fill={cfg.detail} opacity={0.4} />
              <ellipse ry={6}  rx={r} cy={40}  fill={cfg.detail} opacity={0.35} />
            </>
          )}
          {planet === "earth" && (
            <>
              <ellipse rx={r * 0.4} ry={r * 0.3} cx={-20} cy={-15} fill={cfg.detail} opacity={0.9} />
              <ellipse rx={r * 0.25} ry={r * 0.2} cx={30} cy={20} fill={cfg.detail} opacity={0.8} />
            </>
          )}
        </g>
      )}

      {/* glare */}
      <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.22} fill="white" opacity={0.12} />

      {/* Saturn ring — in front of planet (lower half only) */}
      {cfg.ring && (
        <ellipse rx={r * 1.65} ry={r * 0.28} fill="none" stroke="#c8a860" strokeWidth={6} opacity={0.5}
          strokeDasharray={`${r * 1.65 * Math.PI} ${r * 1.65 * Math.PI}`}
          strokeDashoffset={r * 1.65 * Math.PI}
        />
      )}
    </g>
  );
};
