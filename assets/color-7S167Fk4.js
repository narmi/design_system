import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{i as t}from"./react-BnCtKaSV.js";import{a as n}from"./chunk-W22LQPXL-BAmCyfIs.js";import{f as r,n as i,s as a}from"./blocks-iTxqQvRN.js";import{t as o}from"./mdx-react-shim-9RzcSRdq.js";import{n as s}from"./TokenTable-CnBhD89s.js";import{Background as c,System as l,Theme as u,Transparency as d,t as f}from"./color.stories-yAxFAn5K.js";function p(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{title:`Design Tokens/Color`}),`
`,(0,h.jsx)(n.h1,{id:`color-tokens`,children:`Color Tokens`}),`
`,(0,h.jsx)(n.h2,{id:`theme-colors`,children:`Theme Colors`}),`
`,(0,h.jsxs)(n.p,{children:[`Tokens with the prefix `,(0,h.jsx)(n.code,{children:`--theme`}),` are dedicated to theming. These CSS custom
properties are intended to be overridden by institution settings.`]}),`
`,(0,h.jsx)(i,{of:u,style:{height:`auto`}}),`
`,(0,h.jsx)(n.h3,{id:`enabling-theming-in-your-application`,children:`Enabling theming in your application`}),`
`,(0,h.jsxs)(n.p,{children:[`To set the value of these theming variables, redeclare theme custom properties
in your application `,(0,h.jsx)(n.em,{children:`after`}),` the design system stylesheet link.`]}),`
`,(0,h.jsx)(n.p,{children:`You will need to declare both full values and RGB list values, which are used by
this design system for composing transparent colors:`}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-html`,children:`<link rel="stylesheet" href="<design system style.css url>" />
<style type="text/css">
  /* your theming overrides */
  :root {
    --theme-primary: red;
    --theme-secondary: yellow;
    --theme-rgb-primary: 255, 0, 0;
    --theme-rgb-secondary: 255, 255, 0;
  }
</style>
`})}),`
`,(0,h.jsx)(n.h3,{id:`theming-in-dark-mode`,children:`Theming in dark mode`}),`
`,(0,h.jsxs)(n.p,{children:[`Each theme color has a second custom property for the dark color scheme, with
the suffix `,(0,h.jsx)(n.code,{children:`-dark`}),`. When dark is active, the design system points the theme
color at it: `,(0,h.jsx)(n.code,{children:`--theme-primary`}),` takes the value of `,(0,h.jsx)(n.code,{children:`--theme-primary-dark`}),`,
`,(0,h.jsx)(n.code,{children:`--theme-rgb-primary`}),` the value of `,(0,h.jsx)(n.code,{children:`--theme-rgb-primary-dark`}),`, and so on.`]}),`
`,(0,h.jsxs)(n.p,{children:[`| Light                   | Dark                         |
| ----------------------- | ---------------------------- |
| `,(0,h.jsx)(n.code,{children:`--theme-primary`}),`       | `,(0,h.jsx)(n.code,{children:`--theme-primary-dark`}),`       |
| `,(0,h.jsx)(n.code,{children:`--theme-secondary`}),`     | `,(0,h.jsx)(n.code,{children:`--theme-secondary-dark`}),`     |
| `,(0,h.jsx)(n.code,{children:`--theme-tertiary`}),`      | `,(0,h.jsx)(n.code,{children:`--theme-tertiary-dark`}),`      |
| `,(0,h.jsx)(n.code,{children:`--theme-rgb-primary`}),`   | `,(0,h.jsx)(n.code,{children:`--theme-rgb-primary-dark`}),`   |
| `,(0,h.jsx)(n.code,{children:`--theme-rgb-secondary`}),` | `,(0,h.jsx)(n.code,{children:`--theme-rgb-secondary-dark`}),` |
| `,(0,h.jsx)(n.code,{children:`--theme-rgb-tertiary`}),`  | `,(0,h.jsx)(n.code,{children:`--theme-rgb-tertiary-dark`}),`  |`]}),`
`,(0,h.jsxs)(n.p,{children:[`If your application sets its own theme and opts in to dark, set all six dark
properties in the same `,(0,h.jsx)(n.code,{children:`:root`}),` rule as the light ones. Choose colors that stay
legible on dark backgrounds; the design system uses them as given.`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-css`,children:`:root {
  --theme-primary: #1a4338;
  --theme-rgb-primary: 26, 67, 56;
  --theme-primary-dark: #85afa2;
  --theme-rgb-primary-dark: 133, 175, 162;
  /* ...secondary and tertiary */
}
`})}),`
`,(0,h.jsxs)(n.p,{children:[`Do not write your own dark selectors for theme colors, and do not set them as
inline styles on `,(0,h.jsx)(n.code,{children:`<html>`}),`, which would override the dark color scheme.`]}),`
`,(0,h.jsxs)(n.p,{children:[`A dark property you leave out keeps its default, which is the `,(0,h.jsx)(n.strong,{children:`default`}),`
theme's color and not a version of yours. The defaults are the default theme's
colors raised to a minimum OKLCH lightness of 0.72 (or white, for a color that
is nearly black).`]}),`
`,(0,h.jsxs)(n.p,{children:[`Links follow the secondary color: `,(0,h.jsx)(n.code,{children:`--theme-link-dark`}),` defaults to
`,(0,h.jsx)(n.code,{children:`--theme-secondary-dark`}),`. Set it only if your dark link color is different.`]}),`
`,(0,h.jsx)(n.h2,{id:`color-mode-attributes`,children:`Color mode attributes`}),`
`,(0,h.jsxs)(n.p,{children:[`Color tokens adapt to user preferences through data attributes on the `,(0,h.jsx)(n.code,{children:`<html>`}),`
element. Your application is responsible for setting them, for example from a
stored user setting. With none of them set, the light palette applies and only
contrast follows the OS.`]}),`
`,(0,h.jsxs)(n.p,{children:[`| Attribute                      | Value                                               | Effect                                                   |
| ------------------------------ | --------------------------------------------------- | -------------------------------------------------------- |
| `,(0,h.jsx)(n.code,{children:`data-color-scheme`}),`            | `,(0,h.jsx)(n.em,{children:`not set`}),`                                           | Light palette, even when the OS reports dark             |
|                                | `,(0,h.jsx)(n.code,{children:`system`}),`, or any other value                        | Follow the OS (`,(0,h.jsx)(n.code,{children:`prefers-color-scheme`}),`)                   |
|                                | `,(0,h.jsx)(n.code,{children:`light`}),`                                             | Light palette, even when the OS reports dark             |
|                                | `,(0,h.jsx)(n.code,{children:`dark`}),`                                              | Dark palette                                             |
| `,(0,h.jsx)(n.code,{children:`data-prefers-contrast`}),`        | `,(0,h.jsx)(n.em,{children:`not set`}),`                                           | Follow the OS (`,(0,h.jsx)(n.code,{children:`prefers-contrast`}),`)                       |
|                                | `,(0,h.jsx)(n.code,{children:`more`}),`                                              | High contrast palette                                    |
|                                | `,(0,h.jsx)(n.code,{children:`less`}),`                                              | Standard palette, even when the OS reports more contrast |
| `,(0,h.jsx)(n.code,{children:`data-color-vision-deficiency`}),` | `,(0,h.jsx)(n.em,{children:`not set`}),`                                           | Default status colors                                    |
|                                | `,(0,h.jsx)(n.code,{children:`red-green`}),` (aliases: `,(0,h.jsx)(n.code,{children:`protanopia`}),`, `,(0,h.jsx)(n.code,{children:`deuteranopia`}),`) | Status colors re-based for red–green deficiencies        |
|                                | `,(0,h.jsx)(n.code,{children:`tritanopia`}),`                                        | Status colors re-based for blue–yellow deficiency        |`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-html`,children:`<html data-color-scheme="system" data-prefers-contrast="more"></html>
`})}),`
`,(0,h.jsx)(n.p,{children:`The attributes combine: when dark and high contrast are both active, a dedicated
dark high contrast palette applies. Dark is opt-in and currently covers font,
border and background color tokens only.`}),`
`,(0,h.jsxs)(n.p,{children:[`See `,(0,h.jsx)(n.a,{href:`?path=/docs/examples-color-modes--docs`,children:`Color Modes`}),` and
`,(0,h.jsx)(n.a,{href:`?path=/docs/examples-color-vision--docs`,children:`Color Vision`}),` for live examples.`]}),`
`,(0,h.jsx)(n.h2,{id:`background-colors`,children:`Background Colors`}),`
`,(0,h.jsx)(n.p,{children:`Colors reserved for element backgrounds.`}),`
`,(0,h.jsx)(i,{of:c,style:{height:`auto`}}),`
`,(0,h.jsx)(n.h2,{id:`system-colors`,children:`System Colors`}),`
`,(0,h.jsx)(n.p,{children:`Colors used for system messages and indicators.`}),`
`,(0,h.jsx)(i,{of:l,style:{height:`auto`}}),`
`,(0,h.jsx)(n.h2,{id:`transparency`,children:`Transparency`}),`
`,(0,h.jsxs)(n.p,{children:[`All `,(0,h.jsx)(n.a,{href:`#system-colors`,children:`System Colors`}),`,
`,(0,h.jsx)(n.a,{href:`#theme-colors`,children:`Theme Colors`}),`, and `,(0,h.jsx)(n.a,{href:`#background-colors`,children:`Background Colors`}),` are available as partial RGB values
that can be composed with the following alpha values to lighten or darken a color.`]}),`
`,(0,h.jsxs)(n.p,{children:[`These values are prefixed with `,(0,h.jsx)(n.code,{children:`--rgb`}),` instead of `,(0,h.jsx)(n.code,{children:`--color`}),`.
Theme RGB values are prefixed with `,(0,h.jsx)(n.code,{children:`--theme-rgb`}),`.`]}),`
`,(0,h.jsxs)(n.p,{children:[`The value `,(0,h.jsx)(n.code,{children:`rgb(var(--theme-rgb-primary))`}),` is equivalent to `,(0,h.jsx)(n.code,{children:`var(--theme-primary)`}),`.`]}),`
`,(0,h.jsx)(n.h3,{id:`alpha-values`,children:`Alpha Values`}),`
`,(0,h.jsx)(i,{of:d,style:{height:`auto`}}),`
`,(0,h.jsx)(n.h3,{id:`usage`,children:`Usage`}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{children:`background-color: rgba(var(--theme-rgb-primary), var(--alpha-10));
color: rgba(var(--theme-rgb-secondary), var(--alpha-20));
`})})]})}function m(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,h.jsx)(n,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;e((()=>{h=n(),o(),r(),s(),f()}))();export{m as default};