/**
 * NDS provides a default value for `--theme` tokens, so for the sake of documentation,
 * we also build a lightened version of theme colors here.
 * In practice, the consumer will be setting this in CSS var overrides using whatever method they see fit.
 */
import Color from "colorjs.io";
import { toRgb } from "./color.mjs";

/**
 * Dark scheme adjustment for DEFAULT theme colors.
 * In CSS terms: `oklch(from <color> max(l, 0.72) c h)`, or white when `l < 0.2`.
 */
export const DARK_THEME_LIGHTNESS_FLOOR = 0.72;
export const DARK_THEME_NEAR_BLACK_CUTOFF = 0.2;

/**
 * Returns the dark scheme version of a theme color as `{ r, g, b }`.
 * Accepts any CSS color string (hex, `rgb()`, named colors).
 */
export const darkThemeRgb = (color) => {
  const lifted = new Color(color).to("oklch");
  if (lifted.l < DARK_THEME_NEAR_BLACK_CUTOFF)
    return { r: 255, g: 255, b: 255 };
  lifted.l = Math.max(lifted.l, DARK_THEME_LIGHTNESS_FLOOR);
  return toRgb(lifted);
};
