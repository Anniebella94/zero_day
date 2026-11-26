import { springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Fragment } from "react";
import {
  type CalculateMetadataFunction,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { PointsScene } from "./scenes/PointsScene";
import {
  type ExplainerProps,
  getDurationInFrames,
  getSceneFrames,
  parseExplainerProps,
  type Scene,
  type Theme,
} from "./schema";

export const calculateExplainerMetadata: CalculateMetadataFunction<
  ExplainerProps
> = ({ props }) => {
  const parsed = parseExplainerProps(props);
  return {
    durationInFrames: getDurationInFrames(parsed),
    defaultOutName: parsed.slug,
    props: parsed,
  };
};

const SceneView: React.FC<{
  readonly scene: Scene;
  readonly theme: Theme;
  readonly durationInFrames: number;
}> = ({ scene, theme, durationInFrames }) => {
  switch (scene.type) {
    case "hook":
      return <HookScene scene={scene} theme={theme} />;
    case "points":
      return (
        <PointsScene
          scene={scene}
          theme={theme}
          durationInFrames={durationInFrames}
        />
      );
    case "cta":
      return <CtaScene scene={scene} theme={theme} />;
  }
};

// Computed per frame from the composition length.
const ProgressBar: React.FC<{ readonly color: string }> = ({ color }) => {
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
        backgroundColor: color,
      }}
    />
  );
};

export const Explainer: React.FC<ExplainerProps> = ({
  theme,
  scenes,
  transitionFrames,
}) => {
  const timing = springTiming({
    config: { damping: 200 },
    durationInFrames: transitionFrames,
  });

  return (
    <>
      <TransitionSeries>
        {scenes.map((scene, i) => {
          const frames = getSceneFrames(scene);
          const next = scenes[i + 1];
          return (
            <Fragment key={i}>
              <TransitionSeries.Sequence
                name={`${i + 1}. ${scene.type}`}
                durationInFrames={frames}
              >
                <SceneView
                  scene={scene}
                  theme={theme}
                  durationInFrames={frames}
                />
              </TransitionSeries.Sequence>
              {next && transitionFrames > 0 ? (
                next.type === "cta" ? (
                  <TransitionSeries.Transition
                    presentation={fade()}
                    timing={timing}
                  />
                ) : (
                  <TransitionSeries.Transition
                    presentation={slide({ direction: "from-bottom" })}
                    timing={timing}
                  />
                )
              ) : null}
            </Fragment>
          );
        })}
      </TransitionSeries>
      <ProgressBar color={theme.accent} />
    </>
  );
};
