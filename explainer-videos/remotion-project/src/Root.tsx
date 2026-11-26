import "./fonts";
import { Composition, Folder } from "remotion";
import { Explainer } from "./Explainer";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { PointsScene } from "./scenes/PointsScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Explainer"
        component={Explainer}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="Scenes">
        <Composition
          id="HookScene"
          component={HookScene}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            title: "Why does the sky look blue?",
            subtitle: "The answer takes 15 seconds.",
            style: {
              backgroundColor: "#0B1020",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "220px 90px 320px",
            },
          }}
        />
        <Composition
          id="PointsScene"
          component={PointsScene}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            heading: "Here's what happens",
            point1: "Sunlight contains every colour",
            point2: "Air scatters short blue waves the most",
            point3: "So blue light reaches your eyes from everywhere",
            style: {
              backgroundColor: "#111832",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              padding: "220px 90px 320px",
            },
          }}
        />
        <Composition
          id="CtaScene"
          component={CtaScene}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            message: "Now you know.",
            buttonLabel: "Follow for more",
            style: {
              backgroundColor: "#0B1020",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "220px 90px 320px",
            },
          }}
        />
      </Folder>
    </>
  );
};
