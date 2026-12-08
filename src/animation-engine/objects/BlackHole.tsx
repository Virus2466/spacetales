import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../shared/constants";

export interface BlackHoleProps {
  x?: number;
  y?: number;
  scale?: number;
}

export const BlackHole: React.FC<BlackHoleProps> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const diskRotation = frame * 0.6;
  const outerGlowPulse = interpolate(frame % 90, [0, 45, 90], [0.6, 1.0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        {/* Accretion disk gradient */}
        <radialGradient id="accretion-grad" cx="50%" cy="50%">
          <stop offset="0%"   stopColor="#ff6b1a" stopOpacity={0} />
          <stop offset="40%"  stopColor="#ff6b1a" stopOpacity={0.9} />
          <stop offset="60%"  stopColor="#ffaa44" stopOpacity={0.6} />
          <stop offset="100%" stopColor="#ff2200" stopOpacity={0} />
        </radialGradient>
        {/* Purple outer glow */}
        <radialGradient id="bh-glow" cx="50%" cy="50%">
          <stop offset="40%"  stopColor={COLORS.galaxyPurple} stopOpacity={0} />
          <stop offset="75%"  stopColor={COLORS.galaxyPurple} stopOpacity={0.4} />
          <stop offset="100%" stopColor={COLORS.galaxyPurple} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* outer glow halo */}
      <circle r={180} fill="url(#bh-glow)" opacity={outerGlowPulse} />

      {/* accretion disk */}
      <g transform={`rotate(${diskRotation})`}>
        <ellipse rx={130} ry={28} fill="url(#accretion-grad)" opacity={0.9} />
      </g>

      {/* photon sphere — bright ring around event horizon */}
      <circle r={68} fill="none" stroke={COLORS.cosmicGold} strokeWidth={4} opacity={0.7} />

      {/* event horizon — absolute black */}
      <circle r={60} fill="#000000" />

      {/* inner glow just inside event horizon edge */}
      <circle r={62} fill="none" stroke="#ff6b1a" strokeWidth={3} opacity={0.5} />
    </g>
  );
};
