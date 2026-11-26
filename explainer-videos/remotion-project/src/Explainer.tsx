import { springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { PointsScene } from "./scenes/PointsScene";

// Computed per frame, so it is intentionally not editable in Studio.
const ProgressBar = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: 12,
        width: `${((frame + 1) / durationInFrames) * 100}%`,
        backgroundColor: "#7C5CFF",
      }}
    />
  );
};

// Total length: 120 + 240 + 120 - 15 - 15 = 450 frames (15s at 30fps).
export const Explainer = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={4 * fps}>
          <HookScene
            name="Hook scene"
            title="Why does the sky look blue?"
            subtitle="The answer takes 15 seconds."
            style={{
              backgroundColor: "#0B1020",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "220px 90px 320px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: 15,
          })}
        />
        <TransitionSeries.Sequence name="Points" durationInFrames={8 * fps}>
          <PointsScene
            name="Points scene"
            heading="Here's what happens"
            point1="Sunlight contains every colour"
            point2="Air scatters short blue waves the most"
            point3="So blue light reaches your eyes from everywhere"
            style={{
              backgroundColor: "#111832",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              padding: "220px 90px 320px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: 15,
          })}
        />
        <TransitionSeries.Sequence name="Call to action" durationInFrames={4 * fps}>
          <CtaScene
            name="CTA scene"
            message="Now you know."
            buttonLabel="Follow for more"
            style={{
              backgroundColor: "#0B1020",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "220px 90px 320px",
            }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <ProgressBar />
    </>
  );
};
