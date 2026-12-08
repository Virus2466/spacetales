import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

interface FadeOutProps {
  children: React.ReactNode;
  durationInFrames?: number;
  startAt?: number; // frame relative to Sequence start
}

export const FadeOut: React.FC<FadeOutProps> = ({
  children,
  durationInFrames = 15,
  startAt = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames: totalFrames } = useVideoConfig();
  const start = startAt || totalFrames - durationInFrames;

  const opacity = interpolate(frame, [start, start + durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.ease),
  });

  return <div style={{ opacity }}>{children}</div>;
};
