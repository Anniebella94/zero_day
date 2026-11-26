import {
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "../fonts";

export const Point: React.FC<{
  readonly number: number;
  readonly text: string;
  readonly color: string;
  readonly textColor: string;
  readonly badgeTextColor: string;
  readonly fontSize: number;
}> = ({ number, text, color, textColor, badgeTextColor, fontSize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 36,
        opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [0, 0.6 * fps], ["0px 60px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
        }),
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 112,
          height: 112,
          borderRadius: 32,
          backgroundColor: color,
          color: badgeTextColor,
          fontFamily: FONT_FAMILY,
          fontSize: 56,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.25,
          color: textColor,
        }}
      >
        {text}
      </div>
    </div>
  );
};
