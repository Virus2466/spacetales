import { FPS } from "../shared/constants";
import type { Scene } from "../shared/types/story";

export interface SceneTimeline {
  scene: Scene;
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
}

/**
 * Build a flat array of scenes with absolute frame positions.
 * All durations are in seconds; output uses frames at 30 FPS.
 */
export function buildTimeline(scenes: Scene[]): SceneTimeline[] {
  let cursor = 0;
  return scenes.map((scene) => {
    const durationInFrames = Math.round(scene.duration * FPS);
    const timeline: SceneTimeline = {
      scene,
      startFrame: cursor,
      endFrame: cursor + durationInFrames,
      durationInFrames,
    };
    cursor += durationInFrames;
    return timeline;
  });
}

/** Total duration of all scenes in frames */
export function totalFrames(scenes: Scene[]): number {
  return scenes.reduce((acc, s) => acc + Math.round(s.duration * FPS), 0);
}
