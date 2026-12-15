import Color from "colorjs.io";
import { darkThemeRgb, toRgb } from "./darkTheme.mjs";

/**
 * Custom transforms for style-dictionary.
 * Keys are transform names, values are transform definitions.
 */
export const transforms = {
  "custom/name/kebab": {
    type: "name",
    transform: ({ attributes }) => {
      const { category, type, item } = attributes;
      if (type === "background") return `bgColor-${item}`;
      if (["theme", "alpha", "space", "elevation"].includes(type))
        return `${type}-${item}`;
      if (["narmi", "system"].includes(type)) return `${category}-${item}`;
      return `${category}-${type}-${item}`;
    },
  },
  "custom/name/rgbList": {
    type: "name",
    filter: ({ attributes }) => attributes.category === "color",
    transform: ({ attributes }) => {
      const { type, item } = attributes;
      return type === "theme" ? `theme-rgb-${item}` : `rgb-${item}`;
    },
  },
  "custom/value/alpha": {
    type: "value",
    filter: ({ attributes }) => attributes.type === "alpha",
    transform: ({ original }) => original.value,
  },
  "custom/value/native-unitless": {
    type: "value",
    transform: ({ original }) => {
      const { value } = original;
      if (typeof value === "string" && value.includes("px")) {
        return value.replace("px", "");
      }
      return value;
    },
  },
  "custom/value/native-number": {
    type: "value",
    filter: ({ attributes }) =>
      ["radius", "size", "alpha", "lineHeight", "space"].some(
        (t) => attributes.type === t,
      ),
    transform: ({ original }) => parseFloat(original.value),
  },
  "custom/value/rgbList": {
    type: "value",
    filter: ({ attributes }) =>
      attributes.category === "color" && attributes.type !== "alpha",
    transform: ({ original }) => {
      const [r, g, b] = new Color(original.value)
        .to("srgb")
        .coords.map((channel) => Math.round(channel * 255));
      return `${r}, ${g}, ${b}`;
    },
  },
  // The dark scheme's RGB lists: theme colors are adjusted for dark
  // backgrounds, every other color converts as in `custom/value/rgbList`.
  // Theme tokens are references, so this has to be transitive; by the time it
  // runs on one, the value it points at is already an RGB list.
  "custom/value/rgbListDark": {
    type: "value",
    transitive: true,
    filter: ({ attributes }) => attributes.category === "color",
    transform: ({ value, attributes }) => {
      const color = /^\d+, \d+, \d+$/.test(value) ? `rgb(${value})` : value;
      const { r, g, b } =
        attributes.type === "theme" ? darkThemeRgb(color) : toRgb(color);
      return `${r}, ${g}, ${b}`;
    },
  },
  "custom/value/pxToRem": {
    type: "value",
    filter: ({ attributes }) => {
      const { category, type } = attributes;
      return (
        (type === "size" && category === "font") ||
        (type === "border" && category === "radius")
      );
    },
    transform: (token, options) => {
      const base = (options && options.basePxFontSize) || 16;
      const floatVal = parseFloat(token.value);
      if (floatVal === 0) return floatVal;
      return `${floatVal / base}rem`;
    },
  },
};
