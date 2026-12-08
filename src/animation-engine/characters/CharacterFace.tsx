import React from "react";
import { COLORS } from "../../shared/constants";

export interface CharacterFaceProps {
  expression?: "normal" | "surprised" | "scared";
  size?: number;
}

/**
 * Visor/face inside the astronaut helmet.
 * Rendered as an SVG group — compose inside Astronaut.
 */
export const CharacterFace: React.FC<CharacterFaceProps> = ({
  expression = "normal",
  size = 44,
}) => {
  const r = size / 2;

  const eyeY = -r * 0.1;
  const eyeOffsetX = r * 0.28;
  const eyeSize = expression === "surprised" || expression === "scared" ? r * 0.18 : r * 0.12;

  const mouthY = r * 0.3;
  const mouthWidth = r * 0.4;

  const mouthPath =
    expression === "surprised"
      ? `M ${-mouthWidth * 0.5} ${mouthY} a ${mouthWidth * 0.5} ${r * 0.2} 0 0 0 ${mouthWidth} 0`
      : expression === "scared"
      ? `M ${-mouthWidth * 0.5} ${mouthY + r * 0.1} a ${mouthWidth * 0.5} ${r * 0.15} 0 0 1 ${mouthWidth} 0`
      : `M ${-mouthWidth * 0.5} ${mouthY} q ${mouthWidth * 0.5} ${r * 0.2} ${mouthWidth} 0`;

  return (
    <g>
      {/* visor dark background */}
      <ellipse rx={r} ry={r * 0.85} fill="#1a2540" opacity={0.9} />
      {/* eyes */}
      <circle cx={-eyeOffsetX} cy={eyeY} r={eyeSize} fill={COLORS.electricCyan} />
      <circle cx={eyeOffsetX} cy={eyeY} r={eyeSize} fill={COLORS.electricCyan} />
      {/* pupils */}
      <circle cx={-eyeOffsetX} cy={eyeY} r={eyeSize * 0.5} fill="#0a1120" />
      <circle cx={eyeOffsetX} cy={eyeY} r={eyeSize * 0.5} fill="#0a1120" />
      {/* mouth */}
      <path d={mouthPath} stroke={COLORS.starlight} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </g>
  );
};
