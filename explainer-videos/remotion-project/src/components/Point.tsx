import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PointInner = ({
  number,
  children,
  accentColor,
  style,
}: {
  readonly number: string;
  readonly children: React.ReactNode;
  readonly accentColor: string;
  readonly style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 36, ...style }}>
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
            backgroundColor: accentColor,
            color: "#0B1020",
            fontSize: 56,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {number}
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export const Point = Interactive.create({
  Component: PointInner,
  layout: "none",
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
    number: { type: "string", default: "1", description: "Number" },
    accentColor: { type: "color", default: "#7C5CFF", description: "Accent" },
  },
});
