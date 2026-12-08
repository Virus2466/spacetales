# SpaceTales --- Automated 2D Animated YouTube Shorts Generator

**Project specification**\
**Stack:** Remotion, React, TypeScript\
**Theme:** Space, science, astronomy and imaginative storytelling\
**Primary output:** Narrated 9:16 animated YouTube Shorts

------------------------------------------------------------------------

## 1. Product vision

Build a story-to-video generation system that accepts a written story or
story idea and automatically produces a polished, narrated, 2D animated
video.

The visual identity should resemble a minimalist 2D animated explainer
or illustrated comic: stick figures, expressive astronaut characters,
planets, spaceships, stars, hand-drawn elements, animated diagrams and
smooth scene transitions.

This should not be a conventional video editor built around pre-rendered
clips. It should be a **procedural animation engine**. The user provides
a story; the system analyses it, creates scenes, assigns visual elements
and animations, generates narration, synchronizes captions and audio,
and renders the complete video through Remotion.

The system should be reusable: different stories should produce
different videos while retaining a consistent visual identity.

### Example input

> What if you fell into a black hole? The moment you cross the event
> horizon, escaping becomes impossible. Gravity stretches your body like
> spaghetti, while time appears to slow down for an observer watching
> from far away.

### Expected output

-   A 30--60 second vertical animated video.
-   Narration explaining the story.
-   Animated stick-figure astronauts and space objects.
-   Scene-specific illustrations and animations.
-   Background music and contextual sound effects.
-   Subtitles synchronized with narration.
-   An MP4 ready for YouTube Shorts.

## 2. Product requirements

### 2.1 Functional requirements

  -----------------------------------------------------------------------
  Feature                             Requirement
  ----------------------------------- -----------------------------------
  Story input                         Accept free-form text or a story
                                      idea

  Story processing                    Divide the story into logical
                                      scenes

  Scene generation                    Convert each scene into structured
                                      visual instructions

  Character system                    Reusable stick figures and
                                      astronaut characters

  Animation                           Generate motion using reusable
                                      animation components

  Narration                           Generate voiceover from the story

  Subtitles                           Automatically synchronize captions

  Audio                               Background music and contextual
                                      sound effects

  Rendering                           Render the final MP4 through
                                      Remotion

  Preview                             Preview the video before exporting

  Configuration                       Allow voice, theme and duration
                                      changes
  -----------------------------------------------------------------------

### 2.2 Non-functional requirements

-   Consistent visual style across videos.
-   Deterministic rendering: the same input and assets should produce
    the same output.
-   Modular architecture: adding animations should not require rewriting
    the renderer.
-   Reuse assets to reduce rendering time.
-   Handle invalid story structures and missing assets gracefully.
-   Use assets with appropriate usage rights.
-   Validate AI-generated output before rendering.

## 3. Visual design language

The visual identity is one of the most important parts of this project.
Videos should look like a recognizable animated series, not generic
AI-generated slideshows.

### 3.1 Art direction

**Backgrounds** - Dark navy or almost-black space backgrounds. - Small
stars, subtle nebulae, planets and glowing celestial objects. -
Occasional parallax movement in star fields.

**Characters** - Simple stick figures with expressive heads and thin
limbs. - Optional astronaut helmets and spacesuits. - Minimal facial
features, readable silhouettes and expressive poses. - A recurring
astronaut should act as the viewer's guide through the universe.

**Space objects** - Planets, moons, stars, black holes, satellites,
rockets, galaxies and spacecraft. - Primarily vector-based, with
restrained glow and shading.

**Typography** - Large, bold, readable sans-serif text. - Highlight
important words using yellow, cyan or purple. - Candidate fonts: Inter,
Nunito Sans or Poppins.

### 3.2 Color palette

  Purpose                  Color           Hex
  ------------------------ --------------- -----------
  Primary background       Deep Space      `#080D1B`
  Secondary background     Nebula Navy     `#17233D`
  Main text                Starlight       `#FFFFFF`
  Important facts          Cosmic Gold     `#FFD166`
  Scientific information   Electric Cyan   `#55D6FF`
  Mystery / danger         Galaxy Purple   `#A78BFA`

Use gold for important facts, cyan for scientific information and purple
for mysterious or dangerous space phenomena.

### 3.3 Character system

Create one primary recurring character: an astronaut who guides viewers
through the universe.

