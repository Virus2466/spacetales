import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

interface ZoomInProps {
  children: React.ReactNode;
  durationInFrames?: number;
  fromScale?: number;
  toScale?: number;
  delay?: number;
}

export const ZoomIn: React.FC<ZoomInProps> = ({
  children,
  durationInFrames = 30,
  fromScale = 0.6,
  toScale = 1,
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
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <div style={{ transform: `scale(${scale})` }}>{children}</div>
  );
};
