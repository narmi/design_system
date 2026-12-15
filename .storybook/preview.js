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

// Each toolbar button shows its selected item (`dynamicTitle`), so every item
// title names its setting as well as its value. Otherwise the buttons read
// "System", "System", ... with nothing to tell them apart.
export const globalTypes = {
  colorMode: {
    description: "Color mode (light/dark)",
    toolbar: {
      title: "Color Mode",
      items: [
        { value: "system", title: "Color mode: System" },
        { value: "light", title: "Color mode: Light" },
        { value: "dark", title: "Color mode: Dark" },
      ],
      dynamicTitle: true,
    },
  },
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
  colorMode: "system",
  contrast: "system",
  colorVision: "none",
};

export const decorators = [NdsStyles, ExamplesBackground];
export const tags = ["autodocs"];
