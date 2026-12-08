import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

type CameraEffect = "static" | "zoom_in" | "zoom_out" | "pan_left" | "pan_right";

interface CameraMoveProps {
  children: React.ReactNode;
  effect?: CameraEffect;
  durationInFrames?: number;
  intensity?: number; // scale multiplier for zoom; px for pan
}

export const CameraMove: React.FC<CameraMoveProps> = ({
  children,
  effect = "static",
  durationInFrames = 90,
  intensity = 1.3,
}) => {
  const frame = useCurrentFrame();

  if (effect === "static") {
    return <div style={{ width: "100%", height: "100%" }}>{children}</div>;
  }

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  let transform = "";

  switch (effect) {
    case "zoom_in":
      transform = `scale(${1 + (intensity - 1) * progress})`;
      break;
    case "zoom_out":
      transform = `scale(${intensity - (intensity - 1) * progress})`;
      break;
    case "pan_left": {
      const px = intensity * progress;
      transform = `translateX(-${px}px)`;
      break;
    }
    case "pan_right": {
      const px = intensity * progress;
      transform = `translateX(${px}px)`;
      break;
    }
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};
