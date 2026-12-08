import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { DeepSpace } from "../backgrounds/DeepSpace";
import { Nebula } from "../backgrounds/Nebula";
import { Planet } from "../objects/Planet";
import { Astronaut } from "../characters/Astronaut";
import { Float } from "../animations/Float";
import { FadeIn } from "../animations/FadeIn";
import { ZoomIn } from "../animations/ZoomIn";
import { Caption, parseLine } from "../captions/Caption";
import { VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";
import type { PlanetName } from "../../shared/types/story";

export interface PlanetIntroSceneProps {
  planet?: PlanetName;
  captions?: string[];
  backgroundVariant?: "deep_space" | "nebula";
}

export const PlanetIntroScene: React.FC<PlanetIntroSceneProps> = ({
  planet = "earth",
  captions = [],
  backgroundVariant = "deep_space",
}) => {
  const frame = useCurrentFrame();

  const planetScale = interpolate(frame, [0, 40], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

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
        {/* planet at center-upper */}
        <g transform={`translate(${VIDEO_WIDTH / 2}, ${VIDEO_HEIGHT * 0.42}) scale(${planetScale})`}>
          <Planet planet={planet} scale={1.2} />
        </g>

        {/* astronaut floating below planet */}
        <Float amplitude={12} period={110}>
          <Astronaut
            x={VIDEO_WIDTH / 2 - 80}
            y={VIDEO_HEIGHT * 0.72}
            scale={1.3}
            pose="point"
            expression="surprised"
          />
        </Float>
      </svg>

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
