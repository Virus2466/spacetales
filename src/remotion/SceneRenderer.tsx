import React from "react";
import { AbsoluteFill } from "remotion";
import { HookScene } from "../animation-engine/scenes/HookScene";
import { PlanetIntroScene } from "../animation-engine/scenes/PlanetIntroScene";
import { CharacterExplanationScene } from "../animation-engine/scenes/CharacterExplanationScene";
import { ScientificDiagramScene } from "../animation-engine/scenes/ScientificDiagramScene";
import { OutroScene } from "../animation-engine/scenes/OutroScene";
import { DeepSpace } from "../animation-engine/backgrounds/DeepSpace";
import { CameraMove } from "../animation-engine/animations/CameraMove";
import type { Scene, VisualType } from "../shared/types/story";

// ── Scene registry ─────────────────────────────────────────────────────────────
// Maps visual.type strings → React components. AI never generates components
// directly; it only produces VisualType keys that must be in this registry.

type SceneComponent = React.FC<SceneRenderProps>;

interface SceneRenderProps {
  scene: Scene;
}

const HookAdapter: SceneComponent = ({ scene }) => (
  <HookScene
    questionText={scene.narration}
    captions={scene.captions}
  />
);

const PlanetIntroAdapter: SceneComponent = ({ scene }) => {
  const planetObj = scene.visual.objects.find((o) => o.type === "planet");
  const planet = planetObj?.type === "planet" ? planetObj.name : "generic";
  return (
    <PlanetIntroScene
      planet={planet}
      captions={scene.captions}
      backgroundVariant={scene.visual.background}
    />
  );
};

const CharacterExplanationAdapter: SceneComponent = ({ scene }) => (
  <CharacterExplanationScene
    bodyText={scene.narration}
    captions={scene.captions}
    backgroundVariant={scene.visual.background}
    astronautPose="point"
  />
);

const ScientificDiagramAdapter: SceneComponent = ({ scene }) => {
  const hasBlackHole = scene.visual.objects.some((o) => o.type === "black_hole");
  return (
    <ScientificDiagramScene
      title={scene.captions[0]}
      facts={scene.captions.slice(1)}
      captions={[]}
      backgroundVariant={scene.visual.background}
      showBlackHole={hasBlackHole}
    />
  );
};

const OutroAdapter: SceneComponent = ({ scene }) => (
  <OutroScene
    endText={scene.captions[0] ?? "MIND. BLOWN."}
    subText={scene.captions[1]}
    captions={[]}
  />
);

const FallbackAdapter: SceneComponent = ({ scene }) => (
  <AbsoluteFill>
    <DeepSpace />
  </AbsoluteFill>
);

const SCENE_REGISTRY: Record<VisualType, SceneComponent> = {
  hook: HookAdapter,
  planet_intro: PlanetIntroAdapter,
  character_explanation: CharacterExplanationAdapter,
  comparison: CharacterExplanationAdapter,     // reuse until dedicated scene is built
  scientific_diagram: ScientificDiagramAdapter,
  outro: OutroAdapter,
};

// ── SceneRenderer ─────────────────────────────────────────────────────────────
export interface SceneRendererProps {
  scene: Scene;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({ scene }) => {
  const visualType = scene.visual.type;
  const Component = SCENE_REGISTRY[visualType] ?? FallbackAdapter;
  const cameraEffect = scene.visual.cameraEffect ?? "static";

  return (
    <AbsoluteFill>
      <CameraMove effect={cameraEffect} durationInFrames={Math.round(scene.duration * 30)}>
        <Component scene={scene} />
      </CameraMove>
    </AbsoluteFill>
  );
};
