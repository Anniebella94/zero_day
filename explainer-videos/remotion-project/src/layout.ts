import { fillTextBox } from "@remotion/layout-utils";
import { FONT_FAMILY, useFontsLoaded } from "./fonts";

// Keeps content clear of TikTok / Reels / Shorts UI on a 1080x1920 frame.
export const SAFE_AREA = { top: 220, side: 90, bottom: 320 };
export const CONTENT_WIDTH = 1080 - SAFE_AREA.side * 2;
export const SAFE_PADDING = `${SAFE_AREA.top}px ${SAFE_AREA.side}px ${SAFE_AREA.bottom}px`;

type FitOptions = {
  readonly text: string;
  readonly maxWidth: number;
  readonly maxLines: number;
  readonly maxFontSize: number;
  readonly minFontSize: number;
  readonly fontWeight: string;
};

// Largest font size (in 2px steps) at which the text wraps into at most maxLines.
const fitFontSize = ({
  text,
  maxWidth,
  maxLines,
  maxFontSize,
  minFontSize,
  fontWeight,
}: FitOptions) => {
  const words = text.split(/\s+/).filter(Boolean);

  for (let fontSize = maxFontSize; fontSize > minFontSize; fontSize -= 2) {
    const box = fillTextBox({ maxBoxWidth: maxWidth, maxLines });
    const fits = words.every(
      (word) =>
        !box.add({
          text: `${word} `,
          fontFamily: FONT_FAMILY,
          fontWeight,
          fontSize,
        }).exceedsBox,
    );
    if (fits) {
      return fontSize;
    }
  }

  console.warn(
    `Text exceeds ${maxLines} lines even at ${minFontSize}px, consider shortening: "${text}"`,
  );
  return minFontSize;
};

export const useFittedFontSize = (options: FitOptions) => {
  const loaded = useFontsLoaded();
  return loaded ? fitFontSize(options) : options.maxFontSize;
};

// One shared size for several texts, so a list doesn't mix font sizes.
export const useSharedFittedFontSize = (
  texts: readonly string[],
  options: Omit<FitOptions, "text">,
) => {
  const loaded = useFontsLoaded();
  return loaded
    ? Math.min(...texts.map((text) => fitFontSize({ ...options, text })))
    : options.maxFontSize;
};
