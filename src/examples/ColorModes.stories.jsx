import React from "react";

export default {
  title: "Examples/Color Modes",
  parameters: {
    docs: {
      description: {
        component: `
Color modes allow the design system to adapt to user preferences like dark mode and
high contrast.

Light/dark is an opt-in, three-state user preference stored on the \`<html>\` element
as a \`data-color-scheme\` attribute, which your application manages:

- _no attribute_ → always use the light palette; dark never applies until you opt in
- \`data-color-scheme="system"\` → **System**: follow the OS via the
  \`prefers-color-scheme: dark\` media query (any value other than \`light\` or
  \`dark\` behaves the same)
- \`data-color-scheme="light"\` → **Light**: always use the light palette, even when the
  OS reports dark
- \`data-color-scheme="dark"\` → **Dark**: always use the dark palette

Dark mode currently covers ink (\`--font-color-*\`, \`--border-color-default\`,
\`--border-color-light\`) and background (\`--bgColor-*\`) tokens. It combines with
contrast: when dark and high contrast are both active, the \`dark-contrast-more\`
palette applies.

Contrast is a three-state user preference stored on the \`<html>\` element as a
\`data-prefers-contrast\` attribute:

- _no attribute_ → **System**: follow the OS via the \`prefers-contrast: more\` media query
- \`data-prefers-contrast="less"\` → **Standard**: force the default palette even
  when the OS reports increased contrast
- \`data-prefers-contrast="more"\` → **High Contrast**: force the high-contrast palette

Status colors additionally support **color-vision-deficiency** palettes via a
\`data-color-vision-deficiency\` attribute (\`red-green\` (aliases: \`protanopia\`, \`deuteranopia\`),
\`tritanopia\`). See the **Examples/Color Vision** story for details.

All three attributes are listed in
[Design Tokens/Color](?path=/docs/design-tokens-color--docs).

### Authoring high-contrast overrides in components

Use the \`contrastMore\` Sass mixin (from \`src/base-styles/scss-utils.scss\`,
already available in every component \`.scss\`) to fence styles that should
only apply when the user prefers more contrast. It expands into the same
two selectors emitted by the token pipeline: a \`prefers-contrast: more\`
media query (scoped so \`data-prefers-contrast="less"\` opts out) and a
\`[data-prefers-contrast="more"]\` block. The parent selector at the call
site is preserved in both blocks via \`&\`.

\`\`\`scss
.nds-card {
  border: 1px solid var(--border-color-default);

  @include contrastMore {
    border-color: #000;
    background: #fff;
  }
}
\`\`\`

### Authoring dark scheme overrides in components

Mode-aware tokens cover most cases. Where a token cannot express the difference,
the \`colorSchemeDark\` Sass mixin fences styles to the dark color scheme. It
expands into the same two selectors the token pipeline emits for dark.

\`\`\`scss
.nds-button--primary {
  color: var(--color-white);

  @include colorSchemeDark {
    color: var(--bgColor-white);
  }
}
\`\`\`

**Use the "Color Mode" and "Contrast" toolbar buttons to switch between states and see the changes below.**
        `,
      },
    },
  },
};

const swatchStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: "64px",
  borderRadius: "4px",
  border: "1px solid var(--border-color-default)",
  fontSize: "14px",
  fontWeight: 600,
  color: "var(--font-color-primary)",
};

const labelStyle = {
  fontSize: "13px",
  marginTop: "4px",
  color: "var(--font-color-secondary)",
  fontFamily: "monospace",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
  gap: "16px",
  marginBottom: "32px",
};

const sectionHeadingStyle = {
  fontSize: "16px",
  fontWeight: 700,
  marginBottom: "12px",
  color: "var(--font-color-heading)",
};

const backgroundTokens = [
  { name: "--bgColor-white", label: "white" },
  { name: "--bgColor-snowGrey", label: "snowGrey" },
  { name: "--bgColor-neutralGrey", label: "neutralGrey" },
  { name: "--bgColor-smokeGrey", label: "smokeGrey" },
  { name: "--bgColor-blueGrey", label: "blueGrey" },
  { name: "--bgColor-cloudGrey", label: "cloudGrey" },
];

const fontTokens = [
  { name: "--font-color-heading", label: "heading" },
  { name: "--font-color-primary", label: "primary" },
  { name: "--font-color-secondary", label: "secondary" },
  { name: "--font-color-hint", label: "hint" },
];

const borderTokens = [
  { name: "--border-color-default", label: "default" },
  { name: "--border-color-light", label: "light" },
  { name: "--border-color-primary", label: "primary" },
];

export const Specimen = () => (
  <div style={{ fontFamily: "var(--font-family-default, sans-serif)" }}>
    <p
      style={{
        fontSize: "14px",
        color: "var(--font-color-secondary)",
        marginBottom: "32px",
      }}
    >
      Use the <strong>Color Mode</strong> and <strong>Contrast</strong> toolbar
      buttons to change the color mode.
    </p>

    {/* Background Colors */}
    <div style={sectionHeadingStyle}>Background Colors</div>
    <div style={gridStyle}>
      {backgroundTokens.map(({ name, label }) => (
        <div key={name}>
          <div style={{ ...swatchStyle, backgroundColor: `var(${name})` }}>
            Aa
          </div>
          <div style={labelStyle}>{label}</div>
        </div>
      ))}
    </div>

    {/* Font Colors */}
    <div style={sectionHeadingStyle}>Font Colors</div>
    <div style={gridStyle}>
      {fontTokens.map(({ name, label }) => (
        <div key={name}>
          <div
            style={{
              ...swatchStyle,
              backgroundColor: "var(--bgColor-white)",
              color: `var(${name})`,
              fontSize: "16px",
            }}
          >
            The quick brown fox
          </div>
          <div style={labelStyle}>{label}</div>
        </div>
      ))}
    </div>

    {/* Border Colors */}
    <div style={sectionHeadingStyle}>Border Colors</div>
    <div style={gridStyle}>
      {borderTokens.map(({ name, label }) => (
        <div key={name}>
          <div
            style={{
              ...swatchStyle,
              backgroundColor: "var(--bgColor-white)",
              borderWidth: "2px",
              borderStyle: "solid",
              borderColor: `var(${name})`,
            }}
          >
            border
          </div>
          <div style={labelStyle}>{label}</div>
        </div>
      ))}
    </div>
  </div>
);
Specimen.storyName = "Color Modes";
