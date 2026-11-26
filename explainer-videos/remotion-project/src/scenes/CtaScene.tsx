import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "../fonts";
import { CONTENT_WIDTH, SAFE_PADDING, useFittedFontSize } from "../layout";
import type { CtaSceneData, Theme } from "../schema";

export const CtaScene: React.FC<{
  readonly scene: CtaSceneData;
  readonly theme: Theme;
}> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const messageSize = useFittedFontSize({
    text: scene.message,
    maxWidth: CONTENT_WIDTH,
    maxLines: 3,
    maxFontSize: 104,
    minFontSize: 68,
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
          fontSize: messageSize,
          fontWeight: 800,
          lineHeight: 1.1,
          color: theme.text,
          textAlign: "center",
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {scene.message}
      </div>
      <div
        style={{
          marginTop: 80,
          padding: "36px 72px",
          borderRadius: 999,
          backgroundColor: theme.accent,
          fontFamily: FONT_FAMILY,
          fontSize: 56,
          fontWeight: 700,
          color: theme.text,
          scale: interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {scene.buttonLabel}
      </div>
    </AbsoluteFill>
  );
};
