import type { TransformedToken } from "style-dictionary/types";

/**
 * The subset of a token this module needs. Structurally compatible with
 * style-dictionary's `TransformedToken`, so `dictionary.allTokens` from any
 * mode's source build can be passed straight through.
 */
type ModeToken = Pick<TransformedToken, "name"> & { value: string | number };

/** How a mode is switched on: by an attribute and, optionally, by the OS. */
export interface ModeCondition {
  /**
   * Optional OS-level media query (e.g. `(prefers-contrast: more)`). When
   * omitted, only the attribute-selector block is emitted — used for modes
   * that have no OS signal, such as color-vision deficiencies.
   */
  mediaQuery?: string;
  /**
   * One or more attribute selectors that opt into this mode. When multiple
   * selectors are provided they share a single block (comma-separated), which
   * lets deficiencies with an identical palette (protanopia + deuteranopia)
   * reuse one set of overrides.
   */
  selector: string | string[];
  /**
   * Optional attribute selector that, when present on `:root`, should suppress
   * the media-query override. This lets consumers (and Storybook) force a
   * "standard" contrast palette even when the OS reports `prefers-contrast: more`.
   */
  excludeSelector?: string;
  /**
   * Optional attribute selector that must be present on `:root` for the
   * media-query override to apply. This makes following the OS opt-in: dark
   * only follows `prefers-color-scheme` when `[data-color-scheme]` is present.
   */
  requireSelector?: string;
}

export interface BuildModeCSSOptions extends ModeCondition {
  /**
   * A second mode that must be active as well (e.g. dark `and` high contrast).
   * The overrides then apply only where both modes are on.
   */
  and?: ModeCondition;
  tokens: ModeToken[];
  /**
   * Extra declarations emitted before the token overrides in every block
   * (e.g. `color-scheme: dark`). Written without a trailing semicolon.
   */
  declarations?: string[];
}

const selectorsOf = (mode: ModeCondition): string[] => [mode.selector].flat();

/** The `:root` selector under which the given modes' media queries apply. */
const mediaRoot = (...modes: ModeCondition[]): string =>
  [
    ":root",
    ...modes.map((mode) => mode.requireSelector ?? ""),
    ...modes.map((mode) =>
      mode.excludeSelector ? `:not(${mode.excludeSelector})` : "",
    ),
  ].join("");

/**
 * Generates CSS override blocks for a given mode.
 *
 * Always emits an attribute-selector block. When `mediaQuery` is provided it
 * additionally emits a media-query block so the mode can follow an OS
 * preference.
 *
 * When `excludeSelector` is provided, the media-query block is scoped to
 * `:root:not(<excludeSelector>)` so an explicit user preference can opt out
 * of the OS-driven override. When `requireSelector` is provided, it is scoped
 * to `:root<requireSelector>` so following the OS is itself opt-in.
 *
 * When `and` is provided, the blocks cover the intersection of the two modes.
 * Each mode can be switched on by its attribute or by the OS, so one block is
 * emitted for each combination: both attributes, either attribute with the
 * other mode's media query, and both media queries. Every selector is more
 * specific than the single-mode blocks it has to beat, so the combined values
 * win regardless of source order.
 */
export function buildModeCSS({
  and,
  tokens,
  declarations = [],
  ...mode
}: BuildModeCSSOptions): string {
  const vars = [
    ...declarations.map((declaration) => `    ${declaration};`),
    ...tokens.map((token) => `    --${token.name}: ${token.value};`),
  ].join("\n");

  const block = (selectors: string[], mediaQuery?: string): string[] => {
    const indent = mediaQuery ? "  " : "";
    const rule = [
      `${indent}${selectors.join(`,\n${indent}`)} {`,
      vars,
      `${indent}}`,
    ];
    return mediaQuery
      ? ["", `@media ${mediaQuery} {`, ...rule, "}"]
      : ["", ...rule];
  };

  if (!and) {
    return [
      ...(mode.mediaQuery ? block([mediaRoot(mode)], mode.mediaQuery) : []),
      ...block(selectorsOf(mode)),
      "",
    ].join("\n");
  }

  // The attribute for one mode, with the other mode coming from the OS. The
  // attribute may sit on `:root` itself or on a descendant.
  const attributeWithMedia = (attribute: ModeCondition, os: ModeCondition) => {
    if (!os.mediaQuery) return [];
    const root = mediaRoot(os);
    return block(
      selectorsOf(attribute).flatMap((selector) => [
        `${root}${selector}`,
        `${root} ${selector}`,
      ]),
      os.mediaQuery,
    );
  };

  return [
    ...block(
      selectorsOf(mode).flatMap((a) =>
        selectorsOf(and).flatMap((b) => [`${a}${b}`, `${a} ${b}`, `${b} ${a}`]),
      ),
    ),
    ...attributeWithMedia(mode, and),
    ...attributeWithMedia(and, mode),
    ...(mode.mediaQuery && and.mediaQuery
      ? block(
          [mediaRoot(mode, and)],
          `${mode.mediaQuery} and ${and.mediaQuery}`,
        )
      : []),
    "",
  ].join("\n");
}

/** Theme colors a consumer can respecify for the dark color scheme. */
export const DARK_THEME_COLORS = ["primary", "secondary", "tertiary"] as const;

export type DarkThemeColor = (typeof DARK_THEME_COLORS)[number];

interface BuildDarkThemeCSSOptions {
  /** How dark is switched on. Its `selector` must be a single selector. */
  mode: ModeCondition & { selector: string };
  /**
   * Custom property prefix: `theme` for full color values, `theme-rgb` for
   * `r, g, b` lists.
   */
  prefix: "theme" | "theme-rgb";
  /** Default value of each `--<prefix>-<color>-dark` custom property. */
  defaults: Record<DarkThemeColor, string>;
}

/**
 * Generates the CSS that switches theme colors in the dark color scheme.
 *
 * Consumers set theme colors on `:root`, after the design system stylesheet.
 * For dark they set a second group, `--<prefix>-<color>-dark`, in the same
 * rule. Two things are emitted here:
 *
 * 1. A `:root` block of defaults for that second group, which a consumer's
 *    `:root` rule overrides the same way it overrides the light theme.
 * 2. Dark blocks that point each theme color at its `-dark` version. These
 *    hold references only, never a color value, so a consumer's theme can not
 *    be replaced by the default theme's.
 *
 * The dark blocks must win over the consumer's `:root` rule, which comes later
 * in source order. So the attribute block is emitted as `:root<selector>` as
 * well as the bare selector (which still covers a dark subtree).
 */
export function buildDarkThemeCSS({
  mode,
  prefix,
  defaults,
}: BuildDarkThemeCSSOptions): string {
  const names = [...DARK_THEME_COLORS, "link"];
  const defaultVars = [
    ...DARK_THEME_COLORS.map(
      (color) => `  --${prefix}-${color}-dark: ${defaults[color]};`,
    ),
    `  --${prefix}-link-dark: var(--${prefix}-secondary-dark);`,
  ];
  return [
    "",
    ":root {",
    ...defaultVars,
    "}",
    buildModeCSS({
      ...mode,
      selector: [`:root${mode.selector}`, mode.selector],
      tokens: names.map((name) => ({
        name: `${prefix}-${name}`,
        value: `var(--${prefix}-${name}-dark)`,
      })),
    }),
  ].join("\n");
}
