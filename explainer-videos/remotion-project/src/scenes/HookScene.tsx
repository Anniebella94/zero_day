import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "../fonts";
import { CONTENT_WIDTH, SAFE_PADDING, useFittedFontSize } from "../layout";
import type { HookSceneData, Theme } from "../schema";

export const HookScene: React.FC<{
  readonly scene: HookSceneData;
  readonly theme: Theme;
}> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleSize = useFittedFontSize({
    text: scene.title,
    maxWidth: CONTENT_WIDTH,
    maxLines: 3,
    maxFontSize: 124,
    minFontSize: 76,
    fontWeight: "800",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.background,
        justifyContent: "center",
        alignItems: "center",
        padding: SAFE_PADDING,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: titleSize,
          fontWeight: 800,
          lineHeight: 1.05,
          color: theme.text,
          textAlign: "center",
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 0.8 * fps], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {scene.title}
      </div>
      {scene.subtitle ? (
        <div
          style={{
            marginTop: 48,
            fontFamily: FONT_FAMILY,
            fontSize: 52,
            fontWeight: 500,
            lineHeight: 1.3,
            color: theme.muted,
            textAlign: "center",
            opacity: interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(
              frame,
              [0.5 * fps, 1.1 * fps],
              ["0px 40px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 200 }),
              },
            ),
          }}
        >
          {scene.subtitle}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
