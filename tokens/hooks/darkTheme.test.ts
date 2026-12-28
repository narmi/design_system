import { darkThemeRgb } from "./darkTheme.mjs";

describe("darkThemeRgb", () => {
  it("lifts a dark color to the lightness floor, keeping its hue", () => {
    // --color-pine (#1A4338): oklch(0.72 0.0502 173.15) in sRGB
    expect(darkThemeRgb("#1A4338")).toEqual({ r: 133, g: 175, b: 162 });
  });

  it("leaves a color that is already light enough unchanged", () => {
    // --color-cactus
    expect(darkThemeRgb("#7FBC5B")).toEqual({ r: 127, g: 188, b: 91 });
  });

  it("turns a near-black color white", () => {
    expect(darkThemeRgb("#0A0A0A")).toEqual({ r: 255, g: 255, b: 255 });
  });

  it("accepts rgb() input", () => {
    expect(darkThemeRgb("rgb(0, 101, 83)")).toEqual({ r: 102, g: 182, b: 161 });
  });
});
