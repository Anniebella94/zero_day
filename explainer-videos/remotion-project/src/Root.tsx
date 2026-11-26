import { Composition } from "remotion";
import sampleScript from "../videos/sky-blue/script.json";
import { calculateExplainerMetadata, Explainer } from "./Explainer";
import { explainerSchema, FPS, parseExplainerProps } from "./schema";

// Studio previews the sample script. Render another video with
// `npm run render -- --props=videos/<slug>/script.json`.
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Explainer"
      component={Explainer}
      schema={explainerSchema}
      calculateMetadata={calculateExplainerMetadata}
      defaultProps={parseExplainerProps(sampleScript)}
      durationInFrames={1}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
