/**
 * Lifts a theme color for the dark color scheme.
 *
 * The token build uses this for one thing: the default values of
 * `--theme-*-dark` and `--theme-rgb-*-dark`, which are the default theme's
 * colors on a dark background. Consumers set their own dark theme colors in
 * CSS, however they choose to derive them, so nothing here runs on their
 * colors.
 */
import Color from "colorjs.io";

/**
 * Dark scheme adjustment for DEFAULT theme colors.
 * In CSS terms: `oklch(from <color> max(l, 0.72) c h)`, or white when `l < 0.2`.
 */
export const DARK_THEME_LIGHTNESS_FLOOR = 0.72;
export const DARK_THEME_NEAR_BLACK_CUTOFF = 0.2;

/**
 * Returns the dark scheme version of a theme color as `{ r, g, b }`.
 * Accepts any CSS color (hex, `rgb()`, named colors).
 */
export const darkThemeRgb = (color) => {
  const lifted = new Color(color).to("oklch");
  if (lifted.l < DARK_THEME_NEAR_BLACK_CUTOFF)
    return { r: 255, g: 255, b: 255 };
  // Only lightness is raised; chroma and hue are kept.
  lifted.l = Math.max(lifted.l, DARK_THEME_LIGHTNESS_FLOOR);
  const [r, g, b] = lifted
    .to("srgb")
    .toGamut({ method: "clip" })
    .coords.map((channel) => Math.round(channel * 255));
  return { r, g, b };
};
