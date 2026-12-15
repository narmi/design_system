import fs from "fs";
import path from "path";
import { buildDarkThemeCSS, buildModeCSS } from "./modes";
import { COLOR_MODES, COLOR_SCHEME_OPT_IN_SELECTOR } from "./constants";

const tokens = [{ name: "bgColor-white", value: "#161616" }];

const dark = {
  mediaQuery: COLOR_MODES.dark.mediaQuery,
  selector: COLOR_MODES.dark.selector,
  requireSelector: COLOR_SCHEME_OPT_IN_SELECTOR,
  excludeSelector: COLOR_MODES.light.selector,
};

const highContrast = {
  mediaQuery: COLOR_MODES.highContrast.mediaQuery,
  selector: COLOR_MODES.highContrast.selector,
  excludeSelector: COLOR_MODES.standardContrast.selector,
};

/** Flattens a token JSON file into dot-separated token paths. */
const tokenPaths = (mode: string): string[] => {
  const file = path.resolve(__dirname, `semantic/${mode}/color.json`);
  const walk = (node: Record<string, unknown>, prefix: string[]): string[] =>
    Object.entries(node).flatMap(([key, child]) =>
      child !== null && typeof child === "object" && !("value" in child)
        ? walk(child as Record<string, unknown>, [...prefix, key])
        : [[...prefix, key].join(".")],
    );
  return walk(JSON.parse(fs.readFileSync(file, "utf8")), []);
};

describe("buildModeCSS", () => {
  it("emits a media query block that needs the attribute and excludes light", () => {
    const css = buildModeCSS({ ...dark, tokens });
    expect(css).toContain("@media (prefers-color-scheme: dark) {");
    expect(css).toContain(
      ':root[data-color-scheme]:not([data-color-scheme="light"]) {',
    );
  });

  it("emits an attribute block that forces the mode", () => {
    const css = buildModeCSS({ ...dark, tokens });
    expect(css).toContain('\n[data-color-scheme="dark"] {');
    expect(css).toContain("--bgColor-white: #161616;");
  });

  it("emits extra declarations in every block", () => {
    const css = buildModeCSS({
      ...dark,
      declarations: ["color-scheme: dark"],
      tokens,
    });
    expect(css.match(/color-scheme: dark;/g)).toHaveLength(2);
  });
});

describe("buildModeCSS with a second mode", () => {
  const css = buildModeCSS({ ...dark, and: highContrast, tokens });

  it("covers both attributes", () => {
    expect(css).toContain(
      '[data-color-scheme="dark"][data-prefers-contrast="more"]',
    );
  });

  it("covers the dark attribute with OS contrast", () => {
    expect(css).toContain("@media (prefers-contrast: more) {");
    expect(css).toContain(
      ':root:not([data-prefers-contrast="less"])[data-color-scheme="dark"]',
    );
  });

  it("covers OS dark with the contrast attribute", () => {
    expect(css).toContain("@media (prefers-color-scheme: dark) {");
    expect(css).toContain(
      ':root[data-color-scheme]:not([data-color-scheme="light"])[data-prefers-contrast="more"]',
    );
  });

  it("covers OS dark with OS contrast, honoring the opt-in and both opt-outs", () => {
    expect(css).toContain(
      "@media (prefers-color-scheme: dark) and (prefers-contrast: more) {",
    );
    expect(css).toContain(
      ':root[data-color-scheme]:not([data-color-scheme="light"]):not([data-prefers-contrast="less"]) {',
    );
  });

  it("emits the overrides once per block", () => {
    expect(css.match(/--bgColor-white: #161616;/g)).toHaveLength(4);
  });
});

describe("buildDarkThemeCSS", () => {
  const css = buildDarkThemeCSS({
    mode: dark,
    prefix: "theme-rgb",
    defaults: {
      primary: "133, 175, 162",
      secondary: "102, 182, 161",
      tertiary: "127, 188, 91",
    },
  });
  const [defaultsBlock, ...modeBlocks] = css
    .split("}")
    .filter((block) => block.includes("--theme-rgb-"));

  it("sets a default for every dark theme color on :root", () => {
    expect(defaultsBlock).toContain("\n:root {");
    expect(defaultsBlock).toContain("--theme-rgb-primary-dark: 133, 175, 162;");
    expect(defaultsBlock).toContain(
      "--theme-rgb-secondary-dark: 102, 182, 161;",
    );
    expect(defaultsBlock).toContain("--theme-rgb-tertiary-dark: 127, 188, 91;");
    expect(defaultsBlock).toContain(
      "--theme-rgb-link-dark: var(--theme-rgb-secondary-dark);",
    );
  });

  it("points every theme color at its dark version in both dark blocks", () => {
    expect(modeBlocks).toHaveLength(2);
    modeBlocks.forEach((block) => {
      ["primary", "secondary", "tertiary", "link"].forEach((name) => {
        expect(block).toContain(
          `--theme-rgb-${name}: var(--theme-rgb-${name}-dark);`,
        );
      });
    });
  });

  // A color value here would replace a consumer's theme with the default one.
  it("declares no theme color value in a dark block", () => {
    const declarations = modeBlocks.join("").match(/--[\w-]+: [^;]+;/g) ?? [];
    expect(declarations).not.toHaveLength(0);
    declarations.forEach((declaration) => {
      expect(declaration).toMatch(/^--theme-rgb-\w+: var\(--[\w-]+-dark\);$/);
    });
  });

  it("follows the OS under the same selector as the dark tokens", () => {
    expect(css).toContain("@media (prefers-color-scheme: dark) {");
    expect(css).toContain(
      ':root[data-color-scheme]:not([data-color-scheme="light"]) {',
    );
  });

  // A consumer sets its theme on `:root` after this stylesheet, so the bare
  // attribute selector alone would lose to it.
  it("forces dark with a selector that wins over a later :root rule", () => {
    expect(css).toContain(
      '\n:root[data-color-scheme="dark"],\n[data-color-scheme="dark"] {',
    );
  });

  it("uses the prefix for full color values", () => {
    const full = buildDarkThemeCSS({
      mode: dark,
      prefix: "theme",
      defaults: {
        primary: "#85AFA2",
        secondary: "#66B6A1",
        tertiary: "#7FBC5B",
      },
    });
    expect(full).toContain("--theme-primary-dark: #85AFA2;");
    expect(full).toContain("--theme-primary: var(--theme-primary-dark);");
    expect(full).toContain("--theme-link: var(--theme-link-dark);");
  });
});

describe("dark-contrast-more tokens", () => {
  // If dark-contrast-more skipped a token that one of these modes overrides,
  // that mode's value would show through when dark and high contrast are both
  // active (e.g. a light high contrast border on a black surface).
  it.each(["dark", "light-contrast-more"])(
    "overrides every token that %s overrides",
    (mode) => {
      expect(tokenPaths("dark-contrast-more")).toEqual(
        expect.arrayContaining(tokenPaths(mode)),
      );
    },
  );
});
