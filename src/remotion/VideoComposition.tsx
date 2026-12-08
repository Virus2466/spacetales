import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SceneRenderer } from "./SceneRenderer";
import { buildTimeline } from "./timeline";
import type { Story } from "../shared/types/story";

export interface VideoCompositionProps {
  story: Story;
}

export const VideoComposition: React.FC<VideoCompositionProps> = ({ story }) => {
  const timeline = buildTimeline(story.scenes);

  return (
    <AbsoluteFill style={{ background: "#080D1B" }}>
      {timeline.map(({ scene, startFrame, durationInFrames }) => (
        <Sequence
          key={scene.id}
          from={startFrame}
          durationInFrames={durationInFrames}
        >
          <SceneRenderer scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
