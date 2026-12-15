import fs from "fs";
import path from "path";
import { buildModeCSS } from "./modes";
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
