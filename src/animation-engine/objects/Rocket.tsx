import React from "react";
import { COLORS } from "../../shared/constants";

export interface RocketProps {
  x?: number;
  y?: number;
  scale?: number;
  color?: string;
}

export const Rocket: React.FC<RocketProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  color = "#d0d8f0",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* body */}
    <rect x={-16} y={-60} width={32} height={80} rx={16} fill={color} />
    {/* nose cone */}
    <path d="M -16 -60 Q 0 -110 16 -60 Z" fill={COLORS.electricCyan} />
    {/* window */}
    <circle cx={0} cy={-30} r={9} fill={COLORS.deepSpace} stroke={COLORS.electricCyan} strokeWidth={2} />
    {/* fins */}
    <path d="M -16 20 L -32 50 L -16 40 Z" fill={COLORS.galaxyPurple} />
    <path d="M 16 20 L 32 50 L 16 40 Z" fill={COLORS.galaxyPurple} />
    {/* exhaust */}
    <ellipse cx={0} cy={22} rx={10} ry={6} fill="#ff7733" opacity={0.8} />
    <ellipse cx={0} cy={30} rx={6}  ry={4} fill="#ffaa44" opacity={0.6} />
    <ellipse cx={0} cy={38} rx={3}  ry={3} fill="#fff"    opacity={0.4} />
  </g>
);
