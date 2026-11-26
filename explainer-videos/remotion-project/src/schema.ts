import { zColor } from "@remotion/zod-types";
import { z } from "zod";

export const FPS = 30;

const durationInSeconds = z.number().positive().max(120);

const hookSceneSchema = z.object({
  type: z.literal("hook"),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  durationInSeconds,
});

const pointsSceneSchema = z.object({
  type: z.literal("points"),
  heading: z.string().min(1),
  points: z.array(z.string().min(1)).min(1).max(6),
  durationInSeconds,
});

const ctaSceneSchema = z.object({
  type: z.literal("cta"),
  message: z.string().min(1),
  buttonLabel: z.string().min(1),
  durationInSeconds,
});

export const sceneSchema = z.discriminatedUnion("type", [
  hookSceneSchema,
  pointsSceneSchema,
  ctaSceneSchema,
]);

export const themeSchema = z.object({
  background: zColor(),
  backgroundAlt: zColor(),
  text: zColor(),
  muted: zColor(),
  accent: zColor(),
  pointColors: z.array(zColor()).min(1),
});

export const explainerSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens"),
  transitionFrames: z.number().int().min(0).max(60),
  theme: themeSchema,
  scenes: z.array(sceneSchema).min(1),
});

export type ExplainerProps = z.infer<typeof explainerSchema>;
export type Scene = z.infer<typeof sceneSchema>;
export type HookSceneData = z.infer<typeof hookSceneSchema>;
export type PointsSceneData = z.infer<typeof pointsSceneSchema>;
export type CtaSceneData = z.infer<typeof ctaSceneSchema>;
export type Theme = z.infer<typeof themeSchema>;

export const getSceneFrames = (scene: Scene) =>
  Math.round(scene.durationInSeconds * FPS);

// Transitions overlap adjacent scenes, so each one shortens the total.
export const getDurationInFrames = ({ scenes, transitionFrames }: ExplainerProps) =>
  scenes.reduce((sum, scene) => sum + getSceneFrames(scene), 0) -
  transitionFrames * (scenes.length - 1);

// Throws a readable error instead of Remotion 4's warn-and-render-anyway.
export const parseExplainerProps = (props: unknown): ExplainerProps => {
  const result = explainerSchema.safeParse(props);
  if (!result.success) {
    throw new Error(`Invalid explainer script:\n${z.prettifyError(result.error)}`);
  }

  const tooShort = result.data.scenes.findIndex(
    (scene) => getSceneFrames(scene) <= result.data.transitionFrames * 2,
  );
  if (tooShort !== -1) {
    throw new Error(
      `Invalid explainer script: scene ${tooShort + 1} must be longer than two transitions (${(result.data.transitionFrames * 2) / FPS}s)`,
    );
  }

  return result.data;
};
