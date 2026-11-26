import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const CtaSceneInner = ({
  message,
  buttonLabel,
}: {
  readonly message: string;
  readonly buttonLabel: string;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Message"
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.1,
          color: "#FFFFFF",
          textAlign: "center",
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {message}
      </Interactive.Div>
      <Interactive.Div
        name="Button"
        style={{
          marginTop: 80,
          padding: "36px 72px",
          borderRadius: 999,
          backgroundColor: "#7C5CFF",
          fontFamily: "Inter, sans-serif",
          fontSize: 56,
          fontWeight: 700,
          color: "#FFFFFF",
          scale: interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {buttonLabel}
      </Interactive.Div>
    </>
  );
};

export const CtaScene = Interactive.create({
  Component: CtaSceneInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    message: { type: "string", default: "", description: "Message" },
    buttonLabel: { type: "string", default: "", description: "Button label" },
  },
});
