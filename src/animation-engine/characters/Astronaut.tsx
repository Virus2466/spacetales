import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { CharacterFace } from "./CharacterFace";
import { CharacterPose } from "./CharacterPose";
import { COLORS } from "../../shared/constants";
import type { Pose, Expression } from "../../shared/types/story";

export interface AstronautProps {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  pose?: Pose;
  expression?: Expression;
  /** If true, applies a gentle float animation */
  floating?: boolean;
  suitColor?: string;
}

export const Astronaut: React.FC<AstronautProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  pose = "idle",
  expression = "normal",
  floating = false,
  suitColor = "#d0d8f0",
}) => {
  const frame = useCurrentFrame();

  const floatY = floating
    ? interpolate(frame % 120, [0, 60, 120], [0, -12, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const totalY = y + floatY;

  return (
    <g transform={`translate(${x}, ${totalY}) scale(${scale}) rotate(${rotation})`}>
      {/* ── Legs ── */}
      <line x1={-10} y1={40} x2={-18} y2={90} stroke={suitColor} strokeWidth={8} strokeLinecap="round" />
      <line x1={10} y1={40} x2={18} y2={90} stroke={suitColor} strokeWidth={8} strokeLinecap="round" />
      {/* boot */}
      <ellipse cx={-18} cy={94} rx={9} ry={5} fill={suitColor} />
      <ellipse cx={18} cy={94} rx={9} ry={5} fill={suitColor} />

      {/* ── Torso ── */}
      <rect x={-22} y={-14} width={44} height={56} rx={12} ry={12} fill={suitColor} />
      {/* chest detail / life-support pack */}
      <rect x={-10} y={2} width={20} height={16} rx={4} fill={COLORS.nebulaNavy} />
      <circle cx={0} cy={10} r={4} fill={COLORS.electricCyan} opacity={0.8} />

      {/* ── Arms (via CharacterPose) ── */}
      <CharacterPose pose={pose} suitColor={suitColor} />

      {/* ── Helmet ── */}
      <circle cx={0} cy={-36} r={30} fill={suitColor} />
      {/* visor */}
      <g transform="translate(0, -36)">
        <CharacterFace expression={expression} size={44} />
      </g>
      {/* helmet highlight */}
      <circle cx={-10} cy={-50} r={8} fill="white" opacity={0.18} />
    </g>
  );
};
