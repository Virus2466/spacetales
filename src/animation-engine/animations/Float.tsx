import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface FloatProps {
  children: React.ReactNode;
  /** Amplitude in px — default 15 */
  amplitude?: number;
  /** Period in frames — default 120 (4 s) */
  period?: number;
}

export const Float: React.FC<FloatProps> = ({
  children,
  amplitude = 15,
  period = 120,
}) => {
  const frame = useCurrentFrame();
  const cycleFrame = frame % period;

  const y = interpolate(cycleFrame, [0, period / 2, period], [0, -amplitude, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ transform: `translateY(${y}px)` }}>{children}</div>
  );
};
