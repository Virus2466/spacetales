import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface ShakeProps {
  children: React.ReactNode;
  amplitude?: number;
  speed?: number;
}

export const Shake: React.FC<ShakeProps> = ({
  children,
  amplitude = 6,
  speed = 2,
}) => {
  const frame = useCurrentFrame();
  const cycleFrame = (frame * speed) % 30;

  const x = interpolate(cycleFrame, [0, 7, 15, 22, 30], [0, amplitude, 0, -amplitude, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ transform: `translateX(${x}px)` }}>{children}</div>
  );
};
