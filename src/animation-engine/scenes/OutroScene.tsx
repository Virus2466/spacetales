import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { DeepSpace } from "../backgrounds/DeepSpace";
import { Astronaut } from "../characters/Astronaut";
import { Float } from "../animations/Float";
import { FadeOut } from "../animations/FadeOut";
import { Caption, parseLine } from "../captions/Caption";
import { COLORS, FONT_FAMILY, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

export interface OutroSceneProps {
  endText?: string;
  subText?: string;
  captions?: string[];
}

export const OutroScene: React.FC<OutroSceneProps> = ({
  endText = "MIND. BLOWN.",
  subText,
  captions = [],
}) => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });
  const textScale = interpolate(frame, [0, 25], [0.75, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  return (
    <AbsoluteFill>
      <DeepSpace />
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        <Float amplitude={14} period={110}>
          <Astronaut
            x={VIDEO_WIDTH / 2}
            y={VIDEO_HEIGHT * 0.65}
            scale={1.6}
            pose="wave"
            expression="surprised"
          />
        </Float>
      </svg>

      {/* End text */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: 0,
          right: 0,
          padding: "0 60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          opacity: textOpacity,
          transform: `scale(${textScale})`,
          transformOrigin: "top center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 80,
            fontWeight: 900,
            color: COLORS.cosmicGold,
            textAlign: "center",
            textShadow: "0 0 60px rgba(255,209,102,0.6), 0 0 20px rgba(255,209,102,0.3)",
            lineHeight: 1.1,
          }}
        >
          {endText}
        </span>

        {subText && (
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 44,
              fontWeight: 600,
              color: COLORS.electricCyan,
              textAlign: "center",
              lineHeight: 1.3,
              textShadow: "0 0 30px rgba(85,214,255,0.4)",
            }}
          >
            {subText}
          </span>
        )}
      </div>

      {captions.map((line, i) => (
        <Caption
          key={i}
          lines={[parseLine(line)]}
          startFrame={i * 30}
          durationInFrames={60}
        />
      ))}
    </AbsoluteFill>
  );
};
