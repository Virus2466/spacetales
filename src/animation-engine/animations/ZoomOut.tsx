import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

interface ZoomOutProps {
  children: React.ReactNode;
  durationInFrames?: number;
  fromScale?: number;
  toScale?: number;
  delay?: number;
}

export const ZoomOut: React.FC<ZoomOutProps> = ({
  children,
  durationInFrames = 30,
  fromScale = 1,
  toScale = 0.6,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(
    frame,
    [delay, delay + durationInFrames],
    [fromScale, toScale],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  return (
    <div style={{ transform: `scale(${scale})` }}>{children}</div>
  );
};
