import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

interface FadeInProps {
  children: React.ReactNode;
  durationInFrames?: number;
  delay?: number;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  durationInFrames = 15,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  return <div style={{ opacity }}>{children}</div>;
};
