import{a as e,n as t}from"./rolldown-runtime-DaJ6WEGw.js";import{t as n}from"./react-BDsysHVl.js";var r,i,a,o,s,c,l,u,d,f,p;t((()=>{r=e(n()),i={title:`Examples/Color Modes`,parameters:{docs:{description:{component:'\nColor modes allow the design system to adapt to user preferences like dark mode and\nhigh contrast.\n\nLight/dark is an opt-in, three-state user preference stored on the `<html>` element\nas a `data-color-scheme` attribute, which your application manages:\n\n- _no attribute_ → always use the light palette; dark never applies until you opt in\n- `data-color-scheme="system"` → **System**: follow the OS via the\n  `prefers-color-scheme: dark` media query (any value other than `light` or\n  `dark` behaves the same)\n- `data-color-scheme="light"` → **Light**: always use the light palette, even when the\n  OS reports dark\n- `data-color-scheme="dark"` → **Dark**: always use the dark palette\n\nDark mode currently covers ink (`--font-color-*`, `--border-color-default`,\n`--border-color-light`) and background (`--bgColor-*`) tokens. It combines with\ncontrast: when dark and high contrast are both active, the `dark-contrast-more`\npalette applies.\n\nContrast is a three-state user preference stored on the `<html>` element as a\n`data-prefers-contrast` attribute:\n\n- _no attribute_ → **System**: follow the OS via the `prefers-contrast: more` media query\n- `data-prefers-contrast="less"` → **Standard**: force the default palette even\n  when the OS reports increased contrast\n- `data-prefers-contrast="more"` → **High Contrast**: force the high-contrast palette\n\nStatus colors additionally support **color-vision-deficiency** palettes via a\n`data-color-vision-deficiency` attribute (`red-green` (aliases: `protanopia`, `deuteranopia`),\n`tritanopia`). See the **Examples/Color Vision** story for details.\n\nAll three attributes are listed in\n[Design Tokens/Color](?path=/docs/design-tokens-color--docs).\n\n### Authoring high-contrast overrides in components\n\nUse the `contrastMore` Sass mixin (from `src/base-styles/scss-utils.scss`,\nalready available in every component `.scss`) to fence styles that should\nonly apply when the user prefers more contrast. It expands into the same\ntwo selectors emitted by the token pipeline: a `prefers-contrast: more`\nmedia query (scoped so `data-prefers-contrast="less"` opts out) and a\n`[data-prefers-contrast="more"]` block. The parent selector at the call\nsite is preserved in both blocks via `&`.\n\n```scss\n.nds-card {\n  border: 1px solid var(--border-color-default);\n\n  @include contrastMore {\n    border-color: #000;\n    background: #fff;\n  }\n}\n```\n\n### Authoring dark scheme overrides in components\n\nMode-aware tokens cover most cases. Where a token cannot express the difference,\nthe `colorSchemeDark` Sass mixin fences styles to the dark color scheme. It\nexpands into the same two selectors the token pipeline emits for dark.\n\n```scss\n.nds-avatar {\n  filter: none;\n\n  @include colorSchemeDark {\n    filter: brightness(0.9);\n  }\n}\n```\n\n**Use the "Color Mode" and "Contrast" toolbar buttons to switch between states and see the changes below.**\n        '}}}},a={display:`flex`,alignItems:`center`,justifyContent:`center`,height:`64px`,borderRadius:`4px`,border:`1px solid var(--border-color-default)`,fontSize:`14px`,fontWeight:600,color:`var(--font-color-primary)`},o={fontSize:`13px`,marginTop:`4px`,color:`var(--font-color-secondary)`,fontFamily:`monospace`},s={display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(160px, 1fr))`,gap:`16px`,marginBottom:`32px`},c={fontSize:`16px`,fontWeight:700,marginBottom:`12px`,color:`var(--font-color-heading)`},l=[{name:`--bgColor-white`,label:`white`},{name:`--bgColor-snowGrey`,label:`snowGrey`},{name:`--bgColor-neutralGrey`,label:`neutralGrey`},{name:`--bgColor-smokeGrey`,label:`smokeGrey`},{name:`--bgColor-blueGrey`,label:`blueGrey`},{name:`--bgColor-cloudGrey`,label:`cloudGrey`}],u=[{name:`--font-color-heading`,label:`heading`},{name:`--font-color-primary`,label:`primary`},{name:`--font-color-secondary`,label:`secondary`},{name:`--font-color-hint`,label:`hint`}],d=[{name:`--border-color-default`,label:`default`},{name:`--border-color-light`,label:`light`},{name:`--border-color-primary`,label:`primary`}],f=()=>r.createElement(`div`,{style:{fontFamily:`var(--font-family-default, sans-serif)`}},r.createElement(`p`,{style:{fontSize:`14px`,color:`var(--font-color-secondary)`,marginBottom:`32px`}},`Use the `,r.createElement(`strong`,null,`Color Mode`),` and `,r.createElement(`strong`,null,`Contrast`),` toolbar buttons to change the color mode.`),r.createElement(`div`,{style:c},`Background Colors`),r.createElement(`div`,{style:s},l.map(({name:e,label:t})=>r.createElement(`div`,{key:e},r.createElement(`div`,{style:{...a,backgroundColor:`var(${e})`}},`Aa`),r.createElement(`div`,{style:o},t)))),r.createElement(`div`,{style:c},`Font Colors`),r.createElement(`div`,{style:s},u.map(({name:e,label:t})=>r.createElement(`div`,{key:e},r.createElement(`div`,{style:{...a,backgroundColor:`var(--bgColor-white)`,color:`var(${e})`,fontSize:`16px`}},`The quick brown fox`),r.createElement(`div`,{style:o},t)))),r.createElement(`div`,{style:c},`Border Colors`),r.createElement(`div`,{style:s},d.map(({name:e,label:t})=>r.createElement(`div`,{key:e},r.createElement(`div`,{style:{...a,backgroundColor:`var(--bgColor-white)`,borderWidth:`2px`,borderStyle:`solid`,borderColor:`var(${e})`}},`border`),r.createElement(`div`,{style:o},t))))),f.storyName=`Color Modes`,f.__docgenInfo={description:``,methods:[],displayName:`Specimen`},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => <div style={{
  fontFamily: "var(--font-family-default, sans-serif)"
}}>
    <p style={{
    fontSize: "14px",
    color: "var(--font-color-secondary)",
    marginBottom: "32px"
  }}>
      Use the <strong>Color Mode</strong> and <strong>Contrast</strong> toolbar
      buttons to change the color mode.
    </p>

    {/* Background Colors */}
    <div style={sectionHeadingStyle}>Background Colors</div>
    <div style={gridStyle}>
      {backgroundTokens.map(({
      name,
      label
    }) => <div key={name}>
          <div style={{
        ...swatchStyle,
        backgroundColor: \`var(\${name})\`
      }}>
            Aa
          </div>
          <div style={labelStyle}>{label}</div>
        </div>)}
    </div>

    {/* Font Colors */}
    <div style={sectionHeadingStyle}>Font Colors</div>
    <div style={gridStyle}>
      {fontTokens.map(({
      name,
      label
    }) => <div key={name}>
          <div style={{
        ...swatchStyle,
        backgroundColor: "var(--bgColor-white)",
        color: \`var(\${name})\`,
        fontSize: "16px"
      }}>
            The quick brown fox
          </div>
          <div style={labelStyle}>{label}</div>
        </div>)}
    </div>

    {/* Border Colors */}
    <div style={sectionHeadingStyle}>Border Colors</div>
    <div style={gridStyle}>
      {borderTokens.map(({
      name,
      label
    }) => <div key={name}>
          <div style={{
        ...swatchStyle,
        backgroundColor: "var(--bgColor-white)",
        borderWidth: "2px",
        borderStyle: "solid",
        borderColor: \`var(\${name})\`
      }}>
            border
          </div>
          <div style={labelStyle}>{label}</div>
        </div>)}
    </div>
  </div>`,...f.parameters?.docs?.source}}},p=[`Specimen`]}))();export{f as Specimen,p as __namedExportsOrder,i as default};