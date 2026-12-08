import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { CharacterArm } from "./CharacterArm";
import { COLORS } from "../../shared/constants";

export type Pose = "idle" | "point" | "float" | "wave" | "scared";

export interface CharacterPoseProps {
  pose: Pose;
  suitColor?: string;
}

/**
 * Returns arm rotations and body tilt for a given pose.
 * Keeps pose logic in one place so Astronaut stays clean.
 */
export const CharacterPose: React.FC<CharacterPoseProps> = ({
  pose,
  suitColor = "#d0d8f0",
}) => {
  const frame = useCurrentFrame();

  // Wave — oscillate left arm
  const waveAngle =
    pose === "wave"
      ? interpolate(frame % 40, [0, 20, 40], [-30, 30, -30], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const leftArmRotation =
    pose === "point" ? -60 : pose === "scared" ? -80 : pose === "wave" ? waveAngle : -15;
  const rightArmRotation =
    pose === "point" ? 60 : pose === "scared" ? 80 : pose === "wave" ? 15 : 20;

  return (
    <g>
      <CharacterArm side="left" rotation={leftArmRotation} color={suitColor} />
      <CharacterArm side="right" rotation={rightArmRotation} color={suitColor} />
    </g>
  );
};
