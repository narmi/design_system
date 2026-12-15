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

const toLinear = (channel) => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const fromLinear = (c) => {
  const v = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, v)) * 255);
};

const rgbToOklab = ({ r, g, b }) => {
  const [lr, lg, lb] = [r, g, b].map(toLinear);
  const l = Math.cbrt(
    0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb,
  );
  const m = Math.cbrt(
    0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb,
  );
  const s = Math.cbrt(
    0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb,
  );
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
};

const oklabToRgb = ({ L, a, b }) => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return {
    r: fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  };
};

/** Parses any CSS color (hex, `rgb()`, named) into 0-255 `{ r, g, b }`. */
const toRgb = (color) => {
  const [r, g, b] = new Color(color)
    .to("srgb")
    .coords.map((channel) => Math.round(channel * 255));
  return { r, g, b };
};

/**
 * Returns the dark scheme version of a theme color as `{ r, g, b }`.
 * Accepts any CSS color (hex, `rgb()`, named colors).
 */
export const darkThemeRgb = (color) => {
  const { L, a, b } = rgbToOklab(toRgb(color));
  if (L < DARK_THEME_NEAR_BLACK_CUTOFF) return { r: 255, g: 255, b: 255 };
  // Scaling a and b together would change chroma; leaving them alone keeps
  // chroma and hue while only lightness is raised.
  return oklabToRgb({ L: Math.max(L, DARK_THEME_LIGHTNESS_FLOOR), a, b });
};
