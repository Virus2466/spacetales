import { z } from "zod";

// ─────────────────────────────────────────────────────────────────────────────
// Zod schemas — single source of truth; TypeScript types are derived from them
// ─────────────────────────────────────────────────────────────────────────────

export const AnimationTypeSchema = z.enum([
  "float",
  "slow_rotate",
  "zoom_in",
  "zoom_out",
  "fade_in",
  "fade_out",
  "bounce",
  "shake",
  "point",
  "wave",
  "draw_path",
  "idle",
  "approach",
  "spaghettify",
  "pulse",
]);

export const PoseSchema = z.enum(["idle", "point", "float", "wave", "scared"]);
export const ExpressionSchema = z.enum(["normal", "surprised", "scared"]);

export const PlanetNameSchema = z.enum([
  "earth",
  "mars",
  "saturn",
  "jupiter",
  "generic",
]);

export const SceneObjectSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("astronaut"),
    position: z.enum(["center", "left", "right", "bottom", "top"]).optional(),
    pose: PoseSchema.optional(),
    expression: ExpressionSchema.optional(),
    animation: AnimationTypeSchema.optional(),
    scale: z.number().optional(),
  }),
  z.object({
    type: z.literal("planet"),
    name: PlanetNameSchema,
    position: z.enum(["center", "left", "right", "bottom", "top"]).optional(),
    animation: AnimationTypeSchema.optional(),
    scale: z.number().optional(),
  }),
  z.object({
    type: z.literal("black_hole"),
    position: z.enum(["center", "left", "right", "bottom", "top"]).optional(),
    animation: AnimationTypeSchema.optional(),
    scale: z.number().optional(),
  }),
  z.object({
    type: z.literal("star_field"),
    density: z.enum(["low", "medium", "high"]).optional(),
    animation: AnimationTypeSchema.optional(),
  }),
  z.object({
    type: z.literal("rocket"),
    position: z.enum(["center", "left", "right", "bottom", "top"]).optional(),
    animation: AnimationTypeSchema.optional(),
    scale: z.number().optional(),
  }),
  z.object({
    type: z.literal("text_label"),
    text: z.string(),
    color: z.string().optional(),
    position: z.enum(["center", "left", "right", "bottom", "top"]).optional(),
    animation: AnimationTypeSchema.optional(),
  }),
]);

export const VisualTypeSchema = z.enum([
  "hook",
  "planet_intro",
  "character_explanation",
  "comparison",
  "scientific_diagram",
  "outro",
]);

export const VisualSchema = z.object({
  type: VisualTypeSchema,
  background: z.enum(["deep_space", "nebula"]).default("deep_space"),
  objects: z.array(SceneObjectSchema).default([]),
  cameraEffect: z
    .enum(["static", "zoom_in", "zoom_out", "pan_left", "pan_right"])
    .optional(),
});

export const SceneSchema = z.object({
  id: z.string(),
  duration: z.number().positive(), // seconds
  narration: z.string(),
  visual: VisualSchema,
  captions: z.array(z.string()).default([]),
  soundEffects: z.array(z.string()).default([]),
});

export const NarrationSchema = z.object({
  voice: z.string().default("narrator-01"),
  language: z.string().default("en"),
});

export const StorySchema = z.object({
  title: z.string(),
  topic: z.string(),
  category: z.string().default("space"),
  duration: z.number().positive(),
  tone: z.enum(["curious", "dramatic", "educational", "mysterious"]).default("curious"),
  narration: NarrationSchema.optional(),
  scenes: z.array(SceneSchema).min(1),
});

// ── Derived TypeScript types ───────────────────────────────────────────────────
export type AnimationType = z.infer<typeof AnimationTypeSchema>;
export type Pose = z.infer<typeof PoseSchema>;
export type Expression = z.infer<typeof ExpressionSchema>;
export type PlanetName = z.infer<typeof PlanetNameSchema>;
export type SceneObject = z.infer<typeof SceneObjectSchema>;
export type VisualType = z.infer<typeof VisualTypeSchema>;
export type Visual = z.infer<typeof VisualSchema>;
export type Scene = z.infer<typeof SceneSchema>;
export type Story = z.infer<typeof StorySchema>;
