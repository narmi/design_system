import React from "react";
import "./story-styles.css";
import "../src/index.scss";
// Injects the required viewport meta tag into the preview iframe, matching
// what published consumers get via `src/index.ts`.
import "../src/util/viewport";
import { NdsStyles, ExamplesBackground } from "./decorators";
import { docs } from "./theme/narmi";

export const parameters = {
  viewMode: "docs",
  a11y: {
    // Fail `pnpm run test:storybook` (and the Storybook a11y CI job) on any
    // axe violation. Pre-existing violations are tolerated through
    // `.storybook/a11y-baseline.json`; see scripts/testStorybook.mjs.
    test: "error",
  },
  previewTabs: {
    "storybook/docs/panel": { index: -1 },
  },
  docs: {
    theme: docs,
  },
  actions: {},
  controls: {
    sort: "requiredFirst",
    exclude: /children/,
    matchers: {
      color: /(background|color)$/i,
    },
  },
  options: {
    storySort: {
      order: [
        "Introduction",
        ["Welcome", "Release Notes"],
        "Design Tokens",
        "Style",
        "Components",
        "Hooks",
        "Utilities",
        ["Formatters"],
      ],
    },
  },
};

// The color mode selector is always offered in local development
// (`storybook dev`, and the Vitest story tests). The published Storybook
// (`storybook build`) hides it and always renders the light palette, unless
// the page is opened with `?planedogs=true`.
const COLOR_MODE_FLAG = "planedogs";

const hasColorModeFlag = () => {
  const isFlagSet = (targetWindow) =>
    new URLSearchParams(targetWindow.location.search).get(COLOR_MODE_FLAG) ===
    "true";
  try {
    // Stories render in an iframe; the flag is on the manager's (parent) URL.
    // Remember it for the session so it survives reloads and navigation.
    if (isFlagSet(window) || isFlagSet(window.parent)) {
      window.sessionStorage.setItem(COLOR_MODE_FLAG, "true");
    }
    return window.sessionStorage.getItem(COLOR_MODE_FLAG) === "true";
  } catch {
    // Cross-origin parent or storage unavailable: leave the selector hidden.
    return false;
  }
};

const hasColorModeSelector = import.meta.env.DEV || hasColorModeFlag();

export const globalTypes = {
  ...(hasColorModeSelector
    ? {
        colorMode: {
          description: "Color mode (light/dark)",
          toolbar: {
            title: "Color Mode",
            items: [
              { value: "light", title: "Color mode: Light" },
              { value: "system", title: "Color mode: System" },
              { value: "dark", title: "Color mode: Dark" },
            ],
            dynamicTitle: true,
          },
        },
      }
    : {}),
  contrast: {
    description: "Color contrast mode",
    toolbar: {
      title: "Contrast",
      items: [
        { value: "system", title: "Contrast: System" },
        { value: "standard", title: "Contrast: Standard" },
        { value: "more", title: "Contrast: High" },
      ],
      dynamicTitle: true,
    },
  },
  colorVision: {
    description: "Color vision deficiency simulation palette",
    toolbar: {
      title: "Color Vision",
      items: [
        { value: "none", title: "Color vision: Typical" },
        {
          value: "red-green",
          title: "Color vision: Protanopia / Deuteranopia",
        },
        { value: "tritanopia", title: "Color vision: Tritanopia" },
      ],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = {
  // Always start in light, including when the selector is offered; dark and
  // system are opt-in from the toolbar.
  colorMode: "light",
  contrast: "system",
  colorVision: "none",
};

export const decorators = [NdsStyles, ExamplesBackground];
export const tags = ["autodocs"];
