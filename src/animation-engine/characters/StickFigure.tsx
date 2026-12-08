import React from "react";
import { COLORS } from "../../shared/constants";

export interface StickFigureProps {
  x?: number;
  y?: number;
  scale?: number;
  color?: string;
}

export const StickFigure: React.FC<StickFigureProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  color = COLORS.starlight,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* head */}
    <circle cx={0} cy={-50} r={12} fill="none" stroke={color} strokeWidth={3} />
    {/* body */}
    <line x1={0} y1={-38} x2={0} y2={10} stroke={color} strokeWidth={3} />
    {/* arms */}
    <line x1={0} y1={-20} x2={-24} y2={0} stroke={color} strokeWidth={3} strokeLinecap="round" />
    <line x1={0} y1={-20} x2={24} y2={0} stroke={color} strokeWidth={3} strokeLinecap="round" />
    {/* legs */}
    <line x1={0} y1={10} x2={-18} y2={50} stroke={color} strokeWidth={3} strokeLinecap="round" />
    <line x1={0} y1={10} x2={18} y2={50} stroke={color} strokeWidth={3} strokeLinecap="round" />
  </g>
);