Character design: - Circular helmet. - White or light-grey spacesuit. -
Dark visor. - Thin articulated arms and legs. - Simple face or visor
expressions. - Several standard body poses and hand gestures.

Build characters using SVG elements rather than generating a separate
static image for every scene. Individual body parts should be
independently animatable: - Rotate arms and legs. - Tilt the head. -
Rotate the body. - Simulate floating. - Change facial expressions. -
Scale the character to simulate distance.

**Design decision:** SVG is the primary character representation because
it provides precise control and makes reusable animation
straightforward.

### 3.4 Animation style

The animation should feel like a 2D educational cartoon.

  Technique                Usage
  ------------------------ ---------------------------------------------
  Position interpolation   Characters moving through space
  Spring animation         Bouncing text and objects
  Rotation                 Floating astronauts and planets
  Scale transitions        Zooming into planets or black holes
  Opacity transitions      Scene changes and object appearances
  SVG path animation       Drawing lines, trajectories and arrows
  Parallax                 Background stars moving at different speeds
  Camera movement          Zooming and panning across scenes

Avoid overly complex animation. The appeal should come from good timing,
interesting illustrations and storytelling.

### 3.5 Visual references

Study these channels for visual inspiration: - **Kurzgesagt:** colorful
science storytelling and visual explanations. - **MinutePhysics:**
simple characters and visual explanations. - **The Infographics Show:**
scene-driven storytelling and character animation.

Use these as references, not as assets or templates to reproduce.
Develop original characters, compositions and a distinct visual
identity.

## 4. Video format and storytelling structure

### 4.1 Output specifications

  Property           Specification
  ------------------ ------------------------------
  Resolution         1080 × 1920
  Aspect ratio       9:16
  Frame rate         30 FPS
  Duration           30--60 seconds, configurable
  Format             MP4
  Video codec        H.264
  Audio codec        AAC
  Subtitle style     Animated captions
  Primary platform   YouTube Shorts

### 4.2 Story structure

Use this five-part storytelling formula as a guideline:

1.  **Hook --- 0--3 seconds:** Start with a surprising question or
    statement. Example: "What happens if you fall into a black hole?"
2.  **Setup --- 3--10 seconds:** Introduce the situation and main
    character. Example: an astronaut approaches a massive black hole.
3.  **Explanation --- 10--30 seconds:** Explain the scientific concept
    through illustrations and animations.
4.  **Twist --- 30--45 seconds:** Reveal an unexpected or fascinating
    detail.
5.  **Ending --- 45--60 seconds:** End with a memorable conclusion or
    interesting question.

The story engine should adapt scene count and duration to the story
rather than rigidly enforcing these timings.

## 5. System architecture

Separate the application into three major systems:

1.  **Story Engine:** Understands the story and converts it into scenes.
2.  **Animation Engine:** Converts scenes into animated visual elements.
3.  **Rendering Engine:** Combines animations, narration, music and
    subtitles into a video.

### 5.1 High-level pipeline

``` text
User enters story
       |
       v
Story Processing Engine
       |
       v
Story Analysis / Scene Breakdown
       |
       v
Structured Story JSON
       |
       +--------------------------+
       |                          |
       v                          v
Scene / Visual Generator     Narration Generator
       |                          |
       v                          v
Visual Instruction JSON      TTS Audio
       |                          |
       v                          |
Animation Component Mapper       |
       |                          |
       v                          v
Remotion Scene Components --> Audio Synchronization
                    |              |
                    +-------+------+
                            |
                   Music and SFX Library
                            |
                            v
                     Video Composition
                            |
                            v
                     Remotion Renderer
                            |
                            v
                         Final MP4
```

### 5.2 Story Engine

The Story Engine receives the original story and converts it into a
structured representation. It should not directly generate React
components or arbitrary JavaScript. It should generate JSON describing
what needs to happen.

Example intermediate output:

