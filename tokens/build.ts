/**
 * Design token build script.
 * Uses style-dictionary v5 to compile token sources into platform distributions.
 */
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import StyleDictionary from "style-dictionary";
import type { Config } from "style-dictionary/types";
import {
  transforms as sdTransforms,
  formats as sdFormats,
} from "style-dictionary/enums";
import { transforms } from "./hooks/transforms.mjs";
import { filters } from "./hooks/filters.mjs";
import { formats } from "./hooks/formats.mjs";
import {
  COLOR_MODES,
  COLOR_SCHEME_OPT_IN_SELECTOR,
  COLOR_VISION_DEFICIENCIES,
  cvdSelectors,
  cvdSourceDir,
} from "./constants.js";
import { darkThemeRgb } from "./hooks/darkTheme.mjs";
import { buildDarkThemeCSS, buildModeCSS, DARK_THEME_COLORS } from "./modes.js";
import type {
  BuildModeCSSOptions,
  DarkThemeColor,
  ModeCondition,
} from "./modes.js";
import type { ColorVisionDeficiency } from "./constants.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const getBuildPath = (subdir: string): string =>
  `${path.resolve(root, "dist/tokens")}/${subdir}/`;

// ─── Transform groups ────────────────────────────────────────────────────────

const CSS_TRANSFORMS = [
  sdTransforms.attributeCti,
  sdTransforms.colorCss,
  "custom/name/kebab",
  "custom/value/alpha",
];

// ─── Source paths ────────────────────────────────────────────────────────────

const baseSources = [
  path.resolve(__dirname, "primitives/**/*.json"),
  path.resolve(__dirname, "semantic/light/**/*.json"),
];

const modeContrastMoreSources = [
  path.resolve(__dirname, "semantic/light-contrast-more/**/*.json"),
];

// ─── Shared hooks ────────────────────────────────────────────────────────────

const sharedHooks = { transforms, filters, formats };

// ─── Base config ─────────────────────────────────────────────────────────────

const baseConfig: Config = {
  source: baseSources,
  hooks: sharedHooks,
  platforms: {
    json: {
      buildPath: getBuildPath("json"),
      files: [{ destination: "tokens.json", format: sdFormats.jsonNested }],
    },
    css: {
      basePxFontSize: 16,
      transforms: [...CSS_TRANSFORMS, "custom/value/pxToRem"],
      buildPath: getBuildPath("css"),
      files: [
        {
          destination: "tokens.css",
          format: "custom/css-variables",
          options: { colorScheme: false },
        },
        { destination: "tokens.scss", format: sdFormats.cssVariables },
      ],
      options: { outputReferences: true },
    },
    cssRgbColors: {
      transforms: [
        sdTransforms.attributeCti,
        "custom/name/rgbList",
        "custom/value/rgbList",
      ],
      buildPath: getBuildPath("css"),
      files: [
        {
          filter: "rgbColorFilter",
          destination: "rgbColors.css",
          format: sdFormats.cssVariables,
        },
        {
          filter: "rgbColorFilter",
          destination: "rgbColors.scss",
          format: sdFormats.cssVariables,
        },
      ],
    },
    manifest: {
      transforms: CSS_TRANSFORMS,
      buildPath: getBuildPath("js"),
      files: [{ destination: "manifest.js", format: "custom/cjs-nested" }],
    },
    manifestES6: {
      transforms: CSS_TRANSFORMS,
      buildPath: getBuildPath("js"),
      files: [{ destination: "manifest.esm.js", format: "custom/esm-nested" }],
    },
    jsColorsModule: {
      transforms: [...CSS_TRANSFORMS, sdTransforms.namePascal],
      buildPath: getBuildPath("js"),
      files: [
        {
          filter: "isColor",
          destination: "colors.js",
          format: sdFormats.javascriptModuleFlat,
        },
      ],
    },
    jsColorsES6: {
      transforms: [...CSS_TRANSFORMS, sdTransforms.namePascal],
      buildPath: getBuildPath("js"),
      files: [
        {
          filter: "isColor",
          destination: "colors.esm.js",
          format: sdFormats.javascriptEs6,
        },
      ],
    },
    reactNativeWeb: {
      transforms: [
        sdTransforms.attributeCti,
        "custom/value/native-unitless",
        "custom/value/native-number",
      ],
      buildPath: getBuildPath("js"),
      files: [
        { destination: "reactNativeWeb.js", format: "custom/cjs-nested" },
      ],
    },
  },
};

