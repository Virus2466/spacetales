import React from "react";
import { COLORS } from "../../shared/constants";

export interface MoonProps {
  x?: number;
  y?: number;
  scale?: number;
}

export const Moon: React.FC<MoonProps> = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <defs>
      <radialGradient id="moon-grad" cx="38%" cy="35%">
        <stop offset="0%"   stopColor="#d9d9d9" />
        <stop offset="100%" stopColor="#8a8a8a" />
      </radialGradient>
    </defs>
    <circle r={60} fill="url(#moon-grad)" />
    {/* craters */}
    <circle cx={-20} cy={-18} r={9}  fill="none" stroke="#999" strokeWidth={2} opacity={0.6} />
    <circle cx={15}  cy={22}  r={6}  fill="none" stroke="#999" strokeWidth={2} opacity={0.5} />
    <circle cx={-5}  cy={30}  r={4}  fill="none" stroke="#aaa" strokeWidth={1.5} opacity={0.5} />
    {/* glare */}
    <circle cx={-20} cy={-25} r={12} fill="white" opacity={0.1} />
  </g>
);
