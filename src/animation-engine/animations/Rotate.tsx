import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface RotateProps {
  children: React.ReactNode;
  /** Speed in degrees per frame — default 0.3 */
  speed?: number;
  /** Starting angle in degrees */
  startAngle?: number;
}

export const Rotate: React.FC<RotateProps> = ({
  children,
  speed = 0.3,
  startAngle = 0,
}) => {
  const frame = useCurrentFrame();
  const angle = startAngle + frame * speed;

  return (
    <div style={{ transform: `rotate(${angle}deg)` }}>{children}</div>
  );
};