// ─── High contrast mode config ───────────────────────────────────────────────

const modeConfig: Config = {
  source: modeContrastMoreSources,
  hooks: {
    transforms,
    filters,
    actions: {
      "append-high-contrast": {
        do: (dictionary) => {
          const modeBlock = buildModeCSS({
            mediaQuery: COLOR_MODES.highContrast.mediaQuery,
            selector: COLOR_MODES.highContrast.selector,
            excludeSelector: COLOR_MODES.standardContrast.selector,
            tokens: dictionary.allTokens,
          });
          const cssDir = getBuildPath("css");
          fs.appendFileSync(`${cssDir}tokens.css`, modeBlock);
          fs.appendFileSync(`${cssDir}tokens.scss`, modeBlock);
        },
        undo: () => {},
      },
    },
  },
  platforms: {
    cssMode: {
      basePxFontSize: 16,
      transforms: [...CSS_TRANSFORMS, "custom/value/pxToRem"],
      buildPath: getBuildPath("css"),
      actions: ["append-high-contrast"],
      files: [],
    },
  },
};

// ─── Color-vision-deficiency mode config ─────────────────────────────────────

/**
 * Builds a style-dictionary config for one CVD palette, mirroring the high
 * contrast setup: the palette's `semantic/cvd-*` source is compiled and its
 * tokens appended to the CSS/SCSS as an attribute-only override block (no media
 * query — there is no OS signal for CVD). Clinical-name aliases render as extra
 * selectors sharing the block.
 */
function cvdConfig(cvd: ColorVisionDeficiency): Config {
  return {
    source: [
      path.resolve(__dirname, `semantic/${cvdSourceDir(cvd)}/**/*.json`),
    ],
    hooks: {
      transforms,
      filters,
      actions: {
        "append-cvd": {
          do: (dictionary) => {
            const modeBlock = buildModeCSS({
              selector: cvdSelectors(cvd),
              tokens: dictionary.allTokens,
            });
            const cssDir = getBuildPath("css");
            fs.appendFileSync(`${cssDir}tokens.css`, modeBlock);
            fs.appendFileSync(`${cssDir}tokens.scss`, modeBlock);
          },
          undo: () => {},
        },
      },
    },
    platforms: {
      cssMode: {
        basePxFontSize: 16,
        transforms: [...CSS_TRANSFORMS, "custom/value/pxToRem"],
        buildPath: getBuildPath("css"),
        actions: ["append-cvd"],
        files: [],
      },
    },
  };
}

// ─── Dark mode configs ───────────────────────────────────────────────────────

/**
 * Builds a style-dictionary config that compiles one `semantic/<dir>` source
 * and appends its tokens to the CSS/SCSS distributions as the override blocks
 * `mode` describes, mirroring the high contrast setup.
 *
 * The RGB list distribution (`rgbColors.css`) holds its own version of each
 * mode: the same blocks are appended there with the mode's `--rgb-*` values.
 *
 * With `darkTheme`, both distributions also get the dark theme colors: default
 * `--theme-*-dark` / `--theme-rgb-*-dark` values on `:root`, and blocks that
 * point the theme colors at them while the mode is on (`buildDarkThemeCSS`).
 */
