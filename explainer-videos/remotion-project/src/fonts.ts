import { loadFont } from "@remotion/google-fonts/Inter";
import { useEffect, useState } from "react";
import { useDelayRender } from "remotion";

const { fontFamily, waitUntilDone } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const FONT_FAMILY = fontFamily;

const fontsReady = waitUntilDone();

// Text measurement is only correct once Inter has loaded, so hold the frame until then.
export const useFontsLoaded = () => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Loading Inter"));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fontsReady.then(() => {
      setLoaded(true);
      continueRender(handle);
    });
  }, [continueRender, handle]);

  return loaded;
};
