import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { DeepSpace } from "../backgrounds/DeepSpace";
import { Nebula } from "../backgrounds/Nebula";
import { Astronaut } from "../characters/Astronaut";
import { Float } from "../animations/Float";
import { FadeIn } from "../animations/FadeIn";
import { Caption, parseLine } from "../captions/Caption";
import { COLORS, FONT_FAMILY, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

export interface CharacterExplanationSceneProps {
  bodyText?: string;
  captions?: string[];
  backgroundVariant?: "deep_space" | "nebula";
  astronautPose?: "idle" | "point" | "float" | "wave" | "scared";
}

export const CharacterExplanationScene: React.FC<CharacterExplanationSceneProps> = ({
  bodyText,
  captions = [],
  backgroundVariant = "deep_space",
  astronautPose = "point",
}) => {
  const frame = useCurrentFrame();
  const BG = backgroundVariant === "nebula" ? Nebula : DeepSpace;

  const textOpacity = interpolate(frame, [8, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  return (
    <AbsoluteFill>
      <BG />
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        <Float amplitude={10} period={100}>
          <Astronaut
            x={VIDEO_WIDTH / 2}
            y={VIDEO_HEIGHT * 0.6}
            scale={1.5}
            pose={astronautPose}
            expression="normal"
          />
        </Float>
      </svg>

      {/* Optional explanation text */}
      {bodyText && (
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: 0,
            right: 0,
            padding: "0 64px",
            opacity: textOpacity,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 44,
              fontWeight: 700,
              color: COLORS.electricCyan,
              lineHeight: 1.3,
              textShadow: "0 2px 20px rgba(85,214,255,0.4)",
            }}
          >
            {bodyText}
          </span>
        </div>
      )}

      {captions.map((line, i) => (
        <Caption
          key={i}
          lines={[parseLine(line)]}
          startFrame={i * 25}
          durationInFrames={55}
        />
      ))}
    </AbsoluteFill>
  );
};
