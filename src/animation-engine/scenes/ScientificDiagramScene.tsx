import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Nebula } from "../backgrounds/Nebula";
import { DeepSpace } from "../backgrounds/DeepSpace";
import { BlackHole } from "../objects/BlackHole";
import { Astronaut } from "../characters/Astronaut";
import { DrawPath } from "../animations/DrawPath";
import { FadeIn } from "../animations/FadeIn";
import { Caption, parseLine } from "../captions/Caption";
import { COLORS, FONT_FAMILY, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

export interface ScientificDiagramSceneProps {
  title?: string;
  facts?: string[];
  captions?: string[];
  backgroundVariant?: "deep_space" | "nebula";
  showBlackHole?: boolean;
}

export const ScientificDiagramScene: React.FC<ScientificDiagramSceneProps> = ({
  title,
  facts = [],
  captions = [],
  backgroundVariant = "nebula",
  showBlackHole = true,
}) => {
  const frame = useCurrentFrame();
  const BG = backgroundVariant === "nebula" ? Nebula : DeepSpace;

  return (
    <AbsoluteFill>
      <BG />
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        {showBlackHole && (
          <g transform={`translate(${VIDEO_WIDTH / 2}, ${VIDEO_HEIGHT * 0.42})`}>
            <BlackHole scale={1.1} />
          </g>
        )}

        {/* Trajectory arrow from astronaut toward black hole */}
        {showBlackHole && (
          <DrawPath
            d={`M ${VIDEO_WIDTH * 0.2} ${VIDEO_HEIGHT * 0.72} Q ${VIDEO_WIDTH * 0.4} ${VIDEO_HEIGHT * 0.55} ${VIDEO_WIDTH / 2} ${VIDEO_HEIGHT * 0.42}`}
            stroke={COLORS.electricCyan}
            strokeWidth={3}
            durationInFrames={45}
            delay={10}
            width={VIDEO_WIDTH}
            height={VIDEO_HEIGHT}
          />
        )}

        <Astronaut
          x={VIDEO_WIDTH * 0.22}
          y={VIDEO_HEIGHT * 0.72}
          scale={1.2}
          pose="scared"
          expression="scared"
          floating
        />
      </svg>

      {/* Title */}
      {title && (
        <FadeIn durationInFrames={20}>
          <div style={{
            position: "absolute",
            top: "10%",
            left: 0,
            right: 0,
            padding: "0 60px",
            textAlign: "center",
          }}>
            <span style={{
              fontFamily: FONT_FAMILY,
              fontSize: 52,
              fontWeight: 900,
              color: COLORS.cosmicGold,
              textShadow: "0 0 30px rgba(255,209,102,0.5)",
            }}>
              {title}
            </span>
          </div>
        </FadeIn>
      )}

      {/* Facts list */}
      <div style={{
        position: "absolute",
        bottom: "28%",
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}>
        {facts.map((fact, i) => (
          <FadeIn key={i} durationInFrames={15} delay={20 + i * 20}>
            <div style={{
              background: "rgba(23,35,61,0.85)",
              borderLeft: `4px solid ${COLORS.electricCyan}`,
              borderRadius: 8,
              padding: "10px 20px",
            }}>
              <span style={{
                fontFamily: FONT_FAMILY,
                fontSize: 36,
                fontWeight: 700,
                color: COLORS.starlight,
              }}>
                {fact}
              </span>
            </div>
          </FadeIn>
        ))}
      </div>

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
