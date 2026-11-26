import { loadFont } from "@remotion/google-fonts/Inter";

// Registers "Inter" so components can use `fontFamily: "Inter, sans-serif"` inline.
loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});