``` json
{
  "title": "What If You Landed on Saturn?",
  "topic": "Saturn",
  "category": "space",
  "duration": 45,
  "tone": "curious",
  "narration": {
    "voice": "narrator-01",
    "language": "en"
  },
  "scenes": [
    {
      "id": "scene-01",
      "duration": 5,
      "narration": "Imagine landing on Saturn.",
      "visual": {
        "type": "planet_intro",
        "background": "deep_space",
        "objects": [
          {
            "type": "planet",
            "name": "saturn",
            "position": "center",
            "animation": "slow_rotate"
          },
          {
            "type": "astronaut",
            "position": "bottom",
            "animation": "float"
          }
        ]
      },
      "captions": ["WHAT IF YOU LANDED", "ON SATURN?"],
      "soundEffects": ["space_ambience"]
    },
    {
      "id": "scene-02",
      "duration": 7,
      "narration": "At first, you might think its surface looks solid.",
      "visual": {
        "type": "character_explanation",
        "background": "deep_space",
        "objects": [
          {
            "type": "astronaut",
            "animation": "point"
          },
          {
            "type": "saturn",
            "animation": "zoom_in"
          }
        ]
      },
      "captions": ["IT LOOKS SOLID..."],
      "soundEffects": []
    }
  ]
}
```

The JSON is the contract between the Story Engine and Animation Engine.

The AI decides what a scene represents; the animation system decides how
to render it. This prevents arbitrary generated code from breaking the
renderer.

### 5.3 Story processing pipeline

1.  Receive the user's story.
2.  Correct grammatical issues without changing the intended meaning.
3.  Identify the main topic and scientific concepts.
4.  Break the story into scenes.
5.  Write narration for each scene.
6.  Assign a visual concept to every scene.
7.  Identify characters and objects required.
8.  Select animations from the available animation library.
9.  Estimate scene durations.
10. Generate structured JSON.
11. Validate the JSON against a schema.

Use Zod to validate generated output before passing it to Remotion.

### 5.4 Animation Engine

The Animation Engine converts structured visual instructions into actual
animations. It should have a library of reusable components.

Suggested component hierarchy:

``` text
src/
├── animations/
│   ├── FadeIn.tsx
│   ├── FadeOut.tsx
│   ├── Float.tsx
│   ├── Rotate.tsx
│   ├── ZoomIn.tsx
│   ├── ZoomOut.tsx
│   ├── Bounce.tsx
│   ├── Shake.tsx
│   ├── DrawPath.tsx
│   └── CameraMove.tsx
│
├── characters/
│   ├── Astronaut.tsx
│   ├── StickFigure.tsx
│   ├── CharacterFace.tsx
│   ├── CharacterArm.tsx
│   └── CharacterPose.tsx
│
├── objects/
│   ├── Planet.tsx
│   ├── Star.tsx
│   ├── Moon.tsx
│   ├── BlackHole.tsx
│   ├── Rocket.tsx
│   ├── Satellite.tsx
│   ├── Galaxy.tsx
│   └── Spaceship.tsx
│
├── backgrounds/
│   ├── DeepSpace.tsx
│   ├── Nebula.tsx
│   └── StarField.tsx
│
├── scenes/
│   ├── HookScene.tsx
│   ├── PlanetIntroScene.tsx
│   ├── CharacterExplanationScene.tsx
│   ├── ComparisonScene.tsx
│   ├── ScientificDiagramScene.tsx
│   └── OutroScene.tsx
│
└── composition/
    ├── VideoComposition.tsx
    └── SceneRenderer.tsx
```

Example astronaut props:

``` ts
type AstronautProps = {
  x: number;
  y: number;
  scale: number;
  rotation?: number;
  pose: "idle" | "point" | "float" | "wave" | "scared";
  expression?: "normal" | "surprised" | "scared";
};
```

Example planet props:

``` ts
type PlanetProps = {
  planet: "earth" | "mars" | "saturn" | "jupiter";
  x: number;
  y: number;
  scale: number;
  rotationSpeed?: number;
};
```

### 5.5 Scene Renderer

The Scene Renderer interprets visual JSON and maps it to React
components.

For example:

``` json
{
  "type": "planet_intro",
  "objects": [
    {
      "type": "astronaut",
      "animation": "float"
    },
    {
      "type": "planet",
      "name": "saturn",
      "animation": "slow_rotate"
    }
  ]
}
```

The renderer maps those instructions to components:

``` tsx
<PlanetIntroScene>
  <Astronaut pose="float" />
  <Planet planet="saturn" />
</PlanetIntroScene>
```

Implement a component registry rather than dynamically importing
arbitrary components based on AI-generated strings:

``` tsx
const sceneRegistry = {
  planet_intro: PlanetIntroScene,
  character_explanation: CharacterExplanationScene,
  comparison: ComparisonScene,
  scientific_diagram: ScientificDiagramScene,
  outro: OutroScene,
};
```

Unknown scene types should trigger a validation error or a fallback
scene, not a rendering crash.

