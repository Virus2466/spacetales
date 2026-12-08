import React from "react";
import { COLORS } from "../../shared/constants";

export interface CharacterArmProps {
  side: "left" | "right";
  /** Rotation around shoulder in degrees */
  rotation?: number;
  length?: number;
  color?: string;
}

export const CharacterArm: React.FC<CharacterArmProps> = ({
  side,
  rotation = 0,
  length = 42,
  color = "#d0d8f0",
}) => {
  const sign = side === "left" ? -1 : 1;
  const shoulderX = sign * 22;
  const shoulderY = -10;

  return (
    <g transform={`translate(${shoulderX}, ${shoulderY}) rotate(${rotation})`}>
      {/* upper arm */}
      <line x1={0} y1={0} x2={sign * length * 0.5} y2={length * 0.6} stroke={color} strokeWidth={7} strokeLinecap="round" />
      {/* elbow joint */}
      <circle cx={sign * length * 0.5} cy={length * 0.6} r={4} fill={color} />
      {/* forearm */}
      <line
        x1={sign * length * 0.5}
        y1={length * 0.6}
        x2={sign * length * 0.9}
        y2={length * 1.1}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* glove */}
      <circle cx={sign * length * 0.9} cy={length * 1.1} r={6} fill={COLORS.electricCyan} opacity={0.9} />
    </g>
  );
};
