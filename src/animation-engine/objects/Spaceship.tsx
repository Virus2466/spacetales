import React from "react";
import { COLORS } from "../../shared/constants";

export interface SpaceshipProps {
  x?: number;
  y?: number;
  scale?: number;
}

export const Spaceship: React.FC<SpaceshipProps> = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* main hull */}
    <ellipse rx={70} ry={22} fill={COLORS.nebulaNavy} stroke={COLORS.electricCyan} strokeWidth={2} />
    {/* cockpit dome */}
    <ellipse cx={0} cy={-18} rx={28} ry={20} fill={COLORS.nebulaNavy} stroke={COLORS.electricCyan} strokeWidth={2} />
    <ellipse cx={0} cy={-20} rx={18} ry={12} fill={COLORS.electricCyan} opacity={0.3} />
    {/* engine pods */}
    <rect x={-80} y={-6} width={24} height={12} rx={6} fill="#444" stroke={COLORS.galaxyPurple} strokeWidth={1.5} />
    <rect x={56}  y={-6} width={24} height={12} rx={6} fill="#444" stroke={COLORS.galaxyPurple} strokeWidth={1.5} />
    {/* engine glow */}
    <circle cx={-80} cy={0} r={6} fill="#ff7733" opacity={0.8} />
    <circle cx={80}  cy={0} r={6} fill="#ff7733" opacity={0.8} />
    {/* running lights */}
    <circle cx={-60} cy={0} r={3} fill={COLORS.cosmicGold} opacity={0.9} />
    <circle cx={60}  cy={0} r={3} fill={COLORS.cosmicGold} opacity={0.9} />
  </g>
);
