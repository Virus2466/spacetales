import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

interface DrawPathProps {
  /** SVG path d attribute */
  d: string;
  stroke?: string;
  strokeWidth?: number;
  durationInFrames?: number;
  delay?: number;
  width?: number;
  height?: number;
}

export const DrawPath: React.FC<DrawPathProps> = ({
  d,
  stroke = "#55D6FF",
  strokeWidth = 3,
  durationInFrames = 60,
  delay = 0,
  width = 400,
  height = 300,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [delay, delay + durationInFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.ease),
    }
  );

  // Use SVG strokeDashoffset trick — rough path length estimate
  const pathLength = 2000;
  const dashOffset = pathLength * (1 - progress);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible" }}
    >
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
      />
    </svg>
  );
};
