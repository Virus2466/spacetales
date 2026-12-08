import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../shared/constants";

export interface StarProps {
  x?: number;
  y?: number;
  radius?: number;
  color?: string;
  twinkle?: boolean;
  twinkleSeed?: number;
}

export const Star: React.FC<StarProps> = ({
  x = 0,
  y = 0,
  radius = 2,
  color = COLORS.starlight,
  twinkle = true,
  twinkleSeed = 0,
}) => {
  const frame = useCurrentFrame();
  const period = 60 + (twinkleSeed % 40);
  const opacity = twinkle
    ? interpolate((frame + twinkleSeed * 7) % period, [0, period / 2, period], [0.4, 1, 0.4], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return <circle cx={x} cy={y} r={radius} fill={color} opacity={opacity} />;
};