function appendModeConfig(
  sourceDir: string,
  mode: Omit<BuildModeCSSOptions, "tokens">,
  { darkTheme }: { darkTheme?: ModeCondition & { selector: string } } = {},
): Config {
  const action = `append-${sourceDir}`;
  const rgbAction = `${action}-rgb`;
  const append = (file: string, block: string) => {
    const cssDir = getBuildPath("css");
    fs.appendFileSync(`${cssDir}${file}.css`, block);
    fs.appendFileSync(`${cssDir}${file}.scss`, block);
  };
  return {
    // The base sources are included only so theme tokens (and the references
    // behind them) are available; `isSource` marks this mode's own tokens.
    include: darkTheme ? baseSources : [],
    source: [path.resolve(__dirname, `semantic/${sourceDir}/**/*.json`)],
    hooks: {
      transforms,
      filters,
      actions: {
        [action]: {
          do: (dictionary) => {
            append(
              "tokens",
              buildModeCSS({
                ...mode,
                tokens: dictionary.allTokens.filter((token) => token.isSource),
              }),
            );
            if (!darkTheme) return;
            // The default theme's dark colors, as full values and RGB lists.
            const hex = {} as Record<DarkThemeColor, string>;
            const rgbList = {} as Record<DarkThemeColor, string>;
            for (const color of DARK_THEME_COLORS) {
              const token = dictionary.allTokens.find(
                ({ attributes }) =>
                  attributes?.type === "theme" && attributes.item === color,
              );
              if (!token) throw new Error(`No theme token for "${color}".`);
              const channels = Object.values(darkThemeRgb(token.value));
              rgbList[color] = channels.join(", ");
              hex[color] =
                `#${channels.map((c) => c.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
            }
            append(
              "tokens",
              buildDarkThemeCSS({
                mode: darkTheme,
                prefix: "theme",
                defaults: hex,
              }),
            );
            append(
              "rgbColors",
              buildDarkThemeCSS({
                mode: darkTheme,
                prefix: "theme-rgb",
                defaults: rgbList,
              }),
            );
          },
          undo: () => {},
        },
        [rgbAction]: {
          do: (dictionary) => {
            append(
              "rgbColors",
              buildModeCSS({
                ...mode,
                // `color-scheme` and the like belong to tokens.css only.
                declarations: [],
                tokens: dictionary.allTokens.filter(
                  (token) => token.isSource && filters.rgbColorFilter(token),
                ),
              }),
            );
          },
          undo: () => {},
        },
      },
    },
    platforms: {
      cssMode: {
        basePxFontSize: 16,
        transforms: [...CSS_TRANSFORMS, "custom/value/pxToRem"],
        buildPath: getBuildPath("css"),
        actions: [action],
        files: [],
      },
      cssRgbMode: {
        transforms: [
          sdTransforms.attributeCti,
          "custom/name/rgbList",
          "custom/value/rgbList",
        ],
        buildPath: getBuildPath("css"),
        actions: [rgbAction],
        files: [],
      },
    },
  };
}

const darkCondition: ModeCondition & { selector: string } = {
  mediaQuery: COLOR_MODES.dark.mediaQuery,
  selector: COLOR_MODES.dark.selector,
  requireSelector: COLOR_SCHEME_OPT_IN_SELECTOR,
  excludeSelector: COLOR_MODES.light.selector,
};

const highContrastCondition: ModeCondition = {
  mediaQuery: COLOR_MODES.highContrast.mediaQuery,
  selector: COLOR_MODES.highContrast.selector,
  excludeSelector: COLOR_MODES.standardContrast.selector,
};

// Dark is opt-in: `[data-color-scheme="dark"]` forces it. With the attribute
// present on `:root` and not `light`, it follows `prefers-color-scheme: dark`.
// With no attribute (or `light`) the light palette always applies. Theme colors
// switch to the consumer's `-dark` versions under the same conditions.
const darkConfig = appendModeConfig(
  "dark",
  { ...darkCondition, declarations: ["color-scheme: dark"] },
  { darkTheme: darkCondition },
);

// Dark + high contrast: applies only where both modes are active.
const darkContrastMoreConfig = appendModeConfig("dark-contrast-more", {
  ...darkCondition,
  and: highContrastCondition,
});

// ─── Build ───────────────────────────────────────────────────────────────────

async function main() {
  const sdBase = new StyleDictionary(baseConfig);
  await sdBase.buildAllPlatforms();

  const sdMode = new StyleDictionary(modeConfig);
  await sdMode.buildAllPlatforms();

  for (const cvd of COLOR_VISION_DEFICIENCIES) {
    const sdCvd = new StyleDictionary(cvdConfig(cvd));
    await sdCvd.buildAllPlatforms();
  }

  for (const config of [darkConfig, darkContrastMoreConfig]) {
    const sdDark = new StyleDictionary(config);
    await sdDark.buildAllPlatforms();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
