import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Point } from "../components/Point";

const PointsSceneInner = ({
  heading,
  point1,
  point2,
  point3,
}: {
  readonly heading: string;
  readonly point1: string;
  readonly point2: string;
  readonly point3: string;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Heading"
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 92,
          fontWeight: 800,
          lineHeight: 1.1,
          color: "#FFFFFF",
          marginBottom: 96,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {heading}
      </Interactive.Div>
      <div style={{ display: "flex", flexDirection: "column", gap: 72 }}>
        <Point
          name="Point 1"
          from={1 * fps}
          number="1"
          accentColor="#7C5CFF"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#FFFFFF",
          }}
        >
          {point1}
        </Point>
        <Point
          name="Point 2"
          from={3 * fps}
          number="2"
          accentColor="#2EE6A8"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#FFFFFF",
          }}
        >
          {point2}
        </Point>
        <Point
          name="Point 3"
          from={5 * fps}
          number="3"
          accentColor="#FFB547"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#FFFFFF",
          }}
        >
          {point3}
        </Point>
      </div>
    </>
  );
};

export const PointsScene = Interactive.create({
  Component: PointsSceneInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    heading: { type: "string", default: "", description: "Heading" },
    point1: { type: "string", default: "", description: "Point 1" },
    point2: { type: "string", default: "", description: "Point 2" },
    point3: { type: "string", default: "", description: "Point 3" },
  },
});
