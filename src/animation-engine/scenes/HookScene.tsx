import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { DeepSpace } from "../backgrounds/DeepSpace";
import { Astronaut } from "../characters/Astronaut";
import { BlackHole } from "../objects/BlackHole";
import { FadeIn } from "../animations/FadeIn";
import { Float } from "../animations/Float";
import { ZoomIn } from "../animations/ZoomIn";
import { Caption, parseLine } from "../captions/Caption";
import { COLORS, FONT_FAMILY, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

export interface HookSceneProps {
  questionText: string;
  captions?: string[];
}

/**
 * 0–3 s — Hook scene.
 * Bold question text animates in, astronaut floats at bottom.
 */
export const HookScene: React.FC<HookSceneProps> = ({
  questionText,
  captions = [],
}) => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });
  const textScale = interpolate(frame, [5, 22], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  return (
    <AbsoluteFill>
      <DeepSpace />

      {/* SVG layer */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        {/* astronaut at bottom center, floating */}
        <Float amplitude={10} period={100}>
          <Astronaut
            x={VIDEO_WIDTH / 2}
            y={VIDEO_HEIGHT * 0.72}
            scale={1.4}
            pose="wave"
            expression="surprised"
            floating={false}
          />
        </Float>
      </svg>

      {/* Question text */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "0 60px",
          opacity: textOpacity,
          transform: `scale(${textScale})`,
          transformOrigin: "top center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 68,
            fontWeight: 900,
            color: COLORS.cosmicGold,
            textAlign: "center",
            lineHeight: 1.15,
            textShadow: "0 0 40px rgba(255,209,102,0.5)",
          }}
        >
          {questionText}
        </span>
      </div>

      {/* Captions */}
      {captions.map((line, i) => (
        <Caption
          key={i}
          lines={[parseLine(line)]}
          startFrame={10 + i * 30}
          durationInFrames={60}
          bottomOffset={180 + i * 70}
        />
      ))}
    </AbsoluteFill>
  );
};
