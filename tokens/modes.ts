import type { TransformedToken } from "style-dictionary/types";

/**
 * The subset of a token this module needs. Structurally compatible with
 * style-dictionary's `TransformedToken`, so `dictionary.allTokens` from any
 * mode's source build can be passed straight through.
 */
type ModeToken = Pick<TransformedToken, "name"> & { value: string | number };

interface BuildModeCSSOptions {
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
  tokens: ModeToken[];
  /**
   * Optional attribute selector that, when present on `:root`, should suppress
   * the media-query override. This lets consumers (and Storybook) force a
   * "standard" contrast palette even when the OS reports `prefers-contrast: more`.
   */
  excludeSelector?: string;
  /**
   * Extra declarations emitted before the token overrides in every block
   * (e.g. `color-scheme: dark`). Written without a trailing semicolon.
   */
  declarations?: string[];
}

const formatDeclarations = (
  tokens: ModeToken[],
  declarations: string[] = [],
): string =>
  [
    ...declarations.map((declaration) => `    ${declaration};`),
    ...tokens.map((token) => `    --${token.name}: ${token.value};`),
  ].join("\n");

/**
 * Generates CSS override blocks for a given mode.
 *
 * Always emits an attribute-selector block. When `mediaQuery` is provided it
 * additionally emits a media-query block so the mode can follow an OS
 * preference.
 *
 * When `excludeSelector` is provided, the media-query block is scoped to
 * `:root:not(<excludeSelector>)` so an explicit user preference can opt out
 * of the OS-driven override.
 */
export function buildModeCSS({
  mediaQuery,
  selector,
  tokens,
  excludeSelector,
  declarations = [],
}: BuildModeCSSOptions): string {
  const vars = formatDeclarations(tokens, declarations);

  const attributeSelector = Array.isArray(selector)
    ? selector.join(",\n")
    : selector;

  const mediaBlock = mediaQuery
    ? [
        "",
        `@media ${mediaQuery} {`,
        `  ${excludeSelector ? `:root:not(${excludeSelector})` : ":root"} {`,
        vars,
        "  }",
        "}",
      ]
    : [];

  return [...mediaBlock, "", `${attributeSelector} {`, vars, "}", ""].join(
    "\n",
  );
}

/** How one side of a combined mode is activated. */
export interface ModeCondition {
  /** OS-level media query that activates the mode. */
  mediaQuery: string;
  /** Attribute selector that forces the mode on. */
  selector: string;
  /** Attribute selector on `:root` that suppresses the media query. */
  excludeSelector: string;
}

interface BuildCombinedModeCSSOptions {
  /** The two modes that must both be active (e.g. dark + high contrast). */
  modes: [ModeCondition, ModeCondition];
  tokens: ModeToken[];
}

/**
 * Generates CSS override blocks for the intersection of two modes, e.g. dark
 * AND high contrast.
 *
 * Each mode can be switched on by its attribute or by the OS, so there are four
 * ways for both to be active and one block is emitted for each:
 *
 * 1. both attributes
 * 2. first attribute + second media query
 * 3. first media query + second attribute
 * 4. both media queries
 *
 * Every selector is more specific than the single-mode blocks it has to beat,
 * so the combined values win regardless of source order.
 */
export function buildCombinedModeCSS({
  modes: [a, b],
  tokens,
}: BuildCombinedModeCSSOptions): string {
  const vars = formatDeclarations(tokens);
  const rootUnless = (...excluded: string[]) =>
    `:root${excluded.map((selector) => `:not(${selector})`).join("")}`;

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

  // The attribute for one mode, with the other mode coming from the OS. The
  // attribute may sit on `:root` itself or on a descendant.
  const attributeWithMedia = (attribute: ModeCondition, os: ModeCondition) => {
    const root = rootUnless(os.excludeSelector);
    return block(
      [`${root}${attribute.selector}`, `${root} ${attribute.selector}`],
      os.mediaQuery,
    );
  };

  return [
    ...block([
      `${a.selector}${b.selector}`,
      `${a.selector} ${b.selector}`,
      `${b.selector} ${a.selector}`,
    ]),
    ...attributeWithMedia(a, b),
    ...attributeWithMedia(b, a),
    ...block(
      [rootUnless(a.excludeSelector, b.excludeSelector)],
      `${a.mediaQuery} and ${b.mediaQuery}`,
    ),
    "",
  ].join("\n");
}
