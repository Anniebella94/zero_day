import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Point } from "../components/Point";
import { FONT_FAMILY } from "../fonts";
import {
  CONTENT_WIDTH,
  SAFE_PADDING,
  useFittedFontSize,
  useSharedFittedFontSize,
} from "../layout";
import type { PointsSceneData, Theme } from "../schema";

// Badge (112px) plus gap (36px) sit left of each point's text.
const POINT_TEXT_WIDTH = CONTENT_WIDTH - 112 - 36;

export const PointsScene: React.FC<{
  readonly scene: PointsSceneData;
  readonly theme: Theme;
  readonly durationInFrames: number;
}> = ({ scene, theme, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headingSize = useFittedFontSize({
    text: scene.heading,
    maxWidth: CONTENT_WIDTH,
    maxLines: 2,
    maxFontSize: 92,
    minFontSize: 64,
    fontWeight: "800",
  });
  const many = scene.points.length > 4;
  const pointSize = useSharedFittedFontSize(scene.points, {
    maxWidth: POINT_TEXT_WIDTH,
    maxLines: many ? 2 : 3,
    maxFontSize: many ? 48 : 56,
    minFontSize: 40,
    fontWeight: "700",
  });

  // Spread point entrances evenly, leaving 1.5s at the end to read the last one.
  const firstAt = Math.round(0.8 * fps);
  const spacing = Math.max(
    Math.round(0.4 * fps),
    Math.floor((durationInFrames - firstAt - 1.5 * fps) / scene.points.length),
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundAlt,
        justifyContent: "center",
        alignItems: "flex-start",
        padding: SAFE_PADDING,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: headingSize,
          fontWeight: 800,
          lineHeight: 1.1,
          color: theme.text,
          marginBottom: many ? 64 : 96,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {scene.heading}
      </div>
      <div
        style={{ display: "flex", flexDirection: "column", gap: many ? 44 : 72 }}
      >
        {scene.points.map((point, i) => (
          <Sequence
            key={i}
            name={`Point ${i + 1}`}
            from={firstAt + i * spacing}
            layout="none"
          >
            <Point
              number={i + 1}
              text={point}
              color={theme.pointColors[i % theme.pointColors.length]}
              textColor={theme.text}
              badgeTextColor={theme.background}
              fontSize={pointSize}
            />
          </Sequence>
        ))}
      </div>
    </AbsoluteFill>
  );
};
