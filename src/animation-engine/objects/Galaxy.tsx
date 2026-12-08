import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../shared/constants";

export interface GalaxyProps {
  x?: number;
  y?: number;
  scale?: number;
}

export const Galaxy: React.FC<GalaxyProps> = ({ x = 0, y = 0, scale = 1 }) => {
  const frame = useCurrentFrame();
  const rotation = frame * 0.08;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rotation})`}>
      <defs>
        <radialGradient id="galaxy-grad" cx="50%" cy="50%">
          <stop offset="0%"   stopColor="white"              stopOpacity={0.9} />
          <stop offset="30%"  stopColor={COLORS.electricCyan} stopOpacity={0.7} />
          <stop offset="70%"  stopColor={COLORS.galaxyPurple} stopOpacity={0.5} />
          <stop offset="100%" stopColor={COLORS.deepSpace}    stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* core */}
      <ellipse rx={24} ry={16} fill="url(#galaxy-grad)" />
      {/* spiral arms — approximated with arcs */}
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M 0 0 Q 50 -20 90 10 Q 130 40 160 20"
            fill="none"
            stroke={COLORS.galaxyPurple}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.5}
          />
          <path
            d="M 0 0 Q 50 -20 90 10 Q 130 40 160 20"
            fill="none"
            stroke="white"
            strokeWidth={1.5}
            strokeLinecap="round"
            opacity={0.3}
          />
        </g>
      ))}
    </g>
  );
};
