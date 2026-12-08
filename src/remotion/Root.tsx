import React from "react";
import { Composition } from "remotion";
import { VideoComposition } from "./VideoComposition";
import { totalFrames } from "./timeline";
import { StorySchema } from "../shared/types/story";
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT } from "../shared/constants";
import storyJson from "../stories/black-hole.story.json";

// Validate the story JSON at build time
const story = StorySchema.parse(storyJson);
const durationInFrames = totalFrames(story.scenes);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const UntypedComposition = Composition as any;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <UntypedComposition
        id="BlackHoleStory"
        component={VideoComposition}
        durationInFrames={durationInFrames}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ story }}
      />
    </>
  );
};
