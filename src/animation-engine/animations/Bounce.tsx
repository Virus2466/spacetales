import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

interface BounceProps {
  children: React.ReactNode;
  /** Amplitude in px */
  amplitude?: number;
  /** Period in frames */
  period?: number;
  delay?: number;
}

export const Bounce: React.FC<BounceProps> = ({
  children,
  amplitude = 20,
  period = 40,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - delay);
  const cycleFrame = elapsed % period;

  const y = interpolate(cycleFrame, [0, period / 2, period], [-amplitude, 0, -amplitude], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.bounce),
  });

  return (
    <div style={{ transform: `translateY(${y}px)` }}>{children}</div>
  );
};