## 6. Remotion implementation

Remotion allows animations to be expressed through React components and
frame-based timing.

Official resources: - [Remotion
Compositions](https://www.remotion.dev/docs/composition) - [Remotion API
reference](https://www.remotion.dev/docs)

### 6.1 Main composition

Create a single main composition that receives the complete story JSON.

Illustrative implementation:

``` tsx
import {
  AbsoluteFill,
  Sequence,
} from "remotion";

export const VideoComposition = ({ story }) => {
  let currentFrame = 0;

  return (
    <AbsoluteFill>
      {story.scenes.map((scene) => {
        const durationInFrames = scene.duration * 30;
        const startFrame = currentFrame;

        currentFrame += durationInFrames;

        return (
          <Sequence
            key={scene.id}
            from={startFrame}
            durationInFrames={durationInFrames}
          >
            <SceneRenderer scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
```

This is illustrative code. Production implementation should calculate
total duration through a shared timeline utility and validate all scene
durations.

### 6.2 Frame-based animation

Every animation should be calculated from the current frame.

Example floating animation:

``` tsx
import {
  useCurrentFrame,
  interpolate,
} from "remotion";

export const Float = ({ children }) => {
  const frame = useCurrentFrame();

  const y = interpolate(
    frame % 120,
    [0, 60, 120],
    [0, -15, 0]
  );

  return (
    <div
      style={{
        transform: `translateY(${y}px)`,
      }}
    >
      {children}
    </div>
  );
};
```

Animations must be deterministic and independent of real-time playback
speed.

### 6.3 Timeline management

Each scene should have: - Start frame. - End frame. - Duration. -
Narration start and end. - Animation start and end. - Subtitle timing. -
Audio cues.

At 30 FPS:

  Duration       Frames
  ------------ --------
  3 seconds          90
  5 seconds         150
  10 seconds        300
  15 seconds        450
  30 seconds        900
  60 seconds       1800

Do not assume every scene needs an equal duration. Scene durations
should be based on narration length and visual complexity.

### 6.4 Camera system

Build a reusable camera system supporting: - Static camera. - Zoom in
and zoom out. - Horizontal and vertical pan. - Follow character. - Focus
on object.

For example, a black-hole scene could start with a wide shot of an
astronaut, then zoom towards the black hole while the astronaut moves
closer.

Use a shared camera transform applied to a scene container instead of
implementing camera movement separately in every scene.

## 7. Audio and narration system

Audio quality is extremely important. Separate narration, background
music and sound effects.

### 7.1 Text-to-speech options

Evaluate these providers:

**Kokoro** - Open-weight TTS model. - Natural-sounding speech. - Can run
locally with compatible hardware. - Recommended as the first local
option to evaluate.

Repository: https://github.com/hexgrad/kokoro

**Piper** - Lightweight local TTS. - Works offline. - Useful for a
self-hosted pipeline. - Voice quality varies by model.

Repository: https://github.com/OHF-Voice/piper1-gpl

**ElevenLabs** - High-quality narration. - Multiple voice options. -
Convenient API integration. - Free usage is limited and subject to
current plan terms.

Website: https://elevenlabs.io/

Design a provider-independent TTS interface. Start by testing Kokoro
locally, then compare it with Piper and ElevenLabs. Do not couple the
video renderer to one TTS provider.

### 7.2 Audio pipeline

``` text
Scene narration text
        |
        v
TTS provider
        |
        v
Generate audio per scene
        |
        v
Audio files
        |
        v
Duration analysis / alignment
        |
        v
Timeline synchronization
        |
        v
Remotion audio tracks
        |
        +---- Background music
        |
        +---- Sound effects
        |
        v
Final video
```

Generate narration per scene rather than as one large audio file.

Benefits: - Easier synchronization. - Individual scene regeneration. -
Easier subtitle generation. - Better control over pacing. - Simpler
error recovery.

### 7.3 Music and sound-effect resources

  --------------------------------------------------------------------------------------
  Resource                Best use                Website
  ----------------------- ----------------------- --------------------------------------
  YouTube Audio Library   Background music and    https://www.youtube.com/audiolibrary
                          SFX                     

  Pixabay                 Music and sound effects https://pixabay.com/music/

  Mixkit                  Cinematic SFX and music https://mixkit.co/

  Freesound               Specific sound effects  https://freesound.org/
  --------------------------------------------------------------------------------------

The YouTube Audio Library is a good first choice for YouTube publishing.
Some Creative Commons tracks require attribution. For every downloaded
asset, inspect its individual licence. Do not assume all files are
commercially usable.

### 7.4 Space-themed sound design

Build a reusable sound library: - Deep ambient space drone. - Electronic
hum. - Soft whoosh. - Cinematic impact. - Radar beep. - Rocket launch. -
Low-frequency rumble. - Sci-fi interface sound. - Rising tension effect.

Use sound effects only when they support the scene. Space is a vacuum,
so avoid presenting ordinary sound propagation through space as
scientifically accurate.

### 7.5 Audio mixing

Suggested starting mix levels (adjust by listening):

  Audio                Starting level
  ------------------ ----------------
  Narration                      100%
  Background music            10--18%
  Sound effects               20--40%

These are relative starting values, not loudness standards. Normalize
narration, avoid clipping and duck background music whenever narration
is present.

## 8. Subtitle and caption system

Captions should be part of the visual identity, not ordinary subtitles
placed at the bottom.

Recommended design: - Maximum two lines. - Large, bold text. - White
text with selected words highlighted yellow. - Slight scale-in
animation. - Positioned in the lower-middle safe area. - Avoid covering
the astronaut or important visual objects.

Implement two caption modes:

**Narration captions:** Display the exact spoken words, synchronized to
the audio.

**Emphasis captions:** Display important phrases such as "IMPOSSIBLE TO
ESCAPE" or "THE EVENT HORIZON".

For accurate synchronization, use word-level timestamps from the TTS
provider where available. Otherwise, use forced alignment or speech
recognition to derive timestamps. Do not simply divide a sentence into
equal-duration words.

## 9. Asset management system

Use a centralized asset library. The AI should select from available
assets and reusable vector components rather than inventing a new visual
for every scene.

### 9.1 Asset categories

``` text
public/
└── assets/
    ├── characters/
    │   ├── astronaut/
    │   └── stick-figures/
    ├── planets/
    │   ├── earth.svg
    │   ├── mars.svg
    │   ├── saturn.svg
    │   └── jupiter.svg
    ├── space/
    │   ├── black-hole.svg
    │   ├── galaxy.svg
    │   ├── rocket.svg
    │   └── satellite.svg
    ├── backgrounds/
    │   ├── deep-space.svg
    │   └── nebula.svg
    └── audio/
        ├── music/
        ├── narration/
        └── sfx/
```

### 9.2 Asset generation strategy

Use three methods:

1.  **SVG components:** Characters, planets, arrows, diagrams and
    scientific illustrations.
2.  **Generated illustrations:** More complicated backgrounds, galaxies,
    nebulae and occasional detailed objects.
3.  **Downloaded audio assets:** Music, ambience and sound effects with
    verified licences.

SVG should be the default for elements that need animation. Generated
raster illustrations should be used sparingly because they are harder to
animate individually and can create visual inconsistencies.

### 9.3 Asset registry

Maintain a registry describing every asset:

``` ts
type AssetDefinition = {
  id: string;
  type: "character" | "planet" | "background" | "audio";
  path: string;
  tags: string[];
  animationSupport: string[];
};
```

Example Saturn tags: - planet - gas-giant - rings - space - solar-system

The Story Engine can use these tags to find appropriate assets.

## 10. Complete project structure

Use TypeScript throughout the project.

``` text
spacetales/
│
├── public/
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── StoryInput.tsx
│   │       ├── VideoPreview.tsx
│   │       └── ExportPanel.tsx
│   │
│   ├── story-engine/
│   │   ├── generateStory.ts
│   │   ├── generateScenes.ts
│   │   ├── generateVisuals.ts
│   │   ├── prompts/
│   │   └── schemas/
│   │
│   ├── animation-engine/
│   │   ├── animations/
│   │   ├── characters/
│   │   ├── objects/
│   │   ├── backgrounds/
│   │   ├── scenes/
│   │   └── registry/
│   │
│   ├── audio-engine/
│   │   ├── providers/
│   │   ├── narration.ts
│   │   ├── subtitles.ts
│   │   ├── soundEffects.ts
│   │   └── audioMixer.ts
│   │
│   ├── remotion/
│   │   ├── Root.tsx
│   │   ├── VideoComposition.tsx
│   │   ├── SceneRenderer.tsx
│   │   └── timeline.ts
│   │
│   ├── shared/
│   │   ├── types/
│   │   ├── constants/
│   │   └── utils/
│   │
│   └── server/
│       ├── jobs/
│       ├── render.ts
│       └── storage.ts
│
├── generated/
│   ├── stories/
│   ├── audio/
│   └── videos/
│
├── package.json
├── tsconfig.json
└── remotion.config.ts
```

The frontend is optional in the earliest development stage. Initially,
provide the story through a JSON file or CLI command and focus on
building the video generation engine.

## 11. User interface design

Eventually, the application should have a simple dark-mode story studio.

### Main screen

**SPACETALES --- STORY STUDIO**

-   Story input area.
-   Video duration selector.
-   Narration voice selector.
-   Visual theme selector.
-   Generate story button.
-   Scene breakdown preview.
-   Video preview.
-   Regenerate individual scene.
-   Regenerate narration.
-   Export MP4.

A particularly useful feature is regenerating one scene without
regenerating the entire video. For example, if the black-hole
illustration looks wrong, the user should be able to regenerate only
that scene.

The frontend is a later phase; it is not required for the first working
prototype.

## 12. Development roadmap

Build incrementally. Do not begin by implementing AI story generation,
frontend, TTS and rendering simultaneously.

### Phase 1 --- Animation foundation

**Goal:** Produce an attractive animated video without AI.

Tasks: - Set up React and Remotion. - Create the vertical video
composition. - Implement the astronaut SVG. - Implement planets, stars
and backgrounds. - Implement floating, rotation, zoom and transitions. -
Create 4--5 reusable scene templates. - Render a manually scripted
30-second video.

**Deliverable:** A complete animated space video generated entirely
through code.

### Phase 2 --- Story Engine

**Goal:** Convert stories into structured scene JSON.

Tasks: - Integrate an LLM API. - Create the story analysis prompt. -
Implement scene breakdown. - Generate visual instructions. - Implement
Zod validation. - Map scene types to animation components. - Handle
invalid or unsupported scene instructions.

**Deliverable:** Enter a story and automatically generate an animated
video without manually defining scenes.

### Phase 3 --- Narration and audio

**Goal:** Make the videos feel complete.

Tasks: - Integrate a TTS provider. - Generate narration per scene. -
Calculate audio durations. - Synchronize scene timing. - Implement
captions. - Add background music and sound effects. - Implement audio
mixing.

**Deliverable:** A fully narrated animated video.

### Phase 4 --- Video production system

**Goal:** Make the project usable repeatedly.

Tasks: - Build the story submission interface. - Add video previews. -
Add scene regeneration. - Add voice and theme selection. - Implement MP4
export. - Save generated stories and assets. - Implement error handling
and render progress.

**Deliverable:** A usable story-to-video application.

### Phase 5 --- Advanced features

**Goal:** Improve quality and expand capabilities.

Tasks: - Add more characters and poses. - Add dynamic camera
movements. - Add more sophisticated SVG animations. - Add AI-generated
illustrations where necessary. - Add automatic thumbnail generation. -
Add multiple recurring characters. - Add story series and episode
continuity.

**Deliverable:** A scalable automated animation production system.

### Development priority

  Component               Priority
  ----------------------- ----------
  Remotion setup          Critical
  SVG character system    Critical
  Animation library       Critical
  Scene templates         Critical
  Story-to-JSON engine    High
  Narration               High
  Audio synchronization   High
  Captions                High
  Frontend                Medium
  AI image generation     Medium
  Automated publishing    Low

## 13. Technical decisions and recommendations

  Area                  Recommendation
  --------------------- -------------------------------------
  Language              TypeScript
  UI framework          React
  Video engine          Remotion
  Animation             Remotion + SVG
  Validation            Zod
  AI story generation   LLM API behind a provider interface
  TTS                   Kokoro initially
  Audio processing      FFmpeg where needed
  Rendering             Remotion CLI initially
  Storage               Local filesystem initially
  Backend               Node.js
  Frontend              Next.js when needed

### Important architectural decisions

1.  **Do not let AI generate arbitrary JSX.** AI should generate
    validated scene instructions. Application code should render them.
2.  **Do not generate every illustration from scratch.** Build a
    reusable visual asset library to maintain consistency.
3.  **Do not tie narration timing to estimated word counts.** Use actual
    audio duration and preferably word-level timestamps.
4.  **Keep the animation system independent of the story system.** The
    same animation library should work with manually written stories,
    AI-generated stories and imported JSON.
5.  **Use deterministic animations.** Every visual movement should be a
    function of the frame number. This is essential for reliable video
    rendering.
6.  **Keep asset licensing explicit.** Store source and licence
    information for each downloaded asset. Review individual TTS voice
    and model licences before commercial use.
7.  **Check Remotion's licensing terms.** Verify current terms for the
    intended commercial use, team size and rendering deployment:
    https://www.remotion.dev/license

## 14. Definition of done --- first working prototype

The first milestone is complete when:

-   [ ] User can enter a space-related story.
-   [ ] System converts it into valid scene JSON.
-   [ ] Story is divided into at least four scenes.
-   [ ] Each scene has an appropriate visual representation.
-   [ ] An animated astronaut can appear in different poses.
-   [ ] Planets and space objects can move independently.
-   [ ] Scene transitions work correctly.
-   [ ] Narration is generated automatically.
-   [ ] Captions are synchronized with narration.
-   [ ] Background music and sound effects can be included.
-   [ ] Video renders as a 1080 × 1920 MP4.
-   [ ] Same story and assets produce a consistent result when rendered
    again.

The first prototype does not need a frontend, database, user accounts,
cloud infrastructure or automatic YouTube publishing. A CLI-based
workflow is perfectly acceptable.

## 15. Example end-to-end generation workflow

``` text
Enter: "What happens inside a black hole?"
                  |
                  v
          AI Story Generator
                  |
                  v
           Create 5–8 scenes
                  |
                  v
          Generate scene JSON
                  |
                  v
          Validate scene structure
                  |
          +-------+--------+
          |                |
          v                v
   Generate narration   Select SVG assets
          |                |
          v                v
      Generate audio    Apply animation presets
          |                |
          v                |
   Calculate timing         |
          |                |
          +-------+--------+
                  |
                  v
          Build Remotion timeline
                  |
                  v
                Preview
                  |
                  v
              Render MP4
```

## 16. First milestone recommendation

Build a **30-second manually scripted space animation in Remotion**,
featuring an astronaut approaching a black hole.

It should include: - A strong opening hook. - Astronaut movement. -
Camera zoom. - Black-hole illustration. - Scientific explanation. -
Animated captions. - Narration. - Background music and sound effects.

This single video will test almost every important part of the animation
infrastructure before introducing AI-generated stories.

### Initial prototype scope

Keep the first version deliberately small:

-   One recurring astronaut character.
-   5--10 reusable space objects.
-   5 reusable scene templates.
-   10 basic animation presets.
-   One TTS provider.
-   One background music track.
-   Automatic scene generation from JSON.

Once this works, expand the library.

## 17. Useful resources

-   [Remotion documentation](https://www.remotion.dev/docs)
-   [Remotion Compositions](https://www.remotion.dev/docs/composition)
-   [Remotion licensing](https://www.remotion.dev/license)
-   [Kokoro TTS](https://github.com/hexgrad/kokoro)
-   [Piper TTS](https://github.com/OHF-Voice/piper1-gpl)
-   [ElevenLabs](https://elevenlabs.io/)
-   [YouTube Audio Library](https://www.youtube.com/audiolibrary)
-   [Pixabay Music](https://pixabay.com/music/)
-   [Mixkit](https://mixkit.co/)
-   [Freesound](https://freesound.org/)

------------------------------------------------------------------------

## Instructions for the implementation agent

Treat this document as the product and architecture specification, not
as a request to implement every feature in one pass.

1.  Inspect the existing repository and its current structure before
    making changes.
2.  Identify the current stack and adapt the proposed structure where
    appropriate instead of blindly replacing working code.
3.  Implement Phase 1 first: the Remotion animation foundation and a
    manually scripted black-hole story.
4.  Prioritize original SVG characters, reusable objects, scene
    templates and deterministic animation.
5.  Keep AI story generation, TTS and the frontend out of the critical
    path until the animation foundation works.
6.  Keep components modular and strongly typed.
7.  Validate all story and scene data with schemas.
8.  Do not execute arbitrary code generated by an LLM.
9.  Render and inspect the prototype before declaring Phase 1 complete.
10. Document setup instructions, rendering commands and architectural
    decisions.

**Success criterion for the first implementation:** Running the project
should produce a polished, 30-second vertical animated space video
without requiring manually edited video clips.
