import Color from "colorjs.io";

/**
 * Converts a color to 8-bit sRGB channels as `{ r, g, b }`.
 * Accepts any CSS color string or a colorjs.io `Color`; alpha is dropped.
 */
export const toRgb = (color) => {
  const [r, g, b] = new Color(color)
    .to("srgb")
    .toGamut({ method: "css" })
    .coords.map((channel) => Math.round(channel * 255));
  return { r, g, b };
};
