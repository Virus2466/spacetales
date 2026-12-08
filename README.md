# SpaceTales 🚀

**Automated 2D animated YouTube Shorts generator — space storytelling**

> Stack: Remotion · React · TypeScript  
> Output: 1080 × 1920 MP4 (9:16 YouTube Shorts)

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Open the Remotion Studio (live preview)
npm run start

# 3. Render the black-hole story to MP4
npm run render
```

The rendered file will be written to `out/black-hole.mp4`.

---

## Project structure

```
spacetales/
├── src/
│   ├── remotion/              # Remotion entry, Root, VideoComposition, SceneRenderer, timeline
│   ├── animation-engine/
│   │   ├── animations/        # FadeIn, FadeOut, Float, Rotate, ZoomIn, ZoomOut, Bounce, Shake, DrawPath, CameraMove
│   │   ├── characters/        # Astronaut, StickFigure, CharacterFace, CharacterArm, CharacterPose
│   │   ├── objects/           # Planet, Star, Moon, BlackHole, Rocket, Satellite, Galaxy, Spaceship
│   │   ├── backgrounds/       # DeepSpace, Nebula, StarField
│   │   ├── scenes/            # HookScene, PlanetIntroScene, CharacterExplanation, ScientificDiagram, Outro
│   │   └── captions/          # Caption component with highlight support
│   ├── shared/
│   │   ├── constants/         # Colors, FPS, dimensions
│   │   └── types/story.ts     # Zod schemas + derived TypeScript types
│   └── stories/               # JSON story files (the "script" for each video)
│       └── black-hole.story.json
├── remotion.config.ts
├── tsconfig.json
└── package.json
```

---

## Architecture

```
Story JSON  ──►  StorySchema (Zod validate)
                      │
                      ▼
              VideoComposition
                      │
          ┌───────────▼───────────┐
          │  buildTimeline()       │  ← converts seconds → frames
          │  Sequence per scene    │
          └───────────▼───────────┘
                 SceneRenderer
                      │
              Scene Registry Map
              (VisualType → Component)
                      │
         ┌────────────▼────────────┐
         │  Scene Component        │
         │  (HookScene, etc.)      │
         │  + CameraMove wrapper   │
         └────────────▼────────────┘
              Background + SVG objects
              + Caption overlay
```

**Key architectural decisions:**

| Decision | Rationale |
|---|---|
| AI never generates JSX | Story JSON → validated schema → component registry only |
| SVG for all characters/objects | Frame-accurate, independently animatable, no image files needed |
| Deterministic animations | Every value is a pure function of `useCurrentFrame()` |
| Zod validation at startup | Corrupt/unknown scene types are caught before rendering |
| Scene registry pattern | Unknown visual types trigger fallback, never a crash |

---

## Adding a new story

1. Create a new `.json` file in `src/stories/` following the `StorySchema`.
2. Add a new `<Composition>` entry in [`src/remotion/Root.tsx`](src/remotion/Root.tsx) pointing to your new JSON.
3. Run `npm run start` to preview, then `npx remotion render src/remotion/index.ts YourCompositionId out/your-story.mp4` to export.

### Story JSON schema (key fields)

```jsonc
{
  "title": "...",
  "topic": "...",
  "duration": 30,          // total seconds (informational)
  "scenes": [
    {
      "id": "scene-01",
      "duration": 4,        // seconds — drives Remotion Sequence length
      "narration": "...",   // spoken text (future TTS input)
      "visual": {
        "type": "hook",     // one of: hook | planet_intro | character_explanation | comparison | scientific_diagram | outro
        "background": "deep_space",
        "objects": [...],
        "cameraEffect": "zoom_in"
      },
      "captions": ["Line **highlighted** word"],  // ** = gold highlight
      "soundEffects": []
    }
  ]
}
```

---

## Visual design palette

| Purpose | Name | Hex |
|---|---|---|
| Primary background | Deep Space | `#080D1B` |
| Secondary background | Nebula Navy | `#17233D` |
| Main text | Starlight | `#FFFFFF` |
| Important facts | Cosmic Gold | `#FFD166` |
| Scientific info | Electric Cyan | `#55D6FF` |
| Mystery / danger | Galaxy Purple | `#A78BFA` |

---

## Development roadmap

| Phase | Status | Goal |
|---|---|---|
| **Phase 1** — Animation foundation | ✅ Complete | Remotion + SVG characters + scene templates |
| **Phase 2** — Story Engine | 🔜 Next | LLM → validated scene JSON |
| **Phase 3** — Narration & audio | 🔜 Planned | TTS + audio sync + captions |
| **Phase 4** — Video production UI | 🔜 Planned | Next.js studio, scene regeneration |
| **Phase 5** — Advanced features | 🔜 Planned | Camera moves, AI illustrations, thumbnail gen |

---

## Rendering commands

```bash
# Preview in browser
npx remotion studio src/remotion/index.ts

# Render specific composition
npx remotion render src/remotion/index.ts BlackHoleStory out/black-hole.mp4

# Render with explicit codec
npx remotion render src/remotion/index.ts BlackHoleStory out/black-hole.mp4 --codec=h264
```

---

## License

> ⚠️ **Remotion licensing:** Remotion requires a paid license for companies with >3 employees or for commercial use. Review [remotion.dev/license](https://www.remotion.dev/license) before deploying commercially.

All SVG assets in this repository are original works created for this project.
