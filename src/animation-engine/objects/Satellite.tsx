import React from "react";
import { COLORS } from "../../shared/constants";

export interface SatelliteProps {
  x?: number;
  y?: number;
  scale?: number;
}

export const Satellite: React.FC<SatelliteProps> = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* body */}
    <rect x={-14} y={-14} width={28} height={28} rx={4} fill={COLORS.nebulaNavy} stroke={COLORS.electricCyan} strokeWidth={2} />
    {/* solar panels */}
    <rect x={-60} y={-6} width={42} height={12} rx={3} fill={COLORS.electricCyan} opacity={0.8} />
    <rect x={18}  y={-6} width={42} height={12} rx={3} fill={COLORS.electricCyan} opacity={0.8} />
    {/* panel lines */}
    {[-52, -44, -36, 26, 34, 42].map((cx) => (
      <line key={cx} x1={cx} y1={-6} x2={cx} y2={6} stroke={COLORS.nebulaNavy} strokeWidth={1} />
    ))}
    {/* antenna */}
    <line x1={0} y1={-14} x2={0} y2={-28} stroke={COLORS.starlight} strokeWidth={2} />
    <circle cx={0} cy={-30} r={3} fill={COLORS.cosmicGold} />
  </g>
);
