# Changelog

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.44.1](https://github.com/narmi/design_system/compare/v6.44.0...v6.44.1) (2026-12-28)

### fix

* **Table:** cover header cells that scroll beneath a pinned column [NDS-3606] ([570c301](https://github.com/narmi/design_system/commit/570c3014f683a3060c6300718e5b4a3153f43c5b))
* **Table:** make the pinned-column scroll container keyboard focusable [NDS-3606] ([eeb77b3](https://github.com/narmi/design_system/commit/eeb77b3837cffcd0cda52dec0423c89f91e9b5fd))

## [6.44.0](https://github.com/narmi/design_system/compare/v6.43.0...v6.44.0) (2026-12-17)

### feat

* add Field.Stepper component ([dd43f85](https://github.com/narmi/design_system/commit/dd43f85909bcc27bb459af220be2d01a375f3817))
* **Field.Stepper:** add kind prop ([ffcdac2](https://github.com/narmi/design_system/commit/ffcdac268f6b29905d134dc0b3c9606122ffa54c))

## [6.43.0](https://github.com/narmi/design_system/compare/v6.42.0...v6.43.0) (2026-12-17)

### feat

* **ProgressBar:** add initialPercentComplete so a remounted bar continues from its last position ([8cb5773](https://github.com/narmi/design_system/commit/8cb577388f1c0d0ece472a45a5009b0ec213b10f))

## [6.42.0](https://github.com/narmi/design_system/compare/v6.41.0...v6.42.0) (2026-12-17)

### feat

* **Field:** add kind and size props ([97fee3b](https://github.com/narmi/design_system/commit/97fee3b09121b3d4f1a6926d3c8713ac7beb096b))
* **Field.Upload:** add size prop, and Kinds and Sizes stories for every Field ([6d85c31](https://github.com/narmi/design_system/commit/6d85c31d240ae0145c21c0074532a2a3deedc77c))
* **Field:** style the borderless kind ([c709e79](https://github.com/narmi/design_system/commit/c709e799d5a05192ffc7928d28f75c9bc1e2a6c2))

### refactor

* **Field:** remove the size prop ([022c7d3](https://github.com/narmi/design_system/commit/022c7d34a9ba981b5bced9fe14622503aa800c4c))

## [6.41.0](https://github.com/narmi/design_system/compare/v6.40.0...v6.41.0) (2026-12-16)

### feat

* **Chip:** add hasTooltipWhenTruncated to show truncated labels in full ([d814bfa](https://github.com/narmi/design_system/commit/d814bfa6876ca737a16f6bfda7a30bd27ede7702))

### fix

* **Chip:** truncate long labels to fit their container, with a tooltip ([0b26615](https://github.com/narmi/design_system/commit/0b26615b72dbeebe0b973250ff4b67cffa877457))

### perf

* **Chip:** only track the label element when hasTooltipWhenTruncated is set ([b66a508](https://github.com/narmi/design_system/commit/b66a508fed94fc7e32a1dfd9d92a3df57df08624))

### test

* accept the callback in the ResizeObserver stub ([5b5dfc9](https://github.com/narmi/design_system/commit/5b5dfc9f3cc93d398e4e549e3421607febb75376))

## [6.40.0](https://github.com/narmi/design_system/compare/v6.39.3...v6.40.0) (2026-12-15)

### docs

* **tokens:** document the -dark theme properties [NDS-3603] ([67100d3](https://github.com/narmi/design_system/commit/67100d353607f4868417fec3df8e8de2f59e16ff))
* **storybook:** name the setting in each toolbar item label ([531250d](https://github.com/narmi/design_system/commit/531250d0cc3bf3a97c115e137b81b6c6e972155b))
* **storybook:** respecify default theme colors in dark mode ([95e47a9](https://github.com/narmi/design_system/commit/95e47a91531c03bf5b38c0ad24b2f46b87436978))

### feat

* **tokens:** add dark and dark-contrast-more color modes ([70b93ef](https://github.com/narmi/design_system/commit/70b93ef581d53215bb0439df89dd1b870e9c3b81))
* **tokens:** emit dark versions of the RGB color lists ([fcb46ce](https://github.com/narmi/design_system/commit/fcb46ce42d0c8f9b403e5506a39a1c5caa57034d))
* **tokens:** make following the OS color scheme opt-in ([93dcbe8](https://github.com/narmi/design_system/commit/93dcbe85922d3690140f28261fd85f79555f84d9))
* **Button:** pick the primary label ink with light-dark() and contrast-color() ([e008c23](https://github.com/narmi/design_system/commit/e008c2312b871cbc206513b8b8bf8dd52299f70a))
* **tokens:** switch theme colors to consumer -dark values in dark [NDS-3603] ([ceacabe](https://github.com/narmi/design_system/commit/ceacabe7b19d0235d0103e827c4b0ed624b03401))
* **Button:** use a dark label on the primary button in the dark scheme ([3bf9f50](https://github.com/narmi/design_system/commit/3bf9f50f046ccdea5fe944d74dc788f53abc1d19))

### fix

* **tokens:** match the consumer selector for following the OS scheme ([c224486](https://github.com/narmi/design_system/commit/c2244861e1a56498b4caa821d5012520c82198f2))
* **Button:** set the dark primary label with colorSchemeDark [NDS-3603] ([bd25079](https://github.com/narmi/design_system/commit/bd25079a457968fe7f61699404bb7b02d8277644))
* use the semantic background token for white component surfaces ([c42e8aa](https://github.com/narmi/design_system/commit/c42e8aa94d2077043308421dac1c04dbc34451ef))

### refactor

* **tokens:** fold combined modes into buildModeCSS ([45fbdb9](https://github.com/narmi/design_system/commit/45fbdb9c6e81a63e50d0b063fcbd933ab18b864a))
* **tokens:** rename data-color-mode to data-color-scheme ([57d6f22](https://github.com/narmi/design_system/commit/57d6f22fcb215a438517e8988b65006ecd513f29))
* **tokens:** use colorjs.io for the dark theme lift [NDS-3603] ([8b41e89](https://github.com/narmi/design_system/commit/8b41e89cdaea91cb2cd38fef80e2ddd5a943984e))

### test

* **MultiSelect:** update the Clear all story for the menu closing [NDS-1623] ([a8e159c](https://github.com/narmi/design_system/commit/a8e159cb0e6ed519b672c56044d718729c2d8a72))

## [6.39.3](https://github.com/narmi/design_system/compare/v6.39.2...v6.39.3) (2026-12-11)

### ci

* check bundle size against a budget [NDS-3100] ([eac7171](https://github.com/narmi/design_system/commit/eac71716be7cd329ff1fcc974f9d5253e25c6739))

### fix

* **MultiSelect:** close the menu when a token or Clear all is used [NDS-1623] ([741e34a](https://github.com/narmi/design_system/commit/741e34ae7d9aa3a81fbca1af95b7929b7cb63a3b))
* **MultiSelect:** move tokens and Clear all out of the trigger button [NDS-1623] ([94cdc9a](https://github.com/narmi/design_system/commit/94cdc9a76efcdff7dba92f144a2a3f7ffb9b8310))
* **DropdownTrigger:** render startContent and endContent beside the button [NDS-1623] ([a81ecc3](https://github.com/narmi/design_system/commit/a81ecc30a5d98e23c67f94a60b2c4a803a043de2))

### refactor

* **DropdownTrigger:** check slot content by truthiness [NDS-1623] ([c19d87d](https://github.com/narmi/design_system/commit/c19d87ddbe459e0d3a4971dcdc4406111f44cb23))
* **DropdownTrigger:** give the chevron its own column beside slots [NDS-1623] ([1e33347](https://github.com/narmi/design_system/commit/1e33347bff0f6062241a477bc19b116139d07822))

## [6.39.2](https://github.com/narmi/design_system/compare/v6.39.1...v6.39.2) (2026-12-09)

### fix

* **Table:** only show pinned column shadows while content scrolls beneath them [NDS-3602] ([26d9f29](https://github.com/narmi/design_system/commit/26d9f294555762428961b305f2af250302f523e2))

## [6.39.1](https://github.com/narmi/design_system/compare/v6.39.0...v6.39.1) (2026-12-09)

### fix

* **useNestedControl:** follow content that re-renders on its own ([ea8966d](https://github.com/narmi/design_system/commit/ea8966d886265bfcb5b26dbcd59e5c6eba190c17))
* **Popover:** stop the trigger wrapper from double-toggling on Enter ([abb90b5](https://github.com/narmi/design_system/commit/abb90b5170f23cc1f9f879209f34853bd6fe1ed7))

### refactor

* **Popover:** move control detection into a useNestedControl hook ([4af59ca](https://github.com/narmi/design_system/commit/4af59caecb07c81c301508b8ceefe4f0c05d9552))

## [6.39.0](https://github.com/narmi/design_system/compare/v6.38.9...v6.39.0) (2026-12-09)

### docs

* **Field.Combobox:** add Field.Combobox.Action stories and example ([62fb292](https://github.com/narmi/design_system/commit/62fb292a5a367154178a1244e1175e139ba574f2))

### feat

* **Field.Combobox:** add Field.Combobox.Action ([1dbf05f](https://github.com/narmi/design_system/commit/1dbf05ffe4a7587e09bec2d04f8114510b0672ad))

### fix

* **Field.Combobox:** run a highlighted action on Tab, like Combobox.Action ([adcd189](https://github.com/narmi/design_system/commit/adcd1890be0170da548cccc95094bf685061add3))

### refactor

* **Field.Combobox:** render the action's plus icon as an <i> like other Field icons ([7159bdc](https://github.com/narmi/design_system/commit/7159bdc3ead8885c85edb1bfbd1acd8cab822c75))

### test

* **Field.Combobox:** cover Field.Combobox.Action ([88c1915](https://github.com/narmi/design_system/commit/88c19157213dba991b66d82514a9bad77d32148b))
* **Field.Combobox:** reuse ControlledField for the action tests ([24c13cf](https://github.com/narmi/design_system/commit/24c13cf64c850c3fb58b1c593859c7f1dfc8c09c))

## [6.38.9](https://github.com/narmi/design_system/compare/v6.38.8...v6.38.9) (2026-11-23)

### fix

* **Select,Combobox,MultiSelect:** invoke action callbacks once in StrictMode ([0726b09](https://github.com/narmi/design_system/commit/0726b09a28feeb95688352f83188fc4ba6c9142d))
* **TableSelect:** keep the chevron from covering the selected value ([1409fef](https://github.com/narmi/design_system/commit/1409fef52099c4c9b321f2179f682aba52cf4629))
* **TableSelect:** let the option list grow past a narrow trigger ([280e380](https://github.com/narmi/design_system/commit/280e38078e4ba4883eba4828d747f82db4468a66))
* **TableSelect:** reserve the chevron column instead of toggling visibility ([477f0fa](https://github.com/narmi/design_system/commit/477f0fab9f2932eca8c0f222d21d7c71926f2d9d))

### refactor

* **TableSelect:** move menu width constraints to Sass ([45cd527](https://github.com/narmi/design_system/commit/45cd527606bb1a84ce3fdae8b9ade5c25b45a63d))

## [6.38.8](https://github.com/narmi/design_system/compare/v6.38.7...v6.38.8) (2026-11-16)

### ci

- **chromatic:** map component Sass by folder, shared Sass by externals ([7211b42](https://github.com/narmi/design_system/commit/7211b4286525ed8613ae4286056d86d2e70de292))
- **chromatic:** run full snapshots when Sass sources change ([ea19f29](https://github.com/narmi/design_system/commit/ea19f29a0387316138646cf08726adced7a22348)), closes [#2369](https://github.com/narmi/design_system/issues/2369)
- **chromatic:** trace Sass changes to the stories they style ([9c05a09](https://github.com/narmi/design_system/commit/9c05a098b6f1321e2a75a0aff28b1055dc7d00b9))

### fix

- **DateInput:** restore flatpickr's input type after each render ([8b45e9b](https://github.com/narmi/design_system/commit/8b45e9bfd3a6561f098b448b6650f6bb4765bdca))

### refactor

- **Input:** drop a line-height that was always overridden ([60af9b9](https://github.com/narmi/design_system/commit/60af9b90a8adfb4d1a2cc21b248ac65facbccc45))

### test

- **DateInput:** cover the input type surviving a rerender ([7b09793](https://github.com/narmi/design_system/commit/7b097934e18f9f66ab7a2b03d209329419dcea6b))

## [6.38.7](https://github.com/narmi/design_system/compare/v6.38.6...v6.38.7) (2026-11-10)

### fix

- **DateInput:** listen for complete valid date in input ([31465a3](https://github.com/narmi/design_system/commit/31465a353737daa3923e5ce70cb0aa0476d802bc))

## [6.38.6](https://github.com/narmi/design_system/compare/v6.38.5...v6.38.6) (2026-11-10)

### fix

- **TextInput:** link error message to the input for assistive tech ([da31fe2](https://github.com/narmi/design_system/commit/da31fe22ab81e08cb0cf2d964f47e067bbb43846))

## [6.38.5](https://github.com/narmi/design_system/compare/v6.38.4...v6.38.5) (2026-11-06)

### fix

- **Combobox:** keep a prefilled input on blur when it names an item ([ae36f7d](https://github.com/narmi/design_system/commit/ae36f7d2eb9b4d68babf4b06ea53fbf126971c52))

## [6.38.4](https://github.com/narmi/design_system/compare/v6.38.3...v6.38.4) (2026-11-05)

### fix

- **deps:** pin @napi-rs/wasm-runtime to 1.2.6 to satisfy minimumReleaseAge ([f2cc46c](https://github.com/narmi/design_system/commit/f2cc46ce90b6476d68862845eb0f414b0034a38e))

## [6.38.3](https://github.com/narmi/design_system/compare/v6.38.2...v6.38.3) (2026-11-04)

### ci

- run Storybook a11y only on PRs targeting main ([3510e9b](https://github.com/narmi/design_system/commit/3510e9be9cfc3f4bd515d52990ad1211ccaf8832))

### fix

- **Field.Date:** render today's date in the heading color ([7c91031](https://github.com/narmi/design_system/commit/7c91031e89ca134e96b331e86396f69bf49496f3))
- **Field:** set label and value color from the shared placeholders ([aa1cd86](https://github.com/narmi/design_system/commit/aa1cd865dabc6f3d58d8d726e473e1b2357b8981))
- **Field:** standardize label and value font sizes ([a16247a](https://github.com/narmi/design_system/commit/a16247a6967021f14d9b9c7f4121f7265430571a))

## [6.38.2](https://github.com/narmi/design_system/compare/v6.38.1...v6.38.2) (2026-11-03)

### fix

- **Radio:** center dot with layout instead of percentage transform ([456220c](https://github.com/narmi/design_system/commit/456220c2017d7b644db33dbdaa95869f91bed360))
- **Radio:** use inset for centering dot ([d67e803](https://github.com/narmi/design_system/commit/d67e80357ea4034fe3631002f5172c5d48ec2622))

## [6.38.1](https://github.com/narmi/design_system/compare/v6.38.0...v6.38.1) (2026-11-03)

### fix

- **Slider:** isolate stacking context ([13588bc](https://github.com/narmi/design_system/commit/13588bcdb0d6bc020c9b0fccb3a9422ff7292ba2))

## [6.38.0](https://github.com/narmi/design_system/compare/v6.37.3...v6.38.0) (2026-10-30)

### feat

- **useDialog:** add useDialog hook; use it in Dialog ([62165fc](https://github.com/narmi/design_system/commit/62165fcbd4f2c02513aeef750dc756fe3671682f))

## [6.37.3](https://github.com/narmi/design_system/compare/v6.37.2...v6.37.3) (2026-10-28)

### fix

- **useDismiss:** let only the top open layer handle Escape ([5c5fe8e](https://github.com/narmi/design_system/commit/5c5fe8e786d453203fe43d960b1370457ab5cebc))
- **useDismiss:** stack Escape layers by render stamp instead of microtask batches ([4ecd68b](https://github.com/narmi/design_system/commit/4ecd68bb2134095f1559b7e4b4eb38e0230eec90))

## [6.37.2](https://github.com/narmi/design_system/compare/v6.37.1...v6.37.2) (2026-10-27)

### fix

- **Combobox:** key rows by item so translated pages don't crash ([c55e174](https://github.com/narmi/design_system/commit/c55e1746bf395779801f36eea8f66fb5929abf58))

### refactor

- **Combobox:** drop the index fallback on row keys ([59ca7ba](https://github.com/narmi/design_system/commit/59ca7bacb4f3779bc7cbf5742e87414f47803759))

## [6.37.1](https://github.com/narmi/design_system/compare/v6.37.0...v6.37.1) (2026-10-22)

### fix

- **DateInput:** redefine dropped styles on native ([b454820](https://github.com/narmi/design_system/commit/b45482086ef535917d612170a8e7f883b19a661e))

## [6.37.0](https://github.com/narmi/design_system/compare/v6.36.0...v6.37.0) (2026-10-22)

### ci

- include tokens/\*\* in shared build cache key ([ccffdf9](https://github.com/narmi/design_system/commit/ccffdf9df38cf6a79a691313b414ff0c73e93c8e))

### feat

- **Field:** add Field.Date ([8db0db3](https://github.com/narmi/design_system/commit/8db0db3aa6e8520e7d1a3efaff00576fc34ab7ab))

### fix

- **Field.Date:** preserve dropdown viewport constraints ([8f8a8e0](https://github.com/narmi/design_system/commit/8f8a8e005c477b406ac69e84bce64103db184ef4))
- rm className pass through ([fe380fd](https://github.com/narmi/design_system/commit/fe380fd7da78c3d1514086266bf8a0e5a634f186))
- **Field.Date:** update hook imports after reorg, use theme alpha hover ([22354fd](https://github.com/narmi/design_system/commit/22354fd36030b490ec09badf8d7be205d8997fd7))

### test

- **vitest:** add vitest playwright plugin for storybook a11y coverage ([02cb473](https://github.com/narmi/design_system/commit/02cb47398ebfd83899440aada740befeee3af2d6))

## [6.36.0](https://github.com/narmi/design_system/compare/v6.35.5...v6.36.0) (2026-10-22)

### feat

- **hooks:** add useDismiss and useFocusTrap interaction hooks ([6cf79fd](https://github.com/narmi/design_system/commit/6cf79fd440eb467f147c35e345d4417ff68f0aab))

### fix

- **useDismiss:** observe Escape on document instead of the layer ([38b2c3b](https://github.com/narmi/design_system/commit/38b2c3b5b5af63da4fbc0d24b47648ca1f730ead))

### refactor

- **hooks:** build useFocusTrap on focus-lock and drop react-focus-lock ([d868472](https://github.com/narmi/design_system/commit/d868472e384e5c326455844d5ac190c4fbefe4c5))

### test

- **Dialog:** assert the dialog element receives focus on open ([09db438](https://github.com/narmi/design_system/commit/09db4384b804c6fc54604dcce3e202afa854b019))

## [6.35.5](https://github.com/narmi/design_system/compare/v6.35.4...v6.35.5) (2026-10-21)

### ci

- cancel superseded Chromatic PR runs (#2341) ([07bfffb](https://github.com/narmi/design_system/commit/07bfffb819cf70916672f1766f9186311ccc3776)), closes [#2341](https://github.com/narmi/design_system/issues/2341)
- **backport:** drop workflows permission from backport app token ([1f93cf3](https://github.com/narmi/design_system/commit/1f93cf358583c92641b65748153aec62fd88ff33))
- enable Chromatic TurboSnap in main and PR workflows (#2339) ([2517a5f](https://github.com/narmi/design_system/commit/2517a5f6f99c95298d4dc880810405e85c16a153)), closes [#2339](https://github.com/narmi/design_system/issues/2339)
- limit main Chromatic builds to source and token changes (#2340) ([8a2cf32](https://github.com/narmi/design_system/commit/8a2cf32c45d1f86399fd91efb04444e61de97668)), closes [#2340](https://github.com/narmi/design_system/issues/2340)

### fix

- **hooks:** correct Button import depth in relocated layout stories ([70b511b](https://github.com/narmi/design_system/commit/70b511b6bdbd5fb3297c80415a2b367a200a87fd))

## [6.35.4](https://github.com/narmi/design_system/compare/v6.35.3...v6.35.4) (2026-10-16)

### fix

- **TextInput:** match error font size to other inputs ([a08d956](https://github.com/narmi/design_system/commit/a08d956f533573fb0a57aab72498e2bf2e88bc38))

## [6.35.3](https://github.com/narmi/design_system/compare/v6.35.2...v6.35.3) (2026-10-16)

### docs

- **Field:** start the errors control as an empty array ([f73a398](https://github.com/narmi/design_system/commit/f73a398bf61967e063c9b46abb794b3363f53a7f))

### fix

- **Dialog,Select,DropdownTrigger:** prevent rendered values from extending beyond visible bounds ([4d46eee](https://github.com/narmi/design_system/commit/4d46eeee860daaf3fd529a57f5b721afed3657ec))

## [6.35.2](https://github.com/narmi/design_system/compare/v6.35.1...v6.35.2) (2026-10-15)

### ci

- **dependabot:** add dependabot PR analysis (#2286) ([9c01d57](https://github.com/narmi/design_system/commit/9c01d57f7e8a385993c9f9c5314cb06e6e2288e1)), closes [#2286](https://github.com/narmi/design_system/issues/2286)

### fix

- **whiteSpace--truncate:** prevent clipping text descenders ([397fa1b](https://github.com/narmi/design_system/commit/397fa1b8e94474fcf65a440a439d12dfd8455665))
- **CollapsibleCard,ContentCard:** remove user-select disabling ([3924c18](https://github.com/narmi/design_system/commit/3924c180a8c25735071f71c985781c7d98a2a354))

## [6.35.1](https://github.com/narmi/design_system/compare/v6.35.0...v6.35.1) (2026-10-06)

### ci

- avoid persisting backport checkout credentials ([cc5b17a](https://github.com/narmi/design_system/commit/cc5b17a1c7537f7c2bfc2c1989cddada6390a826))

### fix

- remove zizmor obfuscation ignores ([549c676](https://github.com/narmi/design_system/commit/549c676c8d6d21c09eafd7e57ba73bcd358aee23))

## [6.35.0](https://github.com/narmi/design_system/compare/v6.34.1...v6.35.0) (2026-10-06)

### ci

- grant workflows write and narrow other scopes for backport app token ([9c33d09](https://github.com/narmi/design_system/commit/9c33d09209ee15eea02bf37fe825277724269e97))
- mint release token from a GitHub App instead of SEMANTIC_RELEASE_TOKEN ([d7aad8a](https://github.com/narmi/design_system/commit/d7aad8a8abfbdf2f229070aaa4b3137218fb70d4))
- update zizmor artipacked ignore for shifted checkout line ([805f7f9](https://github.com/narmi/design_system/commit/805f7f98fe3cf1cbd366cdfd8ea9232eefb92cd6))

### feat

- **Field.Combobox:** add Combobox field ([a346588](https://github.com/narmi/design_system/commit/a346588fee6645b842b18820ad3c88834a42d87b))

### fix

- **Field:** export Field.Select and Field.Combobox prop types ([60e55bf](https://github.com/narmi/design_system/commit/60e55bfb89ef25f1cd2ca8219946cab5338424f0))
- **Field.Combobox:** go back to the first match when the mouse leaves the list ([2d64849](https://github.com/narmi/design_system/commit/2d648492d3722f8a3c5093a86f83bc2b5201af23))
- **Field.Combobox:** keep the hovered option when the mouse leaves the list ([4f6e404](https://github.com/narmi/design_system/commit/4f6e404049f8696b5ca3984ad0013b37abe6e6e8))
- **Field.Combobox:** keep the input in sync with value and options ([8bd3f8a](https://github.com/narmi/design_system/commit/8bd3f8a3b9d8cf052bfaaeac65381b723077f140))
- **Field.Select:** preserve item padding ([a46bbc7](https://github.com/narmi/design_system/commit/a46bbc77fb3aa455424252e08d1234594897db4b))
- **Field.Select:** restore item padding and match trigger font size ([095d5e9](https://github.com/narmi/design_system/commit/095d5e9f312ffa3868a7d13026e9f80f47b74a5d))
- **Field.Select:** scroll to the highlighted option and close when disabled ([407185e](https://github.com/narmi/design_system/commit/407185e15ae9ab460cd5463cd8ebe70a3a9a4be4))
- **Field.Combobox:** scroll to the highlighted option ([6b8cbde](https://github.com/narmi/design_system/commit/6b8cbde131f349fb8b4b7bc95b007cf076a5f419))
- **Field:** use small font size for field labels ([a69dc94](https://github.com/narmi/design_system/commit/a69dc941851a13b121638c279a732b1feb415f80))

## [6.34.1](https://github.com/narmi/design_system/compare/v6.34.0...v6.34.1) (2026-10-05)

### fix

- patch dependency vulnerabilities with aged releases ([31535e4](https://github.com/narmi/design_system/commit/31535e4053bff8e24ec5e37c718f0526463461e5))

## [6.34.0](https://github.com/narmi/design_system/compare/v6.33.6...v6.34.0) (2026-10-02)

### feat

- **FieldUpload:** add Upload field component ([f516a8b](https://github.com/narmi/design_system/commit/f516a8b76b890fc818c350d174c33f160f829531))

### fix

- keep file sizes in GB ([0f97d20](https://github.com/narmi/design_system/commit/0f97d201494afefeb0ccc83c11fd7ef5fef7a0d9))
- **Field.Upload:** preserve selection on upload error ([047c820](https://github.com/narmi/design_system/commit/047c82070afe878a267162ea40f5d188c1294adf))

## [6.33.6](https://github.com/narmi/design_system/compare/v6.33.5...v6.33.6) (2026-10-01)

### fix

- **Button:** remove gap on icon-only buttons ([7d34e12](https://github.com/narmi/design_system/commit/7d34e123adb4c54de4332304d06a8bd496f3be10))

## [6.33.5](https://github.com/narmi/design_system/compare/v6.33.4...v6.33.5) (2026-09-30)

### fix

- **Drawer:** label the mobile close button ([e30d2a9](https://github.com/narmi/design_system/commit/e30d2a92c2489d819a6fc53868478b2a47fc5287))

## [6.33.4](https://github.com/narmi/design_system/compare/v6.33.3...v6.33.4) (2026-09-30)

### fix

- **Avatar:** expose accessible image semantics ([ef68de3](https://github.com/narmi/design_system/commit/ef68de3e31b8155ca4c0b5608dee4c76101983de))

## [6.33.3](https://github.com/narmi/design_system/compare/v6.33.2...v6.33.3) (2026-09-30)

### fix

- **TruncatedAccount:** hide the decorative separator ([deda9ea](https://github.com/narmi/design_system/commit/deda9ea6f5bb45471983b43192027cd1f3725b67))

## [6.33.2](https://github.com/narmi/design_system/compare/v6.33.1...v6.33.2) (2026-09-29)

### fix

- **Tag:** name the dismiss control ([f258479](https://github.com/narmi/design_system/commit/f2584797d7ec69307213b5b08b76d78629bd716b))

## [6.33.1](https://github.com/narmi/design_system/compare/v6.33.0...v6.33.1) (2026-09-29)

### fix

- **AnchoredDialog:** expose the trigger expanded state ([c8f9a6c](https://github.com/narmi/design_system/commit/c8f9a6c81200078729bf7d487cfef64aa076b785))

## [6.33.0](https://github.com/narmi/design_system/compare/v6.32.1...v6.33.0) (2026-09-29)

### ci

- replace license check script with allowlist file ([f88207e](https://github.com/narmi/design_system/commit/f88207e27d21d025703df1406503f05944a6b8db))

### feat

- **TextInput:** add maxLines cap for multiline input ([c324ec5](https://github.com/narmi/design_system/commit/c324ec550220fc54dd8d9795275062bbece77375))

## [6.32.1](https://github.com/narmi/design_system/compare/v6.32.0...v6.32.1) (2026-09-24)

### fix

- **MenuButton:** prevent event bubbling to popover; add cov ([668b4c6](https://github.com/narmi/design_system/commit/668b4c658834414b5775043fa5fec89097e802f1))

## [6.32.0](https://github.com/narmi/design_system/compare/v6.31.2...v6.32.0) (2026-09-23)

### feat

- **ShimmerText:** add component ([00ff6a0](https://github.com/narmi/design_system/commit/00ff6a0e85016c46662c9d4b18e7220435761ccc))

## [6.31.2](https://github.com/narmi/design_system/compare/v6.31.1...v6.31.2) (2026-09-21)

### docs

- **Button:** describe kinds visually rather than prescriptively ([9fc2b46](https://github.com/narmi/design_system/commit/9fc2b467baa2f1edd62ea677afb629071bf6ea56))
- **Button:** drop explanatory comments ([8e6bbca](https://github.com/narmi/design_system/commit/8e6bbca4b557a339c2310967b717c3f1b7ab7528))
- **Button:** restore kind control and document every kind ([599e901](https://github.com/narmi/design_system/commit/599e901b828a10098d7a7b8172b5d345d4810318))

### fix

- **MultiSelect,TableSelect:** ensure layer style is on layer el ([2e1e20d](https://github.com/narmi/design_system/commit/2e1e20d702368cde1ff04ff8ee1bd7a736c9ef24))

## [6.31.1](https://github.com/narmi/design_system/compare/v6.31.0...v6.31.1) (2026-09-17)

### fix

- **TableSelect, TableAutocomplete:** set high zindex for pinned cols ([19e6a10](https://github.com/narmi/design_system/commit/19e6a1034738eb4c488e487a830ee6115d6b7e90))

## [6.31.0](https://github.com/narmi/design_system/compare/v6.30.0...v6.31.0) (2026-09-16)

### feat

- **Tooltip:** add focusable prop ([023af0a](https://github.com/narmi/design_system/commit/023af0ada6fb436e3f9b44d45fcd2fb3caa5add7))

## [6.30.0](https://github.com/narmi/design_system/compare/v6.29.8...v6.30.0) (2026-09-16)

### feat

- **Chip:** add radiusSize prop ([562ba5a](https://github.com/narmi/design_system/commit/562ba5a4d9b42b808f365d447e99d89515777209))

### refactor

- **Drawer:** dedupe desktop navigation buttons ([3ee6e2b](https://github.com/narmi/design_system/commit/3ee6e2bee380fce8a3f1f584e3f2c51cb1de96eb))
- **Drawer:** extract DrawerNavigation ([516a988](https://github.com/narmi/design_system/commit/516a988bab58f0233cc6ef9a5c9cc82a9de37787))
- **Drawer:** extract MobileNavigation ([e6c19ac](https://github.com/narmi/design_system/commit/e6c19aca73377f51933e40518d4c0bdbe69dddd6))
- **Drawer:** hoist repeated isOpen && isTransitioning check ([238f2d6](https://github.com/narmi/design_system/commit/238f2d6385a71c8eb93ec9d5a56c4ef61ee960f4))

### test

- **Drawer:** add tests ([69a6331](https://github.com/narmi/design_system/commit/69a633164131da58592e8c52720e03dd31380998))

## [6.29.8](https://github.com/narmi/design_system/compare/v6.29.7...v6.29.8) (2026-09-15)

### fix

- forward label in table date input ([b71e45e](https://github.com/narmi/design_system/commit/b71e45e322496e702db0cad01e5e9aa08365ce3c))
- **Tabs:** use CSS snap scrolling to prevent overflow ([eecdb4e](https://github.com/narmi/design_system/commit/eecdb4ea214f706ae26b4e31a2e1525a96b60e3e))

### test

- add interaction tests for chromatic ([b13978b](https://github.com/narmi/design_system/commit/b13978bfecf91f64bf1bd3913259cc22353d614e))
- update dateinput interaction assertion ([737787f](https://github.com/narmi/design_system/commit/737787fd28af778df96336527e149cc79b23d7ee))
- update incorrect assertion ([018bbd7](https://github.com/narmi/design_system/commit/018bbd7cbccf9475f1f166b661d885cdc4f987cf))
- update interaction assertion ([0116b47](https://github.com/narmi/design_system/commit/0116b4772cd7dfccf572763db570e0dad7ad6a12))

## [6.29.7](https://github.com/narmi/design_system/compare/v6.29.6...v6.29.7) (2026-09-14)

### docs

- fix checkbox controls ([9d2ef52](https://github.com/narmi/design_system/commit/9d2ef52f74d2d38018df974b40e88467a5a55873))

### fix

- forward label in table date input ([d847b7a](https://github.com/narmi/design_system/commit/d847b7ad2d731390867547204e04d048de78371f))

### test

- add interaction tests for chromatic ([d8db6ee](https://github.com/narmi/design_system/commit/d8db6eeeb5aa9e4e4c60dea085cf2f0fa3665876))
- update dateinput interaction assertion ([41539d4](https://github.com/narmi/design_system/commit/41539d4d7f279c4cf5b6d8dc20be1035aaf0078f))
- update incorrect assertion ([cae6fd1](https://github.com/narmi/design_system/commit/cae6fd1bc988c392aaddaff87ec73087bb6a062f))

## [6.29.6](https://github.com/narmi/design_system/compare/v6.29.5...v6.29.6) (2026-09-08)

### fix

- **Combobox:** apply layerProps to styled dropdown el ([d9ff9b5](https://github.com/narmi/design_system/commit/d9ff9b529f5c506e8cf24ae38c9bfe7de9cb6570))
- **Combobox,Select:** fix error borders in dropdowns ([e53b0db](https://github.com/narmi/design_system/commit/e53b0db7d67ac21a2e55940b4548f47f38b122a6))

### test

- **NDS-3176:** repro story for pinned table column painting over dropdown layer (#2267) ([3fa0087](https://github.com/narmi/design_system/commit/3fa008723f08b414595db3b3ee550f74ee5fadce)), closes [#2267](https://github.com/narmi/design_system/issues/2267)

## [6.29.5](https://github.com/narmi/design_system/compare/v6.29.4...v6.29.5) (2026-09-04)

### fix

- **Select:** ensure layer el receives select list class ([681bc83](https://github.com/narmi/design_system/commit/681bc834b81f8f111a304de9b0cc3c32b2af6a5c))

## [6.29.4](https://github.com/narmi/design_system/compare/v6.29.3...v6.29.4) (2026-09-04)

### fix

- add default zindex for JS path of dropdown layer ([626c3a8](https://github.com/narmi/design_system/commit/626c3a8168f8a39d68610631b62dbe9a4e9a8a34))
- **useDropdownLayer:** remove stale safari sniffing ([01215ae](https://github.com/narmi/design_system/commit/01215aebb1265134400b8dfac7d1f39d93350146))

### test

- restore hook SSR/client snapshot coverage ([809b27a](https://github.com/narmi/design_system/commit/809b27a80eb2af58aa5ae99d26d6f0526374b95b))

## [6.29.3](https://github.com/narmi/design_system/compare/v6.29.2...v6.29.3) (2026-09-03)

### fix

- **useDropdownLayer:** guard for SSR in CSS support checks ([c68ac79](https://github.com/narmi/design_system/commit/c68ac794dd5ff1c4e84543583ab313929973e3cd))

## [6.29.2](https://github.com/narmi/design_system/compare/v6.29.1...v6.29.2) (2026-09-03)

### fix

- **useDropdownLayer:** add default zindex to be more defensive ([f34bd89](https://github.com/narmi/design_system/commit/f34bd89736a054ee2faa47e089c4c308a1772c63))

## [6.29.1](https://github.com/narmi/design_system/compare/v6.29.0...v6.29.1) (2026-09-02)

### fix

- **useDropdownLayer,Combobox:** cap height via css ([f93b2eb](https://github.com/narmi/design_system/commit/f93b2eb22a851fba68bb9cde78a6378771a25992))
- fallback to vh for older mobile devices ([6ece19f](https://github.com/narmi/design_system/commit/6ece19ffd5a6f6fceb36a29117b6178468c62b6f))
- preserve consumer viewport width ([f2b296b](https://github.com/narmi/design_system/commit/f2b296bdb290fbd10bf6c4b39310acaff8f60ec3))

## [6.29.0](https://github.com/narmi/design_system/compare/v6.28.1...v6.29.0) (2026-09-02)

### feat

- **Table:** add programmatic col removal ([b1f6fbe](https://github.com/narmi/design_system/commit/b1f6fbe800f2ba999cb92b1673ffb87131546004))

### test

- **Table:** query collapsed aria-hidden header by role ([9b5ec65](https://github.com/narmi/design_system/commit/9b5ec6521bbc60223f8ff87f33f68c9a0a9bae72))

## [6.28.1](https://github.com/narmi/design_system/compare/v6.28.0...v6.28.1) (2026-09-02)

### fix

- **Tooltip:** remove zindex responsibility from hook ([1adc387](https://github.com/narmi/design_system/commit/1adc3873103cca6ece30630a8fda39a908748a37))

### test

- add sb interaction tests for dd hook ([3d91716](https://github.com/narmi/design_system/commit/3d917161efa3379f1b5b570cdab3b4c5f8f4e73c))

## [6.28.0](https://github.com/narmi/design_system/compare/v6.27.1...v6.28.0) (2026-09-02)

### feat

- **Callout,TimelineEvent:** add divided event; introduce callout ([d2d48e1](https://github.com/narmi/design_system/commit/d2d48e12a999876236a76962833b33f957c73f5a))

## [6.27.1](https://github.com/narmi/design_system/compare/v6.27.0...v6.27.1) (2026-09-02)

### fix

- **Chip:** add isLabelSelectable prop to allow selecting label text ([2b2682c](https://github.com/narmi/design_system/commit/2b2682c75983f083d0f84f0f0aaceaf1441e7b27))

## [6.27.0](https://github.com/narmi/design_system/compare/v6.26.0...v6.27.0) (2026-08-31)

### feat

- **Tabs:** allow start and end inline tab content ([8ec0f16](https://github.com/narmi/design_system/commit/8ec0f1641dc480c75819bd7b0645185c5362cdcb))

### fix

- **Tabs:** adjust custom content placement ([baf18b7](https://github.com/narmi/design_system/commit/baf18b757e9096fab7fea4bacdf564c59355e380))
- extra space at startContent ([46d7574](https://github.com/narmi/design_system/commit/46d7574327b0e0d41898ba6ad20d83716a7fdfbc))

## [6.26.0](https://github.com/narmi/design_system/compare/v6.25.0...v6.26.0) (2026-08-31)

### ci

- adjust zizmor rules and fixes ([1436428](https://github.com/narmi/design_system/commit/1436428f3710e05fcfd8e49efda20102f1433cc7))

### feat

- **ci:** add zizmor workflow security audit ([9796d7d](https://github.com/narmi/design_system/commit/9796d7d68363b1e6c1901ba761056e1857e3c93d))

## [6.25.0](https://github.com/narmi/design_system/compare/v6.24.0...v6.25.0) (2026-08-27)

### feat

- **tokens:** add colorblind forced color modes ([bbaca1c](https://github.com/narmi/design_system/commit/bbaca1cb1b5cd4abbb3b215b38a2c8677739a3e1))

## [6.24.0](https://github.com/narmi/design_system/compare/v6.23.0...v6.24.0) (2026-08-21)

### feat

- **Navigation:** add Navigation and NavigationItem ([ccc6d2a](https://github.com/narmi/design_system/commit/ccc6d2a83609cd4902e604520b58b4f4066a51f6))
- **Navigation:** add Navigation and NavigationItem ([aa39f25](https://github.com/narmi/design_system/commit/aa39f25272bf19336c734d005167e81afcdc684f))

### test

- add NavigationItem unit coverage ([02d046a](https://github.com/narmi/design_system/commit/02d046a649bbc9a08fa126f868ce97007cb24758))
- assert Navigation aria-label on nav landmark ([1b19a28](https://github.com/narmi/design_system/commit/1b19a28bfc7c12996ef9f0a67c5f3af3b835bbcd))

## [6.23.0](https://github.com/narmi/design_system/compare/v6.22.6...v6.23.0) (2026-08-20)

### docs

- **Button:** clarify full-width label alignment ([811bd85](https://github.com/narmi/design_system/commit/811bd85e366456056a326673978a063fdd92c50d))
- move brand-color deprecation notes to next-major migration guide ([68cc9e0](https://github.com/narmi/design_system/commit/68cc9e05f4273e7e0d32916c8557d6d1e436f15e))

### feat

- **Button:** add labelAlign prop ([96c9eee](https://github.com/narmi/design_system/commit/96c9eee4e9b2d89a035064a379a172a6da1c54ec))

### refactor

- **tokens:** deprecate brand colors ([9585bce](https://github.com/narmi/design_system/commit/9585bcee48c5606256f8e370b30f25f3c9a4bc87))

### test

- **Button:** cover labelAlign full-width behavior ([306efb6](https://github.com/narmi/design_system/commit/306efb63904fbb494c231f895b14debb849c49ee))

## [6.22.6](https://github.com/narmi/design_system/compare/v6.22.5...v6.22.6) (2026-08-13)

### fix

- **dropdowns:** use dvh to account for soft keyboards ([1db7031](https://github.com/narmi/design_system/commit/1db70310e2a299d5b65b1b048b6b5a3ea484d520))

### refactor

- **useDropdownLayer:** rely on dvh values for dd max height ([b159d22](https://github.com/narmi/design_system/commit/b159d222e224ca1a5048430d28be245c3d785612))

### test

- update unit for dropdown ([2322e23](https://github.com/narmi/design_system/commit/2322e23348172565f6d61a83108c93f4c5a8d184))

## [6.22.5](https://github.com/narmi/design_system/compare/v6.22.4...v6.22.5) (2026-08-12)

### ci

- **release:** split build and release jobs; scope id-token to release; use --ignore-scripts ([e188c42](https://github.com/narmi/design_system/commit/e188c42e4e17b0da246316eb45cc96ddcbfa51d1))

### fix

- Set consistent node pin ([507afc4](https://github.com/narmi/design_system/commit/507afc43435ece38b21405b86950dc5df5b2c3f3))

**Versions cut from backports are omitted and are [documented in Tags/Releases](https://github.com/narmi/design_system/releases)**

## [6.22.4](https://github.com/narmi/design_system/compare/v6.22.3...v6.22.4) (2026-08-12)

### ci

- drop obsolete npm auth fallback; automate note-backfill on new maint branches ([3e4e66a](https://github.com/narmi/design_system/commit/3e4e66a677332ba29164ad987aa75da7a8915380)), closes [#2234](https://github.com/narmi/design_system/issues/2234) [#2235](https://github.com/narmi/design_system/issues/2235)
- publish maintenance releases under 'patch' dist-tag with NPM_TOKEN fallback ([46f1636](https://github.com/narmi/design_system/commit/46f16362013326670203263bc7584b837903d0e3))
- write npm auth fallback to project-level .npmrc ([c008e23](https://github.com/narmi/design_system/commit/c008e231dbba2fd1ccd040615e9255790935c76c))

### fix

- **test:** trigger release backport workflow ([f3c9314](https://github.com/narmi/design_system/commit/f3c9314b6e2f43d42013da589efb28bd5db1a659))

## [6.22.3](https://github.com/narmi/design_system/compare/v6.22.2...v6.22.3) (2026-08-11)

### fix

- **Input:** remove misleading multiline class ([69bf156](https://github.com/narmi/design_system/commit/69bf156970b0da28a6c65e5bdd7f92cd960a1223))

## [6.22.2](https://github.com/narmi/design_system/compare/v6.22.1...v6.22.2) (2026-08-11)

### fix

- **build:** remove inherited secrets ([ae56b63](https://github.com/narmi/design_system/commit/ae56b6328f3e161d5b8e41dba1d97755ed90723e))

## [6.22.1](https://github.com/narmi/design_system/compare/v6.22.0...v6.22.1) (2026-08-11)

### fix

- test commit for backport labelling ([f7216d6](https://github.com/narmi/design_system/commit/f7216d666f507ab7e4a43d1bea7bc7278ec738fb))

## [6.22.0](https://github.com/narmi/design_system/compare/v6.21.0...v6.22.0) (2026-08-11)

### feat

- **Fields:** add helper text ([feb9eba](https://github.com/narmi/design_system/commit/feb9eba2c9efb3cc2db823fbe8d8a39413d34ead))
- **Field.Select:** add Select component to Fields ([2d36c4c](https://github.com/narmi/design_system/commit/2d36c4ceefbe5d259cbb5f6a70f3dd34e009ddf5))

### fix

- **checkbox:** copilot feedback on test file ([216e177](https://github.com/narmi/design_system/commit/216e177e649a7f7a65431690c6609b20cbba0705))
- **checkbox:** create renderLabel prop ([5cd5621](https://github.com/narmi/design_system/commit/5cd56211b8192bd401ae09835f31ff49a9cc4328))
- **FauxInput:** remove any typing ([71272ff](https://github.com/narmi/design_system/commit/71272ffbabeba6a2f05265fc37a3696b6fa4bd91))
- **color-modes:** set component-level overrides for high contrast ([3680c08](https://github.com/narmi/design_system/commit/3680c08427ee1c822fe2fb3ac5a36152b83bf75b))

## [6.21.0](https://github.com/narmi/design_system/compare/v6.20.1...v6.21.0) (2026-08-06)

### feat

- **Select:** infer onChange value types generically in Select, MultiSelect, and Combobox (#2220) ([e6fbe9f](https://github.com/narmi/design_system/commit/e6fbe9f3d72ac8186a6d503d8a56c51eb6b2b79f)), closes [#2220](https://github.com/narmi/design_system/issues/2220)

## [6.20.1](https://github.com/narmi/design_system/compare/v6.20.0...v6.20.1) (2026-08-05)

### fix

- **Combobox:** migrate to TypeScript; unify on a single entry point (#2218) ([caeb3a5](https://github.com/narmi/design_system/commit/caeb3a58fec38970b399b0f3b41c8fd70b540720)), closes [#2218](https://github.com/narmi/design_system/issues/2218)

### refactor

- **Select:** migrate to TypeScript (#2216) ([f31d246](https://github.com/narmi/design_system/commit/f31d2461b113fd8fcbbf4027ac457b9c00eb5622)), closes [#2216](https://github.com/narmi/design_system/issues/2216)
- **MultiSelect:** migrate to TypeScript (#2217) ([e74cbf4](https://github.com/narmi/design_system/commit/e74cbf4e296fdf404d92cbbcdc46bac2f8b37a19)), closes [#2217](https://github.com/narmi/design_system/issues/2217)

## [6.20.0](https://github.com/narmi/design_system/compare/v6.19.10...v6.20.0) (2026-08-04)

### feat

- **TextInput:** accept form-integration `field` prop in types ([d0133e4](https://github.com/narmi/design_system/commit/d0133e4d5aba76583e4855d43a31a24e4241d5ab)), closes [#2201](https://github.com/narmi/design_system/issues/2201)

## [6.19.10](https://github.com/narmi/design_system/compare/v6.19.9...v6.19.10) (2026-08-04)

### fix

- **Tabs:** stop responsive threshold from remounting panel content ([dfb8c92](https://github.com/narmi/design_system/commit/dfb8c9222379e44c8e7525696ca9bf1638661122))

### refactor

- **Input chain:** migrate Input, TextInput, DateInput, TokenInput to TypeScript (#2201) ([5f51980](https://github.com/narmi/design_system/commit/5f519800224590ac7ddb1020108089bce0f4d8cb)), closes [#2201](https://github.com/narmi/design_system/issues/2201)
- **Tag:** migrate to TypeScript (#2206) ([1765bd5](https://github.com/narmi/design_system/commit/1765bd51909509d936cb10359f543e84dc0b8e28)), closes [#2206](https://github.com/narmi/design_system/issues/2206)
- **Popover:** migrate to TypeScript (#2207) ([3b719b1](https://github.com/narmi/design_system/commit/3b719b1e7a720b03eb6032e1f2c2fc5dbf4d9e2d)), closes [#2207](https://github.com/narmi/design_system/issues/2207)
- **Drawer:** migrate to TypeScript (#2212) ([bc78725](https://github.com/narmi/design_system/commit/bc787251680f0b75c5383e5bd9acc34a5183c487)), closes [#2212](https://github.com/narmi/design_system/issues/2212)

## [6.19.9](https://github.com/narmi/design_system/compare/v6.19.8...v6.19.9) (2026-07-31)

### fix

- **ci:** resolve backport actions from main, not the switched working tree (#2204) ([04b7b58](https://github.com/narmi/design_system/commit/04b7b5811bc782c53eb8b85af8ed06c944abdb8e)), closes [#2204](https://github.com/narmi/design_system/issues/2204)

## [6.19.8](https://github.com/narmi/design_system/compare/v6.19.7...v6.19.8) (2026-07-31)

### fix

- **helper-classes:** emit real properties from directional --none spacing utilities (#2202) ([64c78de](https://github.com/narmi/design_system/commit/64c78de3db4c3028215d1e799b1a3fb20cb2e1f2)), closes [#2202](https://github.com/narmi/design_system/issues/2202)

### refactor

- **DropdownTrigger:** migrate to TypeScript (#2200) ([b8d46ba](https://github.com/narmi/design_system/commit/b8d46ba8af843468758961b677e5f97a21b9fd06)), closes [#2200](https://github.com/narmi/design_system/issues/2200)

## [6.19.7](https://github.com/narmi/design_system/compare/v6.19.6...v6.19.7) (2026-07-31)

### fix

- **Combobox:** detect broken Safari anchor placement ([ae60ce6](https://github.com/narmi/design_system/commit/ae60ce61924ff966a1d26fcf2f10ebdf3d7d7c44))

## [6.19.6](https://github.com/narmi/design_system/compare/v6.19.5...v6.19.6) (2026-07-30)

### fix

- **TableInput:** apply border in high contrast mode ([36a0d53](https://github.com/narmi/design_system/commit/36a0d53b2202f96e1b7f9475b3a4cb6c44dcf01e))

## [6.19.5](https://github.com/narmi/design_system/compare/v6.19.4...v6.19.5) (2026-07-30)

### fix

- **Input:** apply multiline class from destructured prop (#2147) ([38c0b2a](https://github.com/narmi/design_system/commit/38c0b2a5dda0e9131a2d0e5b6423b8426f23c2a4)), closes [#2147](https://github.com/narmi/design_system/issues/2147)

## [6.19.4](https://github.com/narmi/design_system/compare/v6.19.3...v6.19.4) (2026-07-30)

### fix

- correct PropTypes declarations that raised warnings (#2146) ([cd805f6](https://github.com/narmi/design_system/commit/cd805f65267f108df87fcdf4c24a860e284e4064)), closes [#2146](https://github.com/narmi/design_system/issues/2146)

## [6.19.3](https://github.com/narmi/design_system/compare/v6.19.2...v6.19.3) (2026-07-29)

### fix

- **storybook:** restore docgen for TypeScript components (#2197) ([6e73668](https://github.com/narmi/design_system/commit/6e7366864fb5d572af3ed71d8b48a861d08b6e70)), closes [#2197](https://github.com/narmi/design_system/issues/2197)

## [6.19.2](https://github.com/narmi/design_system/compare/v6.19.1...v6.19.2) (2026-07-29)

### fix

- **ContentCard:** use typeof to correctly check type of onClick ([d075909](https://github.com/narmi/design_system/commit/d07590923f022e8b4e62710ce68f5c29a02dad5e))

### refactor

- **components:** align component styles with 'ink' tokens ([94d2e3c](https://github.com/narmi/design_system/commit/94d2e3c2a47e7e30f9d2d1cb7aeb45f0aa535221))

## [6.19.1](https://github.com/narmi/design_system/compare/v6.19.0...v6.19.1) (2026-07-29)

### fix

- **types:** convert CollapsibleCard to TypeScript (#2194) ([6de0f2f](https://github.com/narmi/design_system/commit/6de0f2fc454c733209c2cfebfc38473f3c4a482c)), closes [#2194](https://github.com/narmi/design_system/issues/2194)

## [6.19.0](https://github.com/narmi/design_system/compare/v6.18.2...v6.19.0) (2026-07-29)

### feat

- **tokens:** enable color schemes and modes ([d1d6969](https://github.com/narmi/design_system/commit/d1d69691b44386a0d8aba79421516f3a9e86d12f))
- **tokens:** enable color schemes and modes ([380a426](https://github.com/narmi/design_system/commit/380a426a5869ed0c8bbac326f16eb30ec7216c11))

### fix

- **Pagination:** clamp selectedPage before computing arrow targets ([73e635c](https://github.com/narmi/design_system/commit/73e635c671e5222342844a917b021315739e85c1))
- **Pagination:** don't emit out-of-range pages from arrows ([0fde2df](https://github.com/narmi/design_system/commit/0fde2dfc66022e9d712de2267e78820d649d32be))

### test

- **Pagination:** cover arrow bounds at first/last page ([9fe6e7d](https://github.com/narmi/design_system/commit/9fe6e7d6317304916118da61ca798b9deaf382fb))

## [6.18.2](https://github.com/narmi/design_system/compare/v6.18.1...v6.18.2) (2026-07-29)

### fix

- **types:** convert Sidebar to TypeScript (#2192) ([ab19547](https://github.com/narmi/design_system/commit/ab19547ed35fc225455e699a859c173d58365bbb)), closes [#2192](https://github.com/narmi/design_system/issues/2192)

## [6.18.1](https://github.com/narmi/design_system/compare/v6.18.0...v6.18.1) (2026-07-29)

### fix

- **types:** convert Toggle to TypeScript (#2193) ([84b6129](https://github.com/narmi/design_system/commit/84b6129949f1158872a784374b0be479066639a8)), closes [#2193](https://github.com/narmi/design_system/issues/2193)

## [6.18.0](https://github.com/narmi/design_system/compare/v6.17.7...v6.18.0) (2026-07-29)

### ci

- **typecheck:** add dedicated type checking job (#2190) ([a69685d](https://github.com/narmi/design_system/commit/a69685de3b61a531a9c1dfca3de95bf623879db0)), closes [#2190](https://github.com/narmi/design_system/issues/2190)

### feat

- **types:** export prop types from the package root (#2191) ([310a3db](https://github.com/narmi/design_system/commit/310a3db95fd97cefd40566e01e9b9c538c4ce272)), closes [#2191](https://github.com/narmi/design_system/issues/2191)

## [6.17.7](https://github.com/narmi/design_system/compare/v6.17.6...v6.17.7) (2026-07-29)

### fix

- **types:** export real types for 5 already-converted components (#2189) ([3cae43a](https://github.com/narmi/design_system/commit/3cae43a086fcf3432aa279082a699179f8e6a128)), closes [#2189](https://github.com/narmi/design_system/issues/2189)

## [6.17.6](https://github.com/narmi/design_system/compare/v6.17.5...v6.17.6) (2026-07-29)

### fix

- **types:** make FormSection title and children optional (#2188) ([9208fb7](https://github.com/narmi/design_system/commit/9208fb7e60300e6ac95e023c5fce35d56d353328)), closes [#2188](https://github.com/narmi/design_system/issues/2188)

### test

- **Input:** add unit test coverage ahead of TS conversion (#2187) ([a6233f9](https://github.com/narmi/design_system/commit/a6233f94fdb3999893145c82afa986e950ad618e)), closes [#2187](https://github.com/narmi/design_system/issues/2187)

## [6.17.5](https://github.com/narmi/design_system/compare/v6.17.4...v6.17.5) (2026-07-29)

### fix

- **types:** export real types for Error, and allow nullable error prop (#2178) ([66dbfa8](https://github.com/narmi/design_system/commit/66dbfa80416d2a070cc2be80129c3c1a288a48af)), closes [#2178](https://github.com/narmi/design_system/issues/2178)

## [6.17.4](https://github.com/narmi/design_system/compare/v6.17.3...v6.17.4) (2026-07-29)

### fix

- **types:** export real types for DropdownTrigger (#2177) ([e91fdd4](https://github.com/narmi/design_system/commit/e91fdd4ee4daad21bc78d2e68561ebc2c8cca865)), closes [#2177](https://github.com/narmi/design_system/issues/2177)

## [6.17.3](https://github.com/narmi/design_system/compare/v6.17.2...v6.17.3) (2026-07-29)

### fix

- **types:** export real types for formatDate (#2179) ([1c8b12a](https://github.com/narmi/design_system/commit/1c8b12aa2ac1333f48303a6f4ba728d01e86a990)), closes [#2179](https://github.com/narmi/design_system/issues/2179)

## [6.17.2](https://github.com/narmi/design_system/compare/v6.17.1...v6.17.2) (2026-07-29)

### fix

- **types:** export real types for FormSection, useLockBodyScroll, formatNumber (#2176) ([aca6c9d](https://github.com/narmi/design_system/commit/aca6c9d65065517b07a415b1fde3aed569da0f8a)), closes [#2176](https://github.com/narmi/design_system/issues/2176)

## [6.17.1](https://github.com/narmi/design_system/compare/v6.17.0...v6.17.1) (2026-07-23)

### fix

- **Pagination:** clamp selectedPage before computing arrow targets ([c820a9f](https://github.com/narmi/design_system/commit/c820a9f547f1395a7d6f2d24126bb24c46598511))
- **Pagination:** don't emit out-of-range pages from arrows ([4477843](https://github.com/narmi/design_system/commit/44778439d884e52ab1dbbafb70026938dec847f6))

### test

- **Pagination:** cover arrow bounds at first/last page ([693179e](https://github.com/narmi/design_system/commit/693179e80d6d24c2d40799b8611f18631272f621))

## [6.17.0](https://github.com/narmi/design_system/compare/v6.16.10...v6.17.0) (2026-07-17)

### feat

- **Table:** add scroll behavior and pinning ([d50c41a](https://github.com/narmi/design_system/commit/d50c41a35c957181f1469c30b3b4def6e039617b))

## [6.16.10](https://github.com/narmi/design_system/compare/v6.16.9...v6.16.10) (2026-07-14)

### fix

- prevent immutable object mutation in release.config.js transform ([41c2931](https://github.com/narmi/design_system/commit/41c29317d5029d78b49d6f9aee2e7361476b334f))
- **Select,Combobox:** restore forced maxedWidth on dropdowns without breaking mobile ([43d8b6f](https://github.com/narmi/design_system/commit/43d8b6fcb797a960d42ed97f827500426e59d7e1))
- split comma-separated icon aliases into individual names ([7cf88de](https://github.com/narmi/design_system/commit/7cf88de712206494f4195c08241d812adaacc685))
- update ignore script ([eb37803](https://github.com/narmi/design_system/commit/eb37803f691c79de892ea7edde44116067203ffc))

### perf

- Do not bundle selection.json ([a851665](https://github.com/narmi/design_system/commit/a85166551077fa81be9526066856ff3eb2d9b573))

## [6.16.9](https://github.com/narmi/design_system/compare/v6.16.8...v6.16.9) (2026-07-09)

### fix

- **Dialog:** only listen for Escape while open (#2148) ([](https://github.com/narmi/design_system/commit/1896b68e2f78bcd0e6a062341c44cbe1b8938916)), closes [#2148](https://github.com/narmi/design_system/issues/2148)

## [6.16.8](https://github.com/narmi/design_system/compare/v6.16.7...v6.16.8) (2026-07-09)

### fix

- **Drawer:** give panel a stable id via useId ([](https://github.com/narmi/design_system/commit/cc1e5b793c290c02db269d25a304b32c3fa2f272))

## [6.16.7](https://github.com/narmi/design_system/compare/v6.16.6...v6.16.7) (2026-07-09)

### fix

- **Tooltip:** fix block axis tooltip arrow position ([](https://github.com/narmi/design_system/commit/99a318f6693aebbc34b3042f0226fa1454098bfd))

## [6.16.6](https://github.com/narmi/design_system/compare/v6.16.5...v6.16.6) (2026-07-08)

### ci

- build dist explicitly before storybook in github-pages workflow ([](https://github.com/narmi/design_system/commit/ba1d661c6a3de13897606e259e4640fb431036fb))
- install dependencies with --ignore-scripts in all workflows ([](https://github.com/narmi/design_system/commit/3c3f06dda740e85f1fab6432493aa9f5daacf990))
- pin license-checker and ignore scripts in its npx install ([](https://github.com/narmi/design_system/commit/a06086422de44bc4a8cbba9d9b45390418bc9611))

### fix

- **Chip:** use theme primary border for secondary chip ([](https://github.com/narmi/design_system/commit/e85fdb131f054bc93305b6c9980b20a380ab60c0))

## [6.16.5](https://github.com/narmi/design_system/compare/v6.16.4...v6.16.5) (2026-07-07)

### ci

- **npm:** Add min release age to npm ([](https://github.com/narmi/design_system/commit/5970fd837f23efd9c0928c3c564a0a79fbddc696))
- read node version from .nvmrc in all workflows ([](https://github.com/narmi/design_system/commit/5eabdbe24854b70e44b3e46c01cee63c5580fa3c))

### docs

- **TextInput:** correct required default in prop docs ([](https://github.com/narmi/design_system/commit/bf74b6371d7f10b4dada862b7d354c90a71b3d5c))
- fix stale README peer deps; remove outdated deprecations.json ([](https://github.com/narmi/design_system/commit/c0b5b079ad88669c704957e2f545d225065acbeb))

### fix

- **deps:** move eslint-plugin-json to devDependencies ([](https://github.com/narmi/design_system/commit/5c6d69e72c1a7a4a6f16283ecaffa0d59d000f6f))
- **TextInput,DateInput:** prevent required attr on optional inputs ([](https://github.com/narmi/design_system/commit/545ee6ecee6b4210de8dbf5f8df10ee4091547b7))

## [6.16.4](https://github.com/narmi/design_system/compare/v6.16.3...v6.16.4) (2026-06-26)

### fix

- **AnchoredDialog:** remove problematic unsetting in placeholder ([](https://github.com/narmi/design_system/commit/7a71b3cb8ec2cbc85579ced213c1987c2805b95c))

## [6.16.3](https://github.com/narmi/design_system/compare/v6.16.2...v6.16.3) (2026-06-21)

### fix

- **TextInput:** only show char counter on focus or error ([](https://github.com/narmi/design_system/commit/5885ed1b557320093d1af6521615895d856a1204))

## [6.16.2](https://github.com/narmi/design_system/compare/v6.16.1...v6.16.2) (2026-06-18)

### fix

- **Tooltip:** portal tooltip always ([](https://github.com/narmi/design_system/commit/5438e648cb87a90c6a9082236f9c1313e5d13984))
- **Tooltip:** render dropdown layer in document.body portal ([](https://github.com/narmi/design_system/commit/b44018402a4d5d912deda2d152fc5f28c087ebb8))

## [6.16.1](https://github.com/narmi/design_system/compare/v6.16.0...v6.16.1) (2026-06-18)

### docs

- **issues:** add story with input in isolation ([](https://github.com/narmi/design_system/commit/22529346e882fa067f630c13619fdd1a651c4a4a))
- add test cases dev-only dir ([](https://github.com/narmi/design_system/commit/3040aad0e21b520ae9243fa3b046741be2d6b192))

### fix

- correct grammar in mock option string in Combobox util.js ([](https://github.com/narmi/design_system/commit/371420299e598998a159aa3188bda8d9ef11c3b0))
- **Select,Combobox:** match width at mobile sizes ([](https://github.com/narmi/design_system/commit/424330b256000042687093af7abb4d422f110319))
- **Combobox:** prevent input overflow issue in AO mobile web ([](https://github.com/narmi/design_system/commit/25c3d1d2575ea2ab05135db64205a3e02f72e03b))

### test

- globally mock matchMedia ([](https://github.com/narmi/design_system/commit/f8344d83d2cffba2f5b55d6f4d52feff2e1d4225))
- revert combobox test data ([](https://github.com/narmi/design_system/commit/6ab5142a577b7bbccd951948b69a39c2313c3b5a))

## [6.16.0](https://github.com/narmi/design_system/compare/v6.15.0...v6.16.0) (2026-06-15)

### feat

- **icons:** add new user admin icon to match nds icon style ([](https://github.com/narmi/design_system/commit/2f0f3fea2d8186e9f06d103187eadaae4eccc4b4))

## [6.15.0](https://github.com/narmi/design_system/compare/v6.14.0...v6.15.0) (2026-06-10)

### feat

- **Button,SplitButton:** add isFullWidth option ([](https://github.com/narmi/design_system/commit/3fe1aa35ca53ed1fece8f38f750a15f84df627b0))

### fix

- **Select,Combobox:** force JS polyfill when in scroll containers ([](https://github.com/narmi/design_system/commit/f2544e6981a84028963509af80ea027868bb64d3))

## [6.14.0](https://github.com/narmi/design_system/compare/v6.13.3...v6.14.0) (2026-06-09)

### feat

- **Button,SplitButton:** add isFullWidth option ([](https://github.com/narmi/design_system/commit/ea9aa5379e6767625e19df072829677098b2e4fa))

## [6.13.3](https://github.com/narmi/design_system/compare/v6.13.2...v6.13.3) (2026-06-08)

### fix

- **Select:** improve text wrapping on category labels ([](https://github.com/narmi/design_system/commit/bc5fb9eeb0836f8ac28525f17b55238dbace6673))

## [6.13.2](https://github.com/narmi/design_system/compare/v6.13.1...v6.13.2) (2026-06-02)

### fix

- **TabsList:** guard missing ref in right arrow handler ([](https://github.com/narmi/design_system/commit/aacf6fb04cae2c75743b07c3099a513ba8b29b83))
- **Tabs:** update segmented controls for NDS-2808 patches ([](https://github.com/narmi/design_system/commit/737fd9b38f3ed4770fc48b85a3a1e9afbaec009b))

## [6.13.1](https://github.com/narmi/design_system/compare/v6.13.0...v6.13.1) (2026-05-29)

### fix

- **TableSelect:** correct font color (NDS-2699) ([](https://github.com/narmi/design_system/commit/9fabdc0d1a57b045c48805c704853e793d5399ae))
- **TableAutocomplete:** make popover scrollable (NDS-2741) ([](https://github.com/narmi/design_system/commit/260791f18a9c8e9285b0099b651f99344e3c036b))
- **MenuButton:** prevent popover from inheriting hostile styles ([](https://github.com/narmi/design_system/commit/abb1ef92eeb34dfa9ba5c0103535e0e90d2c575b))

## [6.13.0](https://github.com/narmi/design_system/compare/v6.12.5...v6.13.0) (2026-05-28)

### feat

- **Tabs:** add 'segmented' kind; fade overflow edges ([](https://github.com/narmi/design_system/commit/9864f83c3a2c4ffd324456bdd368141d41dc8da6))
- **Chip:** add isLabelVisible prop ([](https://github.com/narmi/design_system/commit/1d25f2b4083115595bff6c2c50a379d7cf3c6c7e))
- **Tabs:** modernize scroll listeners for performance ([](https://github.com/narmi/design_system/commit/451c3d9b6886b4c3e37b8d699a699e0b954321c1))

### fix

- add aria-label="new updates" to status indicator SVG ([](https://github.com/narmi/design_system/commit/99026ab294e51e54085beef85c8445037b221026))
- **Tabs:** add fallback for older browsers ([](https://github.com/narmi/design_system/commit/e87c8615ba81924a4634dcf7ee5db22baf59a52f))
- **AnchoredDialog:** alignment parity with react-laag ([](https://github.com/narmi/design_system/commit/a58dbd4c6a609dbfc5d0a443f868e333414694f7))
- **typography:** all but h3 should use heading family ([](https://github.com/narmi/design_system/commit/128da04a5165fb5d52123ed1e332c1827ab196b5))
- **Checkbox:** avoid sanitizing target attr in links ([](https://github.com/narmi/design_system/commit/e8dd279e1734abec1e33a2a97f2c6dd2a7118cb1))
- **useDropdownLayer:** export for consumer use ([](https://github.com/narmi/design_system/commit/315f5319e2b10930f728bff5b84acfe520d7d32d))
- **AnchoredDialog:** keep popup ARIA attributes on trigger element ([](https://github.com/narmi/design_system/commit/2d5a4df2bfcc7c44c52ec2de45ba722118f5cb83))
- move example wrapper to decorators ([](https://github.com/narmi/design_system/commit/c61e1600fb7a52e38890cf89848e5358e1501897))
- **tokens:** restore primary font color ([](https://github.com/narmi/design_system/commit/35f37f2fa09b891548b4227154b202a9f9ed6723))
- restore selected tabs class for compatibility ([](https://github.com/narmi/design_system/commit/f45c940bcf40760c7f347427fe38d25b59f88a80))
- **AnchoredDialog:** use dedicated element for hook ref ([](https://github.com/narmi/design_system/commit/e4b78fe8009ba247fac809c77dc1cabacc645f4e))
- **Radio,Checkbox:** use higher contrast color for faux input ([](https://github.com/narmi/design_system/commit/b12976b38bc56e60499fb8b6b33ebeaec8b59a52))

### perf

- **Tabs:** cache layout reads to avoid jank on scroll ([](https://github.com/narmi/design_system/commit/33677324435c0912d8dec7f7e6d58fa5e738dbf4))

### test

- update tests for button attrs in tabs ([](https://github.com/narmi/design_system/commit/627f93e2c9c0fee5ae9667983e5b49453f9a5875))

## [6.12.5](https://github.com/narmi/design_system/compare/v6.12.4...v6.12.5) (2026-05-26)

### fix

- **AsElement:** sanitize href to block javascript:/data:/vbscript: URLs ([](https://github.com/narmi/design_system/commit/3cb695523d4af77f869d05f0de00a7dc46c16a60))

## [6.12.4](https://github.com/narmi/design_system/compare/v6.12.3...v6.12.4) (2026-05-22)

### fix

- **MenuButton:** restore downshift ([](https://github.com/narmi/design_system/commit/78af6d0ad64dd6023c20e87ef5c039c2db1dbeba))

## [6.12.3](https://github.com/narmi/design_system/compare/v6.12.2...v6.12.3) (2026-05-22)

### fix

- **useDropdownLayer:** reset leaking styles from broad selectors as stopgap fix ([](https://github.com/narmi/design_system/commit/08a2246f1722737b4d5d4e897befb26a47e4e354))
- **DisabledShim:** use new default radius (NDS-2701) ([](https://github.com/narmi/design_system/commit/09c48f9206f60975b87377189b939ef94c90cf73))
- **Tooltip:** use ref to persist timers for each instance ([](https://github.com/narmi/design_system/commit/fb9ccc8de043ee7c439e29ba0ed2a5675878f8b7))

## [6.12.2](https://github.com/narmi/design_system/compare/v6.12.1...v6.12.2) (2026-05-20)

### fix

- **Tooltip:** apply maxWidth to styles ([](https://github.com/narmi/design_system/commit/228e5a1ae56141a4a167e9bc001cc3a11b3cb5ae))

## [6.12.1](https://github.com/narmi/design_system/compare/v6.12.0...v6.12.1) (2026-05-20)

### fix

- **MenuButton:** patch react-aria event with timestamp guard ([](https://github.com/narmi/design_system/commit/436d4cad7dbbca66fe7b3247b649e9e1ce7a6dfa))
- **MenuButton:** set alignment to avoid click through bugs ([](https://github.com/narmi/design_system/commit/5f57e5a45083fd42d9c42c918f4adcf11ed57f05))

## [6.12.0](https://github.com/narmi/design_system/compare/v6.11.1...v6.12.0) (2026-05-20)

### feat

- **Tabs:** modernize scroll listeners for performance ([](https://github.com/narmi/design_system/commit/b15f833d367a7d695613dc2e3dd1143ab9ab25b4))

## [6.11.1](https://github.com/narmi/design_system/compare/v6.11.0...v6.11.1) (2026-05-19)

### fix

- **Checkbox:** avoid sanitizing target attr in links ([](https://github.com/narmi/design_system/commit/10bfe711f46b178b95ad2add4f87c7feb6333d25))

## [6.11.0](https://github.com/narmi/design_system/compare/v6.10.7...v6.11.0) (2026-05-18)

### feat

- **Chip:** add isLabelVisible prop ([](https://github.com/narmi/design_system/commit/68821c20a55bb2d12c3dc0c31619d584a2f15901))

## [6.10.7](https://github.com/narmi/design_system/compare/v6.10.6...v6.10.7) (2026-05-15)

### fix

- **useDropdownLayer:** export for consumer use ([](https://github.com/narmi/design_system/commit/f660e6c372bbec7ed7a3fa48cb3d0d2f1c99504c))

## [6.10.6](https://github.com/narmi/design_system/compare/v6.10.5...v6.10.6) (2026-05-15)

### fix

- move example wrapper to decorators ([](https://github.com/narmi/design_system/commit/0fd1eb5317c98e43ecfe1f864f4843cef74bd5d6))

## [6.10.5](https://github.com/narmi/design_system/compare/v6.10.4...v6.10.5) (2026-05-15)

### fix

- **AnchoredDialog:** alignment parity with react-laag ([](https://github.com/narmi/design_system/commit/714b040d24feb36ea2819f54db00b89036371112))
- **typography:** all but h3 should use heading family ([](https://github.com/narmi/design_system/commit/c0e7865f970dfb8f59bce40baee8b961a20976bf))
- **AnchoredDialog:** keep popup ARIA attributes on trigger element ([](https://github.com/narmi/design_system/commit/e961039fffd21ddb38bfc7fb8b1339c332b71a0b))
- **tokens:** restore primary font color ([](https://github.com/narmi/design_system/commit/54b83f8d3ddc65f8cf590004983930944907424b))
- **AnchoredDialog:** use dedicated element for hook ref ([](https://github.com/narmi/design_system/commit/f6bdd43adadcfb63ef9ee6a3168bdfdd48f64346))
- **Radio,Checkbox:** use higher contrast color for faux input ([](https://github.com/narmi/design_system/commit/a22803086bd7e94a2b8f12de072997f8b71c532b))

## [6.10.4](https://github.com/narmi/design_system/compare/v6.10.3...v6.10.4) (2026-05-15)

### fix

- add a11y note to docs ([](https://github.com/narmi/design_system/commit/0c6552f14a90493b72e043e13abb8cb6e71133ef))

## [6.10.3](https://github.com/narmi/design_system/compare/v6.10.2...v6.10.3) (2026-05-15)

### fix

- nested controls in example ([](https://github.com/narmi/design_system/commit/3a92e9cc2eaee1666223addc3dacd3ab68ad55f4))

## [6.10.2](https://github.com/narmi/design_system/compare/v6.10.1...v6.10.2) (2026-05-15)

### fix

- update example docs ([](https://github.com/narmi/design_system/commit/8a2fe9abad7ae5a4773411575f4fb39aa313a4a9))

## [6.10.1](https://github.com/narmi/design_system/compare/v6.10.0...v6.10.1) (2026-05-11)

### fix

- **Button:** ai variant radius fix ([](https://github.com/narmi/design_system/commit/571e6051688fc3dd640e0a1a4b73efaeda113440))

## [6.10.0](https://github.com/narmi/design_system/compare/v6.9.0...v6.10.0) (2026-05-05)

### feat

- **popovers:** remove react-laag; useDropdownlayer in all popups ([](https://github.com/narmi/design_system/commit/5dc71e329fb6f7a801bc97701dc30b9894ec371d))

### fix

- **ContextMenu:** close menu on native contextmenu event (Shift+F10 etc.) ([](https://github.com/narmi/design_system/commit/d39c6f5a10d488c687c5c65520c6d1ddd745f20c))
- **Popover:** handle onClickOutside with new position engine ([](https://github.com/narmi/design_system/commit/33fc2d2a25ec5a1eefbcf08320a57ba06b7251e6))
- **AnchoredDialog:** set max height for inner content ([](https://github.com/narmi/design_system/commit/e162a13deedfd37b588b158ab5b3ddf75e32ef95))
- **Popover:** stabilize closePopover with useCallback to prevent stale callback ([](https://github.com/narmi/design_system/commit/c97169e4cb13b990b6317fb624f78b0def3e80aa))
- **TableAutocomplete:** wire setIsOpen to Downshift closeMenu ([](https://github.com/narmi/design_system/commit/a40db0e8e4e8c686b3a1d81a1878d838f1fc2e4b))

### refactor

- **ContextMenu:** simplify virtual anchor ([](https://github.com/narmi/design_system/commit/b58800a91b4aebdac5ef80da159740c07480a479))

### test

- **ContextMenu:** add regression test for outside-click dismiss ([](https://github.com/narmi/design_system/commit/eea73c1ad7794315e8ab07c7f8997eaadebe85aa))

## [6.9.0](https://github.com/narmi/design_system/compare/v6.8.8...v6.9.0) (2026-04-30)

### feat

- **Tooltip:** add arrow tracking ([](https://github.com/narmi/design_system/commit/7e25ba97ed90412d2476a522c797defbc13a01c1))
- **Tooltip:** use CSS native positioning ([](https://github.com/narmi/design_system/commit/bf28699b6aef1f1d21231a474d1aac1feacc3f02))

### fix

- **Tooltip:** adjust arrow for left and right placements ([](https://github.com/narmi/design_system/commit/cff3a3dd0cf323e206f5c51fc2281077493970fc))
- **Tooltip:** make arrow follow the anchor on its axis ([](https://github.com/narmi/design_system/commit/0d3a0f72e1046032a0bd65d5fb4863d5ab3360d9))
- **useDropdownLayer:** remove unused aria-expanded attr ([](https://github.com/narmi/design_system/commit/28845a3085282843561f88cc8d107470fabc942a))
- **MenuButton:** support new tooltip as trigger ([](https://github.com/narmi/design_system/commit/eb54f430980bb80e59e9cfb3889954aed4989eda))
- **Tooltip:** use useId for unique instance IDs and conditionally set aria-describedby ([](https://github.com/narmi/design_system/commit/9f8c2eb7adecb7e93476eec34ac44328ba0302f4))

## [6.8.8](https://github.com/narmi/design_system/compare/v6.8.7...v6.8.8) (2026-04-27)

### fix

- **React 19:** Remove remaining `defaultProps` (#2069) ([](https://github.com/narmi/design_system/commit/04c6549bdaae11e43625e93bf853f0d3c43abcaf)), closes [#2069](https://github.com/narmi/design_system/issues/2069)

## [6.8.7](https://github.com/narmi/design_system/compare/v6.8.6...v6.8.7) (2026-04-27)

### fix

- **AnchoredDialog:** remove fixed min height ([](https://github.com/narmi/design_system/commit/a80f2728d403c328d8f79d195f4208071d8b1d17))

## [6.8.6](https://github.com/narmi/design_system/compare/v6.8.5...v6.8.6) (2026-04-27)

### fix

- **Checkbox:** sanitize injected markdown ([](https://github.com/narmi/design_system/commit/2a26f6d933de386016b4c4e4ca9d23510c8c21d8))

## [6.8.5](https://github.com/narmi/design_system/compare/v6.8.4...v6.8.5) (2026-04-23)

### fix

- **Button:** use readable color for disabled plain button ([](https://github.com/narmi/design_system/commit/1861a31e3b20b375c1d1b4a72e3b8f279a9a5de2))

## [6.8.4](https://github.com/narmi/design_system/compare/v6.8.3...v6.8.4) (2026-04-22)

### docs

- add visual regression test troubleshooting guide for Chromatic ([](https://github.com/narmi/design_system/commit/15a806291a68847454c0edaffa936699efa516db))

### fix

- **Alert:** use alert icon for error kind instead of rotating ([](https://github.com/narmi/design_system/commit/ab5d7032bd0c6b1484c4c367fc96f7664d0593ed))

## [6.8.3](https://github.com/narmi/design_system/compare/v6.8.2...v6.8.3) (2026-04-14)

### fix

- replace react-markdown dep ([](https://github.com/narmi/design_system/commit/cb11f294aa47adc869bcf4ff7825a98acec57767))

## [6.8.2](https://github.com/narmi/design_system/compare/v6.8.1...v6.8.2) (2026-04-14)

### fix

- **build:** mark react-markdown as external for nextjs consumers ([](https://github.com/narmi/design_system/commit/a7370cd1018b275a3639a00373463618c54e68cc))

## [6.8.1](https://github.com/narmi/design_system/compare/v6.8.0...v6.8.1) (2026-04-14)

### fix

- guard window methods for SSR consumers ([](https://github.com/narmi/design_system/commit/22556dfc2c68bae4639c30c1cd2c6134b04064c4))

## [6.8.0](https://github.com/narmi/design_system/compare/v6.7.2...v6.8.0) (2026-04-14)

### feat

- **base-styles:** add typed custom properties ([](https://github.com/narmi/design_system/commit/f5c273ff41d1a64015c60922d2659aac72f6c51f))

### fix

- **useAnchorPolyfill:** add disposed flag to prevent stale rAF callbacks after cleanup ([](https://github.com/narmi/design_system/commit/b9a4344564cb8879795eff9712be548a1a72ea59))
- **AnchoredDialog:** add inner height constraint ([](https://github.com/narmi/design_system/commit/7b9f170f9b5fe88ce79a5a057b623ab82389012b))
- **useDropdownLayer:** fix try fallbacks; simplify polyfill ([](https://github.com/narmi/design_system/commit/54f3cb8bb045e130fe1a76e57922827bca536ce1))
- **TextInput,Field:** set input value color to primary ([](https://github.com/narmi/design_system/commit/9cb6cc39faa5ccfeaf523c87bde84e7beb9fa980))

### refactor

- **Select,Combobox:** remove max height props ([](https://github.com/narmi/design_system/commit/b349f364e573e9649fbdbff0fe3860f88c546572))

### test

- update polyfill test ([](https://github.com/narmi/design_system/commit/6c4d17fb253ff2bdedb300595ac6fb9baa25461b))

## [6.7.2](https://github.com/narmi/design_system/compare/v6.7.1...v6.7.2) (2026-04-09)

### fix

- **TextInput,Field:** set input value color to primary ([](https://github.com/narmi/design_system/commit/107c67796b4f4f8b37bcb2229f2fa217f29a8176))

## [6.7.1](https://github.com/narmi/design_system/compare/v6.7.0...v6.7.1) (2026-04-09)

### build

- **deps:** bump actions/cache from 4.3.0 to 5.0.4 ([](https://github.com/narmi/design_system/commit/c2ab1f7798a76d433713da2c73cc2bb5346674e8))

### fix

- **AnchoredDialog:** set background to white ([](https://github.com/narmi/design_system/commit/413259b112725aeda56573836c1156153b2a1aef))

### refactor

- **TruncatedAccount:** convert to typescript for prop protection ([](https://github.com/narmi/design_system/commit/bb1521040b931e5a7e5c87127a98fe1d326fbed2))

## [6.7.0](https://github.com/narmi/design_system/compare/v6.6.0...v6.7.0) (2026-04-08)

### feat

- **Table:** all table input types auto-truncate on blur ([](https://github.com/narmi/design_system/commit/bd129536d1f3781912a943f39288db35c145988b))

### fix

- **TableInput:** show counter when has count error ([](https://github.com/narmi/design_system/commit/5bbbb0c43d50a86c5bee8ac4d42a292d476ac12e))

## [6.6.0](https://github.com/narmi/design_system/compare/v6.5.5...v6.6.0) (2026-04-08)

### build

- **deps-dev:** bump @babel/core from 7.28.4 to 7.29.0 ([](https://github.com/narmi/design_system/commit/edf9edf38570c321f965522485204df2aa7ac116))
- **deps-dev:** bump @babel/preset-typescript from 7.27.1 to 7.28.5 ([](https://github.com/narmi/design_system/commit/6e49c81f10f8992503dc9e32aaab4b16eaf05232))
- **deps:** bump @maskito/core from 5.1.0 to 5.1.1 ([](https://github.com/narmi/design_system/commit/c87390e8e881a2366651b676a1d852a214a0e523))
- **deps-dev:** bump lodash-es from 4.17.23 to 4.18.1 ([](https://github.com/narmi/design_system/commit/597af6ba0109d32c236ee7c2a60a17deee187d2a))
- **deps-dev:** bump vite from 7.1.11 to 7.3.2 ([](https://github.com/narmi/design_system/commit/f69e33602d14d0f7f416c8e8e4f36a04ec1cadee))

### chore

- **deps:** Bump `usehooks-ts` to v3.1.1 to support React 19 (#2041) ([](https://github.com/narmi/design_system/commit/53a0722073cee88f3db319cf78594b72a2ebb2ba)), closes [#2041](https://github.com/narmi/design_system/issues/2041)
- **types:** Export RadioButtons Props (#2042) ([](https://github.com/narmi/design_system/commit/fd46c88b12666ca9245f2d0ba9cdb9c2b6ef187e)), closes [#2042](https://github.com/narmi/design_system/issues/2042)
- force resolution for lodash ([](https://github.com/narmi/design_system/commit/55ad5763c12cd6e47aa7bedfcacd5e14142b5b69))
- force resolution for undici ([](https://github.com/narmi/design_system/commit/029f1f1de7924d6a7cc5ab4bedaa275ffd98291c))

### feat

- update chip and tag radius and spacing ([](https://github.com/narmi/design_system/commit/10d5de0db101c0438ae73a9b7bcbeca32b10cd09))

### test

- **Combobox:** update test for vitest ([](https://github.com/narmi/design_system/commit/e5ec18a8d3b8f5eb92775c7dfde229c03af2cfa3))

## [6.5.5](https://github.com/narmi/design_system/compare/v6.5.4...v6.5.5) (2026-04-06)

### build

- **deps:** bump actions/stale from 10.1.1 to 10.2.0 ([](https://github.com/narmi/design_system/commit/c730de038dae55f5a6bc4cfcb4efeb48f74db0ad))

### fix

- **DateInput:** style prev/next month days the same as current month ([](https://github.com/narmi/design_system/commit/e3e31a961957fa2b2a0791011a23208c81c57bce))

### refactor

- **test:** Migrate to Vitest (#2033) ([](https://github.com/narmi/design_system/commit/6394fe07907adbe0eb520417be6417b654044b1b)), closes [#2033](https://github.com/narmi/design_system/issues/2033)

## [6.5.4](https://github.com/narmi/design_system/compare/v6.5.3...v6.5.4) (2026-04-03)

### fix

- **useDropdownLayer:** honor matchWidth option in all constraints ([](https://github.com/narmi/design_system/commit/f1dd23e070eac9e9c1ef4eaef39b65d2bb057fbc))

## [6.5.3](https://github.com/narmi/design_system/compare/v6.5.2...v6.5.3) (2026-04-01)

### fix

- **style:** update heading family; set default radius on cards ([](https://github.com/narmi/design_system/commit/e2e29a2151da8b1277fad81c1f83e4bdb73a36dc))

## [6.5.2](https://github.com/narmi/design_system/compare/v6.5.1...v6.5.2) (2026-04-01)

### fix

- **dist:** update style imports for consumers that rewrite urls ([](https://github.com/narmi/design_system/commit/9e1ab9e176ce7b8214cff1429b16edfd72723d25))

## [6.5.1](https://github.com/narmi/design_system/compare/v6.5.0...v6.5.1) (2026-03-31)

### build

- **deps-dev:** bump flatted from 3.2.5 to 3.4.2 ([](https://github.com/narmi/design_system/commit/ed9057524e1776d4778bda4824a816eb088b727b))
- **deps-dev:** bump node-forge from 1.3.3 to 1.4.0 ([](https://github.com/narmi/design_system/commit/5896786e6067d5e0cff8b2a087c88197a032beb9))
- **deps-dev:** bump picomatch from 2.3.1 to 2.3.2 ([](https://github.com/narmi/design_system/commit/efcbf0e2f64efbf6ade3fb912023606609bdb28d))
- **deps:** bump serialize-javascript, terser-webpack-plugin and copy-webpack-plugin ([](https://github.com/narmi/design_system/commit/23256d3344819df23d15815f5f9a577bee3c5f86))

### chore

- cleanup ([](https://github.com/narmi/design_system/commit/7eef6e99df7e395524e760dc604a58c948df8c85))
- **security:** regen lockfile; bump handlebars ([](https://github.com/narmi/design_system/commit/ebdb732fab6d4517dd2566f331049d7c44942cca))

### fix

- **useAnchorPolyfill:** fix safari iOS > 26 fallback positioning ([](https://github.com/narmi/design_system/commit/c31a8a90584baa6daa71c9bc55646e3c77972826))

## [6.5.0](https://github.com/narmi/design_system/compare/v6.4.0...v6.5.0) (2026-03-27)

### feat

- **Button,CollapsibleCard:** add AI variants; animate AI border ([](https://github.com/narmi/design_system/commit/9079c3f02f32698d0372303a1661ce7209b9124b))

## [6.4.0](https://github.com/narmi/design_system/compare/v6.3.0...v6.4.0) (2026-03-26)

### feat

- **Button,SplitButton:** add tertiary variant ([](https://github.com/narmi/design_system/commit/9af48418bd5009e58ca48905f32d33583b8887f1))
- **Button:** adjust spacing, weight, radius to match v2 lib ([](https://github.com/narmi/design_system/commit/38754f6569315b9f231c7fde49b781f791d714b4))
- **Button:** update disabled states to match v2 lib ([](https://github.com/narmi/design_system/commit/8c129be8df242712995acf128c3dec4456e57076))

## [6.3.0](https://github.com/narmi/design_system/compare/v6.2.10...v6.3.0) (2026-03-26)

### chore

- fix font weights for headings ([](https://github.com/narmi/design_system/commit/03e687e658c918fd10d0321a9e80b8d288818968))
- wip ([](https://github.com/narmi/design_system/commit/7db5df9075c936cbc7fa0b69e6d545aec4c871b1))

### feat

- **tokens:** sync all tokens to NDSv2 lib values ([](https://github.com/narmi/design_system/commit/0044cec038bd8e1d3c0c2a5bf05063f092805173))

### fix

- update faux and real input radius to match standard ([](https://github.com/narmi/design_system/commit/551d91ad8ea5a0c52ccc01ca49d289fc0745dbcb))

## [6.2.10](https://github.com/narmi/design_system/compare/v6.2.9...v6.2.10) (2026-03-25)

### fix

- **Tooltip:** prevent flicker on trigger edge ([](https://github.com/narmi/design_system/commit/f0a66e8f0d3b16372816837189e40bcb1c2ee875))

## [6.2.9](https://github.com/narmi/design_system/compare/v6.2.8...v6.2.9) (2026-03-25)

### chore

- sync lockfile ([](https://github.com/narmi/design_system/commit/599c90d98e873e60d45056a2ed5ba4007821f6df))
- sync lockfiles ([](https://github.com/narmi/design_system/commit/094c241fdc3071c9ebe48c31b6a505db6e0b3b00))
- sync lockfiles ([](https://github.com/narmi/design_system/commit/023e40972e2d14243273f9035f993e4438e4195a))

### fix

- **publish:** force release for OIDC npm publish ([](https://github.com/narmi/design_system/commit/ba3f7cc4716e2eba8c3531ea6b885c70e482407b))

## 6.1.0 (2026-02-11)

- feat(typography): add 18px size as 'l'; mv 'l' to 'xl' ([f227b1c94d9c7ddf81e26818de8e2be61f78f405](https://github.com/narmi/design_system/commit/f227b1c94d9c7ddf81e26818de8e2be61f78f405))

## 6.0.0 (2026-02-3)

### BREAKING CHANGE

See `MIGRATION_v6.md` in this repo for a full list of breaking changes.

## <small>5.2.2 (2026-01-30)</small>

- fix(TableSelect): render Item children when selected ([3cee43a91790c462b3c354d0b088fb7a495bdc7a](https://github.com/narmi/design_system/commit/3cee43a91790c462b3c354d0b088fb7a495bdc7a))
- Backport `useDropdownLayer` fixes

## 5.2.0 (2026-01-30)

- feat(useDropdownLayer): accept isPortalled for dropdowns ([961aaea189cef4aa0e7f501e667609492369aef7](https://github.com/narmi/design_system/commit/961aaea189cef4aa0e7f501e667609492369aef7))

## <small>5.1.4 (2026-01-28)</small>

- chore: use same approach for polyfil ([7e0977d20bc1e2271e82d04f677fc74d9a139842](https://github.com/narmi/design_system/commit/7e0977d20bc1e2271e82d04f677fc74d9a139842))
- fix: set min width for nds dropdown layer ([dde7757a39a181f18d54acb0c71ddf73b12bba60](https://github.com/narmi/design_system/commit/dde7757a39a181f18d54acb0c71ddf73b12bba60))

## <small>5.1.3 (2026-01-27)</small>

- build(deps-dev): bump lodash-es from 4.17.21 to 4.17.23 ([142d72798f7b965d0947ff298b9f1224a8f81738](https://github.com/narmi/design_system/commit/142d72798f7b965d0947ff298b9f1224a8f81738))

## <small>5.1.2 (2026-01-26)</small>

- fix(TableSelect): fix types for subcomponent export ([a65f9315d712809eec7fbd112f3f8faf39bf5681](https://github.com/narmi/design_system/commit/a65f9315d712809eec7fbd112f3f8faf39bf5681))

## <small>5.1.1 (2026-01-26)</small>

- fix(Checkbox): apply disabled shim only for card kind ([fba202cb33f5d89773c9dc5171f35ca6f4343dfb](https://github.com/narmi/design_system/commit/fba202cb33f5d89773c9dc5171f35ca6f4343dfb))

## 5.1.0 (2026-01-26)

- build(deps): bump qs and body-parser ([9907b06990b782b6f223d45b1c6745de7f5f45cb](https://github.com/narmi/design_system/commit/9907b06990b782b6f223d45b1c6745de7f5f45cb))
- build(deps): bump qs and express ([edf0b0ec94d2e617b8d3a1392a63646a5a190e09](https://github.com/narmi/design_system/commit/edf0b0ec94d2e617b8d3a1392a63646a5a190e09))
- chore: sq ([597f174d61a14b5b70819bcefd25459ab63634d1](https://github.com/narmi/design_system/commit/597f174d61a14b5b70819bcefd25459ab63634d1))
- chore(deps): upgrade node; force update tar ([644e71e105412dcb958bfb755073398d60d5b10c](https://github.com/narmi/design_system/commit/644e71e105412dcb958bfb755073398d60d5b10c))
- docs: convert ContentCard migration guide to table format ([05d0dc821a939d396154b94232c5b14b90387c75](https://github.com/narmi/design_system/commit/05d0dc821a939d396154b94232c5b14b90387c75))
- docs: editable table story ([d56c6c6f2da43e24f63ef5aedeea668ca8d4333a](https://github.com/narmi/design_system/commit/d56c6c6f2da43e24f63ef5aedeea668ca8d4333a))
- docs: enhance MIGRATION_v4_to_v5.md with detailed breaking change notes ([2f1d3dee5d04d527dfeca87bd20a5de6eac014a0](https://github.com/narmi/design_system/commit/2f1d3dee5d04d527dfeca87bd20a5de6eac014a0))
- docs: simplify migration guide by removing redundant examples ([700923547e882c63dea659e82fe39ceef68b60ec](https://github.com/narmi/design_system/commit/700923547e882c63dea659e82fe39ceef68b60ec))
- feat(TableSelect): add select table field ([881032d0af168d70d095f8cc4fe00405d642ef09](https://github.com/narmi/design_system/commit/881032d0af168d70d095f8cc4fe00405d642ef09))

## 5.0.0 (2026-01-21)

- chore(nds): Export more prop types for use in Azul ([4d3348135e674f36e1d22a50add25e1c018e08e5](https://github.com/narmi/design_system/commit/4d3348135e674f36e1d22a50add25e1c018e08e5))
- feat(AutocompleteModal): filter items with 'includes' instead of 'startsWith' ([3c333e8662fc0e79cc1e493717bd47c2ed9bb63d](https://github.com/narmi/design_system/commit/3c333e8662fc0e79cc1e493717bd47c2ed9bb63d))

### BREAKING CHANGE

- Loosening the match requirements for a search may return more results for a given search + items combination

## <small>4.50.2 (2025-12-18)</small>

- build(deps-dev): bump prettier from 3.6.2 to 3.7.4 ([3032110034a9de98c9d9ee81ec10bb8c381affeb](https://github.com/narmi/design_system/commit/3032110034a9de98c9d9ee81ec10bb8c381affeb))
- build(deps): bump react-focus-lock from 2.13.6 to 2.13.7 ([f335af1d4d00edbf22588631f61f2909dd03110d](https://github.com/narmi/design_system/commit/f335af1d4d00edbf22588631f61f2909dd03110d))
- style(Avatar): explicitly set Avatar word-break property ([da3c974cf5f5de4c566596ddd16c382a9a69dd4d](https://github.com/narmi/design_system/commit/da3c974cf5f5de4c566596ddd16c382a9a69dd4d))

## <small>4.50.1 (2025-12-15)</small>

- fix(nds): bump version to 4.50.1 to trigger release ([c85986b18ca49654ac98cc380d02440386039017](https://github.com/narmi/design_system/commit/c85986b18ca49654ac98cc380d02440386039017))

## 4.50.1 (2025-12-15)

- build(deps-dev): bump @commitlint/config-conventional ([fbf405e63d483f78c50e3c3469763c690c0cc12b](https://github.com/narmi/design_system/commit/fbf405e63d483f78c50e3c3469763c690c0cc12b))
- build(deps-dev): bump @storybook/addon-links from 9.1.13 to 9.1.16 ([fd9e25bec4779df9af84afaca4f57c7d1e953a8b](https://github.com/narmi/design_system/commit/fd9e25bec4779df9af84afaca4f57c7d1e953a8b))
- build(deps): bump chromaui/action from 13.2.1 to 13.3.4 ([310e7e53db4d920a4724fcba4d2e2bdf9d1b6aff](https://github.com/narmi/design_system/commit/310e7e53db4d920a4724fcba4d2e2bdf9d1b6aff))
- build(deps): bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([76632851e0075cfa1e8f282c37ccd251d8aa88c9](https://github.com/narmi/design_system/commit/76632851e0075cfa1e8f282c37ccd251d8aa88c9))
- build(deps-dev): bump node-forge from 1.3.1 to 1.3.2 ([24b73899cf4728ce05d6c874688e9c539d62cee5](https://github.com/narmi/design_system/commit/24b73899cf4728ce05d6c874688e9c539d62cee5))
- build(deps-dev): bump semantic-release from 24.2.7 to 24.2.9 ([7b125425b024e20ecd71a79e0166fcb21b29de53](https://github.com/narmi/design_system/commit/7b125425b024e20ecd71a79e0166fcb21b29de53))
- chore: lint ([0317220520aace78a15c431b989ceacb08bc2603](https://github.com/narmi/design_system/commit/0317220520aace78a15c431b989ceacb08bc2603))
- chore: stub figma file ([c31c0b6db62069baf225932f15c1af4b09f23006](https://github.com/narmi/design_system/commit/c31c0b6db62069baf225932f15c1af4b09f23006))
- chore: wip dialog figma file ([3e4499ada114871d798930e1a631d91623d0d676](https://github.com/narmi/design_system/commit/3e4499ada114871d798930e1a631d91623d0d676))
- docs(SplitButton): add figma code connect ([261d8e8a22102e1aea13e93cdb2ac724cb239e8a](https://github.com/narmi/design_system/commit/261d8e8a22102e1aea13e93cdb2ac724cb239e8a))
- docs(CollapsibleCard): add figma connect file ([771d81bdda02e0c9ecaecd62e867b6efaad9a6cd](https://github.com/narmi/design_system/commit/771d81bdda02e0c9ecaecd62e867b6efaad9a6cd))
- docs(Count): add figma connect file ([4dc72e03c37106ab17023f77883d62e6b095cd95](https://github.com/narmi/design_system/commit/4dc72e03c37106ab17023f77883d62e6b095cd95))
- docs(AutocompleteModal): add figma connect ([97799fb50306590fd19560e54489236015dc380d](https://github.com/narmi/design_system/commit/97799fb50306590fd19560e54489236015dc380d))
- docs(Dialog): add figma connect ([95a97fc06df9e02004a002249143bff84da2f8e1](https://github.com/narmi/design_system/commit/95a97fc06df9e02004a002249143bff84da2f8e1))
- docs(Pagination): add figma connect ([8a0d115c8f2476971a0181f3242438bbe2d73a47](https://github.com/narmi/design_system/commit/8a0d115c8f2476971a0181f3242438bbe2d73a47))
- docs(Dialog): map figma connect to Header/Footer ([ba95cd9915883c31ab0678909425c499c02cf099](https://github.com/narmi/design_system/commit/ba95cd9915883c31ab0678909425c499c02cf099))
- docs: update comment ([94f42804dc345a03fe886b288a2ff2aa7ec29aee](https://github.com/narmi/design_system/commit/94f42804dc345a03fe886b288a2ff2aa7ec29aee))
- feat(AccordionSet): add AccordionSet component ([dd323be79d1cd25515a86da7c8db4a7bad725dbc](https://github.com/narmi/design_system/commit/dd323be79d1cd25515a86da7c8db4a7bad725dbc))
- feat: add aria-labelledby to accordion region using same useId result ([a8887c7169341adeb571ff842b37a95174dd8517](https://github.com/narmi/design_system/commit/a8887c7169341adeb571ff842b37a95174dd8517))
- feat(Accordion): add single accordion component ([6d65e36451158e305e2dfa337985f54737d341b4](https://github.com/narmi/design_system/commit/6d65e36451158e305e2dfa337985f54737d341b4))

## 4.49.0 (2025-12-04)

- chore(ci): cache npm run build and reuse it for Chromatic PR checks ([b5b7b396ba0df9914ef8a92b3a723116f2d85b8a](https://github.com/narmi/design_system/commit/b5b7b396ba0df9914ef8a92b3a723116f2d85b8a))
- docs(Chip): add figma connect ([a28bfc22f0963899cf6e4f3a1d27e2d7052d4252](https://github.com/narmi/design_system/commit/a28bfc22f0963899cf6e4f3a1d27e2d7052d4252))
- feat(Chip): add hasBorder prop ([6ee319424c4acfb1f3ca04b6e9dee687a290b6f6](https://github.com/narmi/design_system/commit/6ee319424c4acfb1f3ca04b6e9dee687a290b6f6))

## <small>4.48.1 (2025-12-03)</small>

- fix(iconButton): corrects argType prop name to match component props ([3a6d257ea323f520dba3c0bda99a5ed635d0bbe4](https://github.com/narmi/design_system/commit/3a6d257ea323f520dba3c0bda99a5ed635d0bbe4))

## 4.48.0 (2025-11-25)

- build(deps-dev): bump js-yaml from 3.14.1 to 3.14.2 ([b54482a86d2fafeb4cc6893905ad201502bc9a95](https://github.com/narmi/design_system/commit/b54482a86d2fafeb4cc6893905ad201502bc9a95))
- chore: update figma instance name for icon ([75696aba95b40ca65acc76e9ecee87aa3ef47289](https://github.com/narmi/design_system/commit/75696aba95b40ca65acc76e9ecee87aa3ef47289))
- docs(Alert): add figma code connect ([a367f71584cac20d309d58d3d01da159e1043961](https://github.com/narmi/design_system/commit/a367f71584cac20d309d58d3d01da159e1043961))
- docs(Checkbox): add figma connect ([05473b3574c2b67e9decfd6a1cffa7c33041415c](https://github.com/narmi/design_system/commit/05473b3574c2b67e9decfd6a1cffa7c33041415c))
- docs(Checkbox): add figma connect ([13caf04fce496091e9721b7a2e68392ffa700227](https://github.com/narmi/design_system/commit/13caf04fce496091e9721b7a2e68392ffa700227))
- docs(Avatar): create code connect docfile ([b72cccb8862e759de0b00a6be672046c371497e1](https://github.com/narmi/design_system/commit/b72cccb8862e759de0b00a6be672046c371497e1))
- feat(Button): ensure click originator is root anchor or button ([a5f663e9934e561b28c4cd87867e5c69152da712](https://github.com/narmi/design_system/commit/a5f663e9934e561b28c4cd87867e5c69152da712))

## <small>4.47.1 (2025-11-21)</small>

- chore: update linting ignores ([92bc935e4869db8ebc8304a08743890b49a364f9](https://github.com/narmi/design_system/commit/92bc935e4869db8ebc8304a08743890b49a364f9))
- docs(figma): add code connect setup for button ([60f2cd1406c818dec668c8f51fa0f668561c7284](https://github.com/narmi/design_system/commit/60f2cd1406c818dec668c8f51fa0f668561c7284))
- fix(SeparatorList): filter out null and undefined items ([f77b7db136bd615f445c357ae6ddeacae29b7f3b](https://github.com/narmi/design_system/commit/f77b7db136bd615f445c357ae6ddeacae29b7f3b))

## 4.47.0 (2025-11-18)

- chore(figma): add unused beta workflow with manual trigger ([4b88fb5495567c4fe5edd5ff9b3fba09b618126e](https://github.com/narmi/design_system/commit/4b88fb5495567c4fe5edd5ff9b3fba09b618126e))
- chore: update readme ([141c0bca08d0f84b95f28d17364cfab1d95fd4ea](https://github.com/narmi/design_system/commit/141c0bca08d0f84b95f28d17364cfab1d95fd4ea))
- chore: use env in debug action ([c80ad02930082697c9cf2939ee635a21f52b54b6](https://github.com/narmi/design_system/commit/c80ad02930082697c9cf2939ee635a21f52b54b6))
- chore: use SHA to pin gh actions ([2d2f95c17c5408c1d3b06c4774f62dd11421aabf](https://github.com/narmi/design_system/commit/2d2f95c17c5408c1d3b06c4774f62dd11421aabf))
- feat(Alert): add primary kind ([c5f541677fa1f388e826f1c6ef9f158ec7258a01](https://github.com/narmi/design_system/commit/c5f541677fa1f388e826f1c6ef9f158ec7258a01))

## <small>4.46.5 (2025-11-10)</small>

- fix(MultiSelect): fix missing dropdown border ([dd5b8f03396f9671d08760feb5b6c431a4594a41](https://github.com/narmi/design_system/commit/dd5b8f03396f9671d08760feb5b6c431a4594a41))
- fix(build): strip propTypes as expeceted from webpack build ([1af1dcff8848ae685b218fe769fac7e370889ec9](https://github.com/narmi/design_system/commit/1af1dcff8848ae685b218fe769fac7e370889ec9))

## <small>4.46.3 (2025-11-04)</small> [DEPRECATED]

- fix: font paths ([cb720236fd928d3cca8efbe957e5c904d7677969](https://github.com/narmi/design_system/commit/cb720236fd928d3cca8efbe957e5c904d7677969))

## <small>4.46.2 (2025-11-04)</small> [DEPRECATED]

- chore: rename script ([bc0b6845bd660315e5fe5648462d512387324368](https://github.com/narmi/design_system/commit/bc0b6845bd660315e5fe5648462d512387324368))
- chore: update changlog ([3907c7d7641d5dd82870b7dac67fc3bc3cde8c9e](https://github.com/narmi/design_system/commit/3907c7d7641d5dd82870b7dac67fc3bc3cde8c9e))
- fix(build): ensure fonts dir ends up in dist ([83fbbb5b8e5afbfe5906f74bed747c7966ffdb61](https://github.com/narmi/design_system/commit/83fbbb5b8e5afbfe5906f74bed747c7966ffdb61))

## <small>4.46.1 (2025-11-04)</small> [DEPRECATED]

Deprecated due to a missing asset in the published `dist`, `dist/fonts/`.

- build(deps-dev): bump @babel/cli from 7.27.2 to 7.28.3 ([1c8fd7033636f0b8ac4c3426522205a69d235185](https://github.com/narmi/design_system/commit/1c8fd7033636f0b8ac4c3426522205a69d235185))
- build(deps-dev): bump @babel/core from 7.28.0 to 7.28.4 ([ff541380c769fe0ffd10cd4f021b731d1465f2f2](https://github.com/narmi/design_system/commit/ff541380c769fe0ffd10cd4f021b731d1465f2f2))
- build(deps-dev): bump @storybook/addon-docs from 9.1.13 to 9.1.15 ([e633432e696e5eae484b1adca1f944f8b165510b](https://github.com/narmi/design_system/commit/e633432e696e5eae484b1adca1f944f8b165510b))
- build(deps): bump actions/setup-node from 4.4.0 to 5.0.0 ([600b3a9cb25f8d8ad4f30680b61af7ef0bc17f84](https://github.com/narmi/design_system/commit/600b3a9cb25f8d8ad4f30680b61af7ef0bc17f84))
- build(deps): bump actions/stale from 10.0.0 to 10.1.0 ([1d8251ae21dfdb4f623243a30020fae496af8a21](https://github.com/narmi/design_system/commit/1d8251ae21dfdb4f623243a30020fae496af8a21))
- build(deps): bump chromaui/action from 13.1.4 to 13.2.1 ([5c87e62ac99e7db12b90947b89c951ed8070533c](https://github.com/narmi/design_system/commit/5c87e62ac99e7db12b90947b89c951ed8070533c))
- build(deps-dev): bump core-js from 3.44.0 to 3.46.0 ([9553d537b5c5a76230968247afec47e3a37b6494](https://github.com/narmi/design_system/commit/9553d537b5c5a76230968247afec47e3a37b6494))
- build(deps-dev): bump jest and @types/jest ([f66b4297cbea71a35029a0a68159f908788fc59f](https://github.com/narmi/design_system/commit/f66b4297cbea71a35029a0a68159f908788fc59f))
- build: switch production build to vite ([d9181e44b17bb0e8d6578d7c88e90f618704071f](https://github.com/narmi/design_system/commit/d9181e44b17bb0e8d6578d7c88e90f618704071f))
- build: use vite ([6ce9698da44c955d039c3fc356423f242ce78877](https://github.com/narmi/design_system/commit/6ce9698da44c955d039c3fc356423f242ce78877))
- chore: checkpoint - all stories working w/vite ([7beaaf24646f66c32a229481d67644cf38b3eae5](https://github.com/narmi/design_system/commit/7beaaf24646f66c32a229481d67644cf38b3eae5))
- chore: fix layout stories ([42ed3f514b753f692c85c2955c4a6e0a56460d02](https://github.com/narmi/design_system/commit/42ed3f514b753f692c85c2955c4a6e0a56460d02))
- chore: fix tokens manifest esm config ([e984150b05e2fd9ff9fe4b19fdb3154ff3558af1](https://github.com/narmi/design_system/commit/e984150b05e2fd9ff9fe4b19fdb3154ff3558af1))
- chore: rm chromatic plugin ([55e9632808cfe3c848eca6171afe3f2e871461b0](https://github.com/narmi/design_system/commit/55e9632808cfe3c848eca6171afe3f2e871461b0))
- chore: set up esm exports for tokens in storybook ([483cc82649b59f2745acbd06541cb8ba4dcb1a79](https://github.com/narmi/design_system/commit/483cc82649b59f2745acbd06541cb8ba4dcb1a79))
- chore: simplify watch ([402998d65af3bcf5f3344c446753b8c6b4f1b7db](https://github.com/narmi/design_system/commit/402998d65af3bcf5f3344c446753b8c6b4f1b7db))
- chore: update package lockfile ([613dcd8e841a4c2b760186de2fec1d2f662074a6](https://github.com/narmi/design_system/commit/613dcd8e841a4c2b760186de2fec1d2f662074a6))
- chore: wip scss config ([c03c231ba61138f76888073fce569e5760252899](https://github.com/narmi/design_system/commit/c03c231ba61138f76888073fce569e5760252899))
- docs: fix token docs for esm ([a1b12b47708f40ff4647f67193771006f06c1a20](https://github.com/narmi/design_system/commit/a1b12b47708f40ff4647f67193771006f06c1a20))
- fix(useDropdownLayer): update fallback positioning strategy ([2500fbcc56cad73cd9ad104585ae0e9b7a6cc25a](https://github.com/narmi/design_system/commit/2500fbcc56cad73cd9ad104585ae0e9b7a6cc25a))

## 4.46.0 (2025-10-24)

- chore: devDep order ([2502d4c5b248a92dba69f06e0de2ac9e980fef1c](https://github.com/narmi/design_system/commit/2502d4c5b248a92dba69f06e0de2ac9e980fef1c))
- chore(release): rm scrict commit filtering from log writer ([8fcd4b3d572cc1b92562363c9d24a23545b089fb](https://github.com/narmi/design_system/commit/8fcd4b3d572cc1b92562363c9d24a23545b089fb))
- chore: update storybook via npx script ([a6aa0b544975e6d19e31bbc33ce4e837c5f30844](https://github.com/narmi/design_system/commit/a6aa0b544975e6d19e31bbc33ce4e837c5f30844))
- chore: use sand instead of adding new alias ([1c8ddd919be8c03969fc307fc51acb42fdb4c4b4](https://github.com/narmi/design_system/commit/1c8ddd919be8c03969fc307fc51acb42fdb4c4b4))
- docs: add keys to all maps in stories ([ee4aaea76513235aeda156251d71744d07ce8ff1](https://github.com/narmi/design_system/commit/ee4aaea76513235aeda156251d71744d07ce8ff1))
- docs: fix fonts story ([5b7fe5a04affaf3ed06aeeb181af50071aba3d5f](https://github.com/narmi/design_system/commit/5b7fe5a04affaf3ed06aeeb181af50071aba3d5f))
- docs: fix icons story for v9 ([936087914b577b42bc092b26360b63e0857eb971](https://github.com/narmi/design_system/commit/936087914b577b42bc092b26360b63e0857eb971))

## 4.45.0 (2025-10-16)

- fix(release): update release process ([7831ea4ff74761e32e47bf5512a27664495bf198](https://github.com/narmi/design_system/commit/7831ea4ff74761e32e47bf5512a27664495bf198))

## <small>4.44.1 (2025-10-09)</small>

- fix(Select): `ClearingSelctionWithAction` -> `ClearingSelectionWithAction` (#1881) ([e9b97c4ca6cbc8fdec5a5cb1a335d32582ba8fbf](https://github.com/narmi/design_system/commit/e9b97c4ca6cbc8fdec5a5cb1a335d32582ba8fbf)), closes [#1881](https://github.com/narmi/design_system/issues/1881)

## 4.44.0 (2025-10-06)

- feat(Combobox): allow clearing selection on action ([c92bfd514bb98b6cb43520d01cf5b074ffb53e42](https://github.com/narmi/design_system/commit/c92bfd514bb98b6cb43520d01cf5b074ffb53e42))

## 4.43.0 (2025-10-02)

- feat(Radio): support rating kind ([b22a6d9b2c779fbbb9879c21c7d6056348a74130](https://github.com/narmi/design_system/commit/b22a6d9b2c779fbbb9879c21c7d6056348a74130))

## 4.42.0 (2025-10-02)

- feat(Radio): support all style variants on single radio ([91fea8727d63373e73f7382a03afb184521a982b](https://github.com/narmi/design_system/commit/91fea8727d63373e73f7382a03afb184521a982b))

## <small>4.41.2 (2025-09-30)</small>

- fix(Table.Row): Add border radius to `only-of-type` rows (#1876) ([d6b4969a25dafd0db6f535426891fc5c5bd4bdcc](https://github.com/narmi/design_system/commit/d6b4969a25dafd0db6f535426891fc5c5bd4bdcc)), closes [#1876](https://github.com/narmi/design_system/issues/1876)

## <small>4.41.1 (2025-09-24)</small>

- fix(useDropdownLayer): include zindex in positioning ([e0adf2adf288d23c36ec38058438112ce72ad271](https://github.com/narmi/design_system/commit/e0adf2adf288d23c36ec38058438112ce72ad271))

## 4.41.0 (2025-09-23)

- feat(Pagination): use sliding window behavior ([1922d2d859da33944357f7bc153ae501e251caf1](https://github.com/narmi/design_system/commit/1922d2d859da33944357f7bc153ae501e251caf1))
- fix(MenuButton): limit height of popover to 60vh ([0a110a63125e4c8cee97543ab9fa9f509e605aeb](https://github.com/narmi/design_system/commit/0a110a63125e4c8cee97543ab9fa9f509e605aeb))
- fix(Pagination): show all pages when 6 total ([fadf944fde3468011c7fca60d58f3103afab3996](https://github.com/narmi/design_system/commit/fadf944fde3468011c7fca60d58f3103afab3996))
- perf(Pagination): memoize visible page window calculation ([d88cc2d12d76a982b5786907d25f8ed545bf471f](https://github.com/narmi/design_system/commit/d88cc2d12d76a982b5786907d25f8ed545bf471f))

## 4.40.0 (2025-09-05)

- feat(Dialog): adapt to all viewport orientations ([cf4c2d8ed494313ead515408095bb2f1f4ab4487](https://github.com/narmi/design_system/commit/cf4c2d8ed494313ead515408095bb2f1f4ab4487))

## <small>4.39.1 (2025-09-04)</small>

- fix(MenuButton): limit height of popover to 60vh ([ff0dfaef4bd294c2c458984c63113d172894ead2](https://github.com/narmi/design_system/commit/ff0dfaef4bd294c2c458984c63113d172894ead2))

## 4.39.0 (2025-09-03)

- feat(Pagination): use sliding window behavior ([48c4f162239530074921f41c80b4ed41f283ce60](https://github.com/narmi/design_system/commit/48c4f162239530074921f41c80b4ed41f283ce60))
- fix(Pagination): show all pages when 6 total ([7d93ddf331b8548e6ddbb8cc572bbedb4f00742d](https://github.com/narmi/design_system/commit/7d93ddf331b8548e6ddbb8cc572bbedb4f00742d))
- perf(Pagination): memoize visible page window calculation ([d7096adf096e1240ef946e1e743975b696d79925](https://github.com/narmi/design_system/commit/d7096adf096e1240ef946e1e743975b696d79925))

## <small>4.38.1 (2025-09-02)</small>

- fix(TableAutocomplete): allow input to grow to parent width ([15fe95c76a469fa76245924f2c0b51b048fa9b29](https://github.com/narmi/design_system/commit/15fe95c76a469fa76245924f2c0b51b048fa9b29))

## 4.38.0 (2025-08-21)

- feat(TableInput): add maxLength prop with char counter ([537cbf9f279419c000b18974ced987e9d7a56618](https://github.com/narmi/design_system/commit/537cbf9f279419c000b18974ced987e9d7a56618))

## 4.37.0 (2025-08-21)

- feat(TextAutocomplete): add custom filtering prop ([1d9e93a9f3bb938faea331c21f80217fc03128d7](https://github.com/narmi/design_system/commit/1d9e93a9f3bb938faea331c21f80217fc03128d7))

## <small>4.36.5 (2025-08-20)</small>

- fix(TableInput): add hover state ([c9cdb1ffdb1fa3151147efba6e37973151fc77c3](https://github.com/narmi/design_system/commit/c9cdb1ffdb1fa3151147efba6e37973151fc77c3))

## <small>4.36.4 (2025-08-20)</small>

- fix(Button): prevent small buttons from scaling on mobile ([994efd2ca1ed615c869e6f2d86b785d1205cfda5](https://github.com/narmi/design_system/commit/994efd2ca1ed615c869e6f2d86b785d1205cfda5))

## <small>4.36.3 (2025-08-15)</small>

- fix(Table): make L layout config inclusive of XL bp ([33c51f8235ed7f537890f9e0afef289c9d128b36](https://github.com/narmi/design_system/commit/33c51f8235ed7f537890f9e0afef289c9d128b36))

## <small>4.36.2 (2025-08-15)</small>

- fix(Snackbar): change children type to React.ReactNode ([867c342c5422223e6481243f836bdc3b731c8826](https://github.com/narmi/design_system/commit/867c342c5422223e6481243f836bdc3b731c8826))

## <small>4.36.1 (2025-08-14)</small>

- fix: export table input components ([2b487284f7e52547efe5a8bb9d5b6c51d17e62b8](https://github.com/narmi/design_system/commit/2b487284f7e52547efe5a8bb9d5b6c51d17e62b8))

## 4.36.0 (2025-08-14)

- feat(TableDateInput): add date input for table cells ([fda224c93260d65783df805df9b533726c9291d3](https://github.com/narmi/design_system/commit/fda224c93260d65783df805df9b533726c9291d3))
- feat(DateInput): take render fn for input element ([a51855f526dda56728c441963622283a95540e06](https://github.com/narmi/design_system/commit/a51855f526dda56728c441963622283a95540e06))

## 4.35.0 (2025-08-14)

- feat(TableAutocomplete): add autocomplete input for tables ([c210bdec525a309862b8a9ac033273bb30f78481](https://github.com/narmi/design_system/commit/c210bdec525a309862b8a9ac033273bb30f78481))

## 4.34.0 (2025-08-13)

- feat(TableInput): add TableInput component for editable cells ([aacb03070c8ef5ce5d1fb3b47d6c1af414f5d537](https://github.com/narmi/design_system/commit/aacb03070c8ef5ce5d1fb3b47d6c1af414f5d537))

## <small>4.33.3 (2025-08-06)</small>

- fix(CollapsibleCard): prevent collapse on content clicks ([522198e](https://github.com/narmi/design_system/commit/522198e))

## <small>4.33.2 (2025-08-06)</small> [Deprecated]

- fix(DateInput): Ignore globally set `input` CSS rules for `portalDisabled` `<DateInput/>` components ([c17839a](https://github.com/narmi/design_system/commit/c17839a)), closes [#1813](https://github.com/narmi/design_system/issues/1813)

## <small>4.33.1 (2025-08-05)</small> [Deprecated]

- fix(DropdownTrigger): prevent width overflow by allowing value to wrap ([0c80ad7](https://github.com/narmi/design_system/commit/0c80ad7))

## 4.33.0 (2025-07-17) [Deprecated]

- Merge pull request #1771 from narmi/elliot/use-searchvalue-autocompletemodal ([e07abf0](https://github.com/narmi/design_system/commit/e07abf0)), closes [#1771](https://github.com/narmi/design_system/issues/1771)
- feat(AutocompleteModal): allow use of searchValue prop for filtering items ([d2ae373](https://github.com/narmi/design_system/commit/d2ae373))

## 4.32.0 (2025-07-15) [Deprecated]

- feat(Table): add Table layout component ([7ee76c9](https://github.com/narmi/design_system/commit/7ee76c9))

## 4.31.0 (2025-07-15) [Deprecated]

- feat(TimelineEvent): add support for custom node rendering ([0e157dc](https://github.com/narmi/design_system/commit/0e157dc))

## <small>4.30.1 (2025-07-15)</small> [Deprecated]

- fix(CollapsibleCard): use auto height for closed card when using renderTitle ([4c2ef10](https://github.com/narmi/design_system/commit/4c2ef10))

## 4.30.0 (2025-07-15)

- refactor(Table): update Table with improved useBreakpoints hook ([a5a5e77](https://github.com/narmi/design_system/commit/a5a5e77))
- feat(useBreakpoints): add largestSatisfiedBreakpoint to return ([db429a2](https://github.com/narmi/design_system/commit/db429a2))

## [4.29.0](https://github.com/narmi/design_system/compare/v4.28.1...v4.29.0) (2025-07-09)

### Features

- **icons:** add hourglass icon ([acaf5da](https://github.com/narmi/design_system/commit/acaf5daf394bd45b0e0f17f5f48e3d1e086cf14a))

### [4.28.1](https://github.com/narmi/design_system/compare/v4.28.0...v4.28.1) (2025-07-09)

### Bug Fixes

- **SeparatorList:** align pseudo elements with fixed height items ([08444e2](https://github.com/narmi/design_system/commit/08444e27b964259c77b0cdc88c2f064624f47205))

## [4.28.0](https://github.com/narmi/design_system/compare/v4.27.0...v4.28.0) (2025-07-01)

### Features

- **ContentCard:** add disabled prop ([c4f2189](https://github.com/narmi/design_system/commit/c4f2189677597adca3d5e408be5aeb4439e34e57))
- **MenuButton:** support footer item in MenuButton ([8d3af1e](https://github.com/narmi/design_system/commit/8d3af1e6f4f127c1e893c7f09a87b3ff8b57f070))
- **MultiSelect:** add getTypeaheadString prop ([194e7b6](https://github.com/narmi/design_system/commit/194e7b69866a9a12dd3898b52524cbbf9ae29e22))

### Bug Fixes

- **Combobox:** return empty string to onChange handler if no selectedItem ([accd397](https://github.com/narmi/design_system/commit/accd397de7e9aed88e23241679b9db8fc67212c3))
- **Dialog:** Address deprecated react findDOMNode issue ([cd313b5](https://github.com/narmi/design_system/commit/cd313b5ec312466a0a4d9826c981e396c78a6227))
- **MenuButton:** update spacing ([876c9e5](https://github.com/narmi/design_system/commit/876c9e595e437c13638ff5f8059c47488ffb127b))
- **MultiSelect:** allow using Enter to add tokens ([858adbf](https://github.com/narmi/design_system/commit/858adbf6131cd26f53356ceada6dae7ab0c8c065))

## [4.27.0](https://github.com/narmi/design_system/compare/v4.26.2...v4.27.0) (2025-06-13)

### Features

- **Chip:** add Chip component ([4cfb42a](https://github.com/narmi/design_system/commit/4cfb42a01b5b020e7d11e6e7fbdd5098dc18ad29))
- **Count:** add Count component ([3758ba7](https://github.com/narmi/design_system/commit/3758ba7ddeea670c82bf2c84c8b4af27b6dae979))

### [4.26.2](https://github.com/narmi/design_system/compare/v4.26.1...v4.26.2) (2025-06-04)

### Bug Fixes

- **Row:** rm outdated item hight fix for IE ([361c2b8](https://github.com/narmi/design_system/commit/361c2b85a45d1da523922ccae359224ae453dbd9))

## [4.26.0](https://github.com/narmi/design_system/compare/v4.25.0...v4.26.0) (2025-06-01)

### Features

- **deps:** support react 19 consumers ([42e55f4](https://github.com/narmi/design_system/commit/42e55f4d8ef0c62c1de742a8bdacbc26974e5085))

## [4.25.0](https://github.com/narmi/design_system/compare/v4.24.1...v4.25.0) (2025-05-23)

### Features

- **chromatic:** add storybook integration for ui tests ([1cc875f](https://github.com/narmi/design_system/commit/1cc875f80b9904a5760778199739c2287cbf65c1))

### [4.24.1](https://github.com/narmi/design_system/compare/v4.24.0...v4.24.1) (2025-05-19)

### Bug Fixes

- linting cleanup ([278de70](https://github.com/narmi/design_system/commit/278de70d188c41cabf2cf2d4c618fa4fe60d3bdf))

## [4.24.0](https://github.com/narmi/design_system/compare/v4.23.2...v4.24.0) (2025-05-16)

### Features

- **Row:** support for prop ([671daed](https://github.com/narmi/design_system/commit/671daed956df0494e6ee95f6e9b58ba9864a13cb))

### [4.23.2](https://github.com/narmi/design_system/compare/v4.23.1...v4.23.2) (2025-05-14)

### Bug Fixes

- **icons:** update TS types for icons ([8f58a71](https://github.com/narmi/design_system/commit/8f58a71b3256b8f2d649804e9a9317a0abe744b8))

### [4.23.1](https://github.com/narmi/design_system/compare/v4.23.0...v4.23.1) (2025-05-12)

### Bug Fixes

- **Button:** consistently align 'menu' variant ([67a64d9](https://github.com/narmi/design_system/commit/67a64d9f6e6c5eca849bd45c812cd550491dea80))

## [4.23.0](https://github.com/narmi/design_system/compare/v4.22.0...v4.23.0) (2025-05-12)

### Features

- **icons:** add Filter-3 icon ([262f5b6](https://github.com/narmi/design_system/commit/262f5b64cf5af2ef934041d02e151aea67eee837))

## [4.22.0](https://github.com/narmi/design_system/compare/v4.21.0...v4.22.0) (2025-05-09)

### Features

- **Avatar:** add 'tonal' style variant ([cd36b58](https://github.com/narmi/design_system/commit/cd36b589b74016104d1e884fd6f698054fc788f2))

## [4.21.0](https://github.com/narmi/design_system/compare/v4.20.1...v4.21.0) (2025-05-08)

### Features

- **colors:** add amethyst, aka AI purple ([d66ce45](https://github.com/narmi/design_system/commit/d66ce451f60acad11d82eef1c5da16a6bd36d1db))

### [4.20.1](https://github.com/narmi/design_system/compare/v4.20.0...v4.20.1) (2025-05-08)

### Bug Fixes

- **AutocompleteModal:** rerender list when children change ([073a397](https://github.com/narmi/design_system/commit/073a397d7aa952e69f170094819962082ded4efb))

## [4.20.0](https://github.com/narmi/design_system/compare/v4.19.2...v4.20.0) (2025-05-08)

### Features

- **icons:** add Sparkle icon ([d19c5fb](https://github.com/narmi/design_system/commit/d19c5fbca8784d0d8c6118819b68194ad08e3cf3))

### [4.19.2](https://github.com/narmi/design_system/compare/v4.19.1...v4.19.2) (2025-05-06)

### Bug Fixes

- **MenuButton:** allow menu toggling ([b75f200](https://github.com/narmi/design_system/commit/b75f20033f49ba5ea90968fa32fae564fc8d6c1e))

### [4.19.1](https://github.com/narmi/design_system/compare/v4.19.0...v4.19.1) (2025-04-30)

### Bug Fixes

- **Button:** allow overflow in plain and negative buttons ([24d3ba2](https://github.com/narmi/design_system/commit/24d3ba2e5756ea820c1b07a6255eb05fa1eae10a))
- **Button:** allow overflow on 'menu' buttons ([48b8ae6](https://github.com/narmi/design_system/commit/48b8ae642962936a3bfd5ee1b2fd8fdfcf7c109f))

## [4.19.0](https://github.com/narmi/design_system/compare/v4.18.12...v4.19.0) (2025-04-30)

### Features

- **ContentCard:** add error prop ([df1dc99](https://github.com/narmi/design_system/commit/df1dc995ae1704166ca7a658fb79a70989deb52d))

### [4.18.12](https://github.com/narmi/design_system/compare/v4.18.11...v4.18.12) (2025-04-30)

### Bug Fixes

- **Button:** remove extra negative button spacing ([71a48ba](https://github.com/narmi/design_system/commit/71a48bad2e831da3a4ee0524c802e06bd8056926))

### [4.18.11](https://github.com/narmi/design_system/compare/v4.18.10...v4.18.11) (2025-04-29)

### Bug Fixes

- **combobox:** do not infinitely re-render when input is cleared ([5305101](https://github.com/narmi/design_system/commit/5305101176d4de8e1a7bd6044dd9578442646b09))

### [4.18.10](https://github.com/narmi/design_system/compare/v4.18.9...v4.18.10) (2025-04-28)

### Bug Fixes

- **Dropdowntrigger:** On firefox the label block the dropdown trigger ([f127567](https://github.com/narmi/design_system/commit/f127567c94c581b9887b85a3dc2eff51b215b550))

### [4.18.9](https://github.com/narmi/design_system/compare/v4.18.8...v4.18.9) (2025-04-25)

### Bug Fixes

- **SplitButton:** make props with deaults optional ([5f8d649](https://github.com/narmi/design_system/commit/5f8d649539b6e353f8111132b062f76f490f4d19))

### [4.18.8](https://github.com/narmi/design_system/compare/v4.18.7...v4.18.8) (2025-04-24)

### Bug Fixes

- **radio-buttons:** add missing row-start kind ([8bd39b6](https://github.com/narmi/design_system/commit/8bd39b6a92a5492e0c84a3030b15d571d6f9f8c6))

### [4.18.7](https://github.com/narmi/design_system/compare/v4.18.6...v4.18.7) (2025-04-24)

### Bug Fixes

- **Button:** flow plain variant as text ([0586aa7](https://github.com/narmi/design_system/commit/0586aa781bf70c8dd83b3a224932e03f508be4d4))

### [4.18.6](https://github.com/narmi/design_system/compare/v4.18.5...v4.18.6) (2025-04-24)

### Bug Fixes

- **Combobox:** minimize selector upon selection ([e055539](https://github.com/narmi/design_system/commit/e0555393d65f0abc88df733c3d3d653edfdf3d48))

### [4.18.5](https://github.com/narmi/design_system/compare/v4.18.4...v4.18.5) (2025-04-24)

### Bug Fixes

- **Button:** menu buttons had gotten extra padding ([c509f7c](https://github.com/narmi/design_system/commit/c509f7cf9161079027192e5fabc9786d3b4265d7))

### [4.18.4](https://github.com/narmi/design_system/compare/v4.18.3...v4.18.4) (2025-04-23)

### Bug Fixes

- **SplitButton:** export SplitButton ([aae653b](https://github.com/narmi/design_system/commit/aae653bda1792474d9a0ccdd8dd8e904e11d2a46))

### [4.18.3](https://github.com/narmi/design_system/compare/v4.18.2...v4.18.3) (2025-04-21)

### Bug Fixes

- **Button:** style fixes for 'plain' kind ([765f50a](https://github.com/narmi/design_system/commit/765f50a556f7f61ba748f6e48b0467cfed386f65))

### [4.18.2](https://github.com/narmi/design_system/compare/v4.18.1...v4.18.2) (2025-04-18)

### Bug Fixes

- **Drawer:** enable focus trap; restore focus rings on mobile controls ([fb59071](https://github.com/narmi/design_system/commit/fb5907159746018c6d8fb62d30331e68c4d699f2))

### [4.18.1](https://github.com/narmi/design_system/compare/v4.18.0...v4.18.1) (2025-04-17)

### Bug Fixes

- **Combobox,Select:** force a rerender when children change ([6df1798](https://github.com/narmi/design_system/commit/6df17983130ccd78a3a4e763283888b90b7044e5))

## [4.18.0](https://github.com/narmi/design_system/compare/v4.17.0...v4.18.0) (2025-04-16)

### Features

- **SplitButton:** add `SplitButton` component ([54812a7](https://github.com/narmi/design_system/commit/54812a7d295825ea7eef36aeaf64c267d6c451db))

### Bug Fixes

- address bad merge in button scss ([3115452](https://github.com/narmi/design_system/commit/31154529bb538df006c72b26eed90a5b8864059f))

## [4.17.0](https://github.com/narmi/design_system/compare/v4.16.0...v4.17.0) (2025-04-10)

### Features

- **Spinner:** export Spinner ([f33f873](https://github.com/narmi/design_system/commit/f33f8734971c445b76471ee989501b8dd1379898))

### Bug Fixes

- **Button:** fix scss import ([41c616b](https://github.com/narmi/design_system/commit/41c616b5b07b0aa9d8103b59ebeba37067af3ceb))
- **index:** fix import ([722ee60](https://github.com/narmi/design_system/commit/722ee6016277e85490f32881e7efc4f9e570b76e))

## [4.16.0](https://github.com/narmi/design_system/compare/v4.15.0...v4.16.0) (2025-04-08)

### Features

- **tokens:** update 'system' colors for improved contrast ([0960746](https://github.com/narmi/design_system/commit/096074606a23f4515304eb0d1b0059063b5f365f))

## [4.15.0](https://github.com/narmi/design_system/compare/v4.14.2...v4.15.0) (2025-04-07)

### Features

- **MenuButton:** add positioning api from Popover ([357e48e](https://github.com/narmi/design_system/commit/357e48ec323817ab945ceae45c25ccaf7a49cfe2))

### [4.14.2](https://github.com/narmi/design_system/compare/v4.14.1...v4.14.2) (2025-04-04)

### Bug Fixes

- **Combobox:** persist selection when users select an action ([dbff0d8](https://github.com/narmi/design_system/commit/dbff0d8178779a2ef88479285e5a49d361bdfe70))

### [4.14.1](https://github.com/narmi/design_system/compare/v4.14.0...v4.14.1) (2025-04-03)

### Bug Fixes

- **Combobox:** ensure selecting actions does not change selectedItem ([1b7df35](https://github.com/narmi/design_system/commit/1b7df35c73e8bcf2a07f47c2a3522f163521a302))

## [4.14.0](https://github.com/narmi/design_system/compare/v4.13.1...v4.14.0) (2025-04-03)

### Features

- **Popover,MenuButton:** add renderTrigger render props ([603b2f6](https://github.com/narmi/design_system/commit/603b2f696fa3c46e71f45d8142452cf0b5d48a8d))

### [4.13.1](https://github.com/narmi/design_system/compare/v4.13.0...v4.13.1) (2025-03-28)

### Bug Fixes

- **MultiSelect:** Fix infinite loop due to non-memoized dependency for controlled components ([e488868](https://github.com/narmi/design_system/commit/e48886835b2c1b430b449f26e27c44604c42ae1d))

## [4.13.0](https://github.com/narmi/design_system/compare/v4.12.1...v4.13.0) (2025-03-27)

### Features

- **MultiSelect:** Adds the new customizable summary mode and clear all button ([1cca51f](https://github.com/narmi/design_system/commit/1cca51f65f9b181b4e1c4e475de838918de95130))
- **MultiSelect:** Now uses an optional summaryFormatter prop that will default to rendering tokens ([2678424](https://github.com/narmi/design_system/commit/2678424269243b07aed895dcb7473ce2be047137))

### Bug Fixes

- **MultiSelect:** Update to use useMemo, change to gender neutral language, and add clearLabel prop ([cbabf5f](https://github.com/narmi/design_system/commit/cbabf5f295d30db2b513141c5c89f8dded73d09e))

### [4.12.1](https://github.com/narmi/design_system/compare/v4.12.0...v4.12.1) (2025-03-26)

### Bug Fixes

- **TextInput:** show char counter at 0 chars ([da8df87](https://github.com/narmi/design_system/commit/da8df87b1ef912e18b8a25516e694be8ee551c9b))

## [4.12.0](https://github.com/narmi/design_system/compare/v4.11.1...v4.12.0) (2025-03-26)

### Features

- **ProgressBar:** update component to match new design sizes and styles ([c78563e](https://github.com/narmi/design_system/commit/c78563e7ca569e2314745d804f9c53a4b2a8a55f))

### [4.11.1](https://github.com/narmi/design_system/compare/v4.11.0...v4.11.1) (2025-03-05)

### Bug Fixes

- **Combobox:** blur input when selecting actions ([45668d5](https://github.com/narmi/design_system/commit/45668d5fc6089d92ef863734c41c1f78b7de12b8))

## [4.11.0](https://github.com/narmi/design_system/compare/v4.10.7...v4.11.0) (2025-03-03)

### Features

- **Alert:** expose more padding sizes for Alert ([a2e9995](https://github.com/narmi/design_system/commit/a2e999573e01ec9da0339d20797423dcded5eb48))

### [4.10.7](https://github.com/narmi/design_system/compare/v4.10.6...v4.10.7) (2025-03-03)

### Bug Fixes

- use correct ProgressBar import ([ea40874](https://github.com/narmi/design_system/commit/ea408749e6320e3ec0c56bc0619ffb9c47e371c7))

### [4.10.6](https://github.com/narmi/design_system/compare/v4.10.5...v4.10.6) (2025-02-25)

### Bug Fixes

- **Dialog:** prevent focus trap el from blocking shim clicks ([3b0fcfd](https://github.com/narmi/design_system/commit/3b0fcfda9e597f4af0b56323def886fd234f97c7))

### [4.10.5](https://github.com/narmi/design_system/compare/v4.10.4...v4.10.5) (2025-02-25)

### Bug Fixes

- **useLayer:** render components using useLayer within portal div with id "outlet" ([e17fd80](https://github.com/narmi/design_system/commit/e17fd80077021465ba1b77ca57c6d1ab6418547d))

### [4.10.4](https://github.com/narmi/design_system/compare/v4.10.3...v4.10.4) (2025-02-21)

### Bug Fixes

- **Drawer,Dialog:** apply position and z-index on portal outlet ([b8c2acf](https://github.com/narmi/design_system/commit/b8c2acf6f86d3e6f3281154d774033e69d0c6316))

### [4.10.3](https://github.com/narmi/design_system/compare/v4.10.2...v4.10.3) (2025-02-21)

### Bug Fixes

- **drawer:** add a z-index and position ([a6d6205](https://github.com/narmi/design_system/commit/a6d6205d8001c88be19354b38d5f88aa69b70bd6))

### [4.10.2](https://github.com/narmi/design_system/compare/v4.10.1...v4.10.2) (2025-02-19)

### Bug Fixes

- **Button:** fix secondary background overflow ([11a4cb8](https://github.com/narmi/design_system/commit/11a4cb8c93dbd4e5256ea1342498de6060d15e97))

### [4.10.1](https://github.com/narmi/design_system/compare/v4.10.0...v4.10.1) (2025-02-19)

### Bug Fixes

- **Radios:** restore focus ring ([5d627d8](https://github.com/narmi/design_system/commit/5d627d8da55dc05749447015af5bdd311fda6503))

## [4.10.0](https://github.com/narmi/design_system/compare/v4.9.0...v4.10.0) (2025-02-12)

### Features

- **TruncatedAccount:** add option for inline rendering ([1f0650d](https://github.com/narmi/design_system/commit/1f0650d7089b87c99b97bf04a73b7fcbc0bff950))

## [4.9.0](https://github.com/narmi/design_system/compare/v4.8.1...v4.9.0) (2025-02-11)

### Features

- **MenuButton:** add endIcon ([7a344ba](https://github.com/narmi/design_system/commit/7a344ba522107d7816bd12e440e0bd36da113ccf))

### [4.8.1](https://github.com/narmi/design_system/compare/v4.8.0...v4.8.1) (2025-02-07)

### Bug Fixes

- **Dialog:** position shim relative to viewport instead of document ([8cc3b15](https://github.com/narmi/design_system/commit/8cc3b15e8a43b0b0f0d1fec8779a466d1c31d1b6))

## [4.8.0](https://github.com/narmi/design_system/compare/v4.7.0...v4.8.0) (2025-02-06)

### Features

- **Combobox:** add hint variant for heading items ([2f9ab17](https://github.com/narmi/design_system/commit/2f9ab1748cac687bac2bd81c13919510f483bd6b))

## [4.7.0](https://github.com/narmi/design_system/compare/v4.6.4...v4.7.0) (2025-02-05)

### Features

- **Alert:** add paddingSize prop to control padding ([7191af6](https://github.com/narmi/design_system/commit/7191af69824ab969c7856705298c2ea9c2b24545))

### [4.6.4](https://github.com/narmi/design_system/compare/v4.6.3...v4.6.4) (2025-01-31)

### Bug Fixes

- allow looser types for deprecated props ([d5eca11](https://github.com/narmi/design_system/commit/d5eca118df8d645e5e13040fae9cc933ce9d8126))

### [4.6.3](https://github.com/narmi/design_system/compare/v4.6.2...v4.6.3) (2025-01-29)

### Bug Fixes

- **Button:** make kind prop optional as it has a default val ([2385187](https://github.com/narmi/design_system/commit/238518779b630372822aa44e908b79e14ed2b8c1))

### [4.6.2](https://github.com/narmi/design_system/compare/v4.6.1...v4.6.2) (2025-01-28)

### Bug Fixes

- **Radio:** narrow scope of input selector ([9d8a530](https://github.com/narmi/design_system/commit/9d8a530d02591ad1b52c76eeb817bb895cba5942))

### [4.6.1](https://github.com/narmi/design_system/compare/v4.6.0...v4.6.1) (2025-01-28)

### Bug Fixes

- **Button:** remove console log ([e85275e](https://github.com/narmi/design_system/commit/e85275e52307b29227adb09bf459b728b8e2afa5))

## [4.6.0](https://github.com/narmi/design_system/compare/v4.5.3...v4.6.0) (2025-01-28)

### Features

- **Radio:** add single Radio component ([9a43094](https://github.com/narmi/design_system/commit/9a4309401cb3c9398f8e9c5243e0c194688079d5))

### [4.5.3](https://github.com/narmi/design_system/compare/v4.5.2...v4.5.3) (2025-01-13)

### Bug Fixes

- **Drawer:** improve controls accessibility ([dfffecf](https://github.com/narmi/design_system/commit/dfffecfd14f4d4e29102421e6b8c9f37dc3de5e5))

### [4.5.2](https://github.com/narmi/design_system/compare/v4.5.1...v4.5.2) (2025-01-08)

### Bug Fixes

- **AutocompleteModal:** make AutocompleteModal height adjust to small amount of items ([987ccee](https://github.com/narmi/design_system/commit/987ccee09fae8e478b4b7c0535f7b7886510ed33))

### [4.5.1](https://github.com/narmi/design_system/compare/v4.5.0...v4.5.1) (2025-01-08)

### Bug Fixes

- **Select:** increase cateogry header style specificity ([ba99432](https://github.com/narmi/design_system/commit/ba99432dfd3244e62e64f68bd431d2da4b2fc6f2))

## [4.5.0](https://github.com/narmi/design_system/compare/v4.4.0...v4.5.0) (2025-01-07)

### Features

- **RadioButtons:** add kind row-start to radio buttons ([658f738](https://github.com/narmi/design_system/commit/658f7382170fd5a753658557848053274d894e2b))

## [4.4.0](https://github.com/narmi/design_system/compare/v4.3.1...v4.4.0) (2025-01-06)

### Features

- **tokens:** add json dist for design tokens ([2424e7a](https://github.com/narmi/design_system/commit/2424e7a0f0f57f90eca0b9ad0dda6ffe5162af02))

### [4.3.1](https://github.com/narmi/design_system/compare/v4.3.0...v4.3.1) (2025-01-06)

### Bug Fixes

- **Select:** allow actions when using categories ([2a15223](https://github.com/narmi/design_system/commit/2a1522361b8c45765188add1a93f5d5218ae4f50))

## [4.3.0](https://github.com/narmi/design_system/compare/v4.2.1...v4.3.0) (2025-01-03)

### Features

- **Avatar:** add fallback user icon ([e000f13](https://github.com/narmi/design_system/commit/e000f13eb5bb0ff6afb7fe5e99df883ba244a4fd))

### [4.2.1](https://github.com/narmi/design_system/compare/v4.2.0...v4.2.1) (2025-01-03)

### Bug Fixes

- **Dialog:** prevent footer cutoff in ios safari ([70042f5](https://github.com/narmi/design_system/commit/70042f5a83476434688b4cf7cfd369334047f496))

## [4.2.0](https://github.com/narmi/design_system/compare/v4.1.4...v4.2.0) (2025-01-03)

### Features

- **Select:** allow flat categories; add label category kind ([c7267ca](https://github.com/narmi/design_system/commit/c7267caa3d277cef2f03d7318abac2e953c8ee61))

### Bug Fixes

- lint ([80223ed](https://github.com/narmi/design_system/commit/80223edc7acb16e27c953ffa4a58dfbb5ad93b0c))
- **Select:** use bold normal family for headings ([cc58b31](https://github.com/narmi/design_system/commit/cc58b31f638f9694ce3fcd17083335fbb5f0e025))

### [4.1.4](https://github.com/narmi/design_system/compare/v4.1.3...v4.1.4) (2025-01-02)

### Bug Fixes

- **Tabs:** only add aria attr when panels are present ([870b791](https://github.com/narmi/design_system/commit/870b791c51da468d35cd4ba15c1308c17869f82b))

### [4.1.3](https://github.com/narmi/design_system/compare/v4.1.2...v4.1.3) (2025-01-02)

### Bug Fixes

- **DateInput:** apply aria-label to alternate input element ([a41d427](https://github.com/narmi/design_system/commit/a41d4275193d87adfe9cc4e781afedd06287195e))

### [4.1.2](https://github.com/narmi/design_system/compare/v4.1.1...v4.1.2) (2024-12-31)

### Bug Fixes

- **TypeScript:** add a json.d.ts file to remove [@ts-expect-error](https://github.com/ts-expect-error) when importing JSON file ([63f16ba](https://github.com/narmi/design_system/commit/63f16ba54b6433fae944a2962f545164a7980788))

### [4.1.1](https://github.com/narmi/design_system/compare/v4.1.0...v4.1.1) (2024-12-30)

### Bug Fixes

- **TextInput:** add error data attr for e2e tests ([a3b99d4](https://github.com/narmi/design_system/commit/a3b99d463f78a598149879623b0acd3d9f7a8f5d))

## [4.1.0](https://github.com/narmi/design_system/compare/v4.0.1...v4.1.0) (2024-12-20)

### Features

- **Snackbar:** add snackbar table status/toolbar component ([f96b926](https://github.com/narmi/design_system/commit/f96b92626bdf39ef5551eab5734b3df31b452f96))

### [4.0.1](https://github.com/narmi/design_system/compare/v4.0.0...v4.0.1) (2024-12-18)

### Bug Fixes

- **DisabledShim:** ensure element fills 100% of parent ([284caee](https://github.com/narmi/design_system/commit/284caee894d4d2cd02659834fddcf19144e06f6b))

## [4.0.0](https://github.com/narmi/design_system/compare/v3.70.1...v4.0.0) (2024-12-18)

### ⚠ BREAKING CHANGES

Marked as a risky change, but should not require updates in consumers unless invalid props are used on `Row.Item`.

These props on `Row.Item` components will now throw a TS error if the consumer type checks.

- `alignItems`
- `justifyContent`

* **Row:** convert Row and Row.Item to TypeScript

### Code Refactoring

- **Row:** convert Row and Row.Item to TypeScript ([e8b8bd8](https://github.com/narmi/design_system/commit/e8b8bd81c5bbf4f53b31b0185ed992bf539d3cea))

### [3.70.1](https://github.com/narmi/design_system/compare/v3.70.0...v3.70.1) (2024-12-16)

### Bug Fixes

- **ContextMenu:** fix missing export for ContextMenu in index.js ([5c8feaa](https://github.com/narmi/design_system/commit/5c8feaaaf344a7abcfe85797d6d8f103f3a49bed))

## [3.70.0](https://github.com/narmi/design_system/compare/v3.69.3...v3.70.0) (2024-12-12)

### Features

- **ContextMenu:** add ContextMenu component ([f5deb19](https://github.com/narmi/design_system/commit/f5deb1907a4a0a91577970acca201be50f360cab))

### [3.69.3](https://github.com/narmi/design_system/compare/v3.69.2...v3.69.3) (2024-12-10)

### Bug Fixes

- **Select:** actions count as empty strings for typeahead ([000200a](https://github.com/narmi/design_system/commit/000200a9cea9445488871786794bcc3534cb11b6))

### [3.69.2](https://github.com/narmi/design_system/compare/v3.69.1...v3.69.2) (2024-12-04)

### Bug Fixes

- **RadioButtons:** ensure errors wrap to next line ([a63498c](https://github.com/narmi/design_system/commit/a63498c28ac5bd403302a3c388b69e7220cfec78))

### [3.69.1](https://github.com/narmi/design_system/compare/v3.69.0...v3.69.1) (2024-12-04)

### Bug Fixes

- **Tooltip:** improve a11y on trigger element ([1f057ab](https://github.com/narmi/design_system/commit/1f057ab4c645c1164e5b214be8f033781098f022))

## [3.69.0](https://github.com/narmi/design_system/compare/v3.68.1...v3.69.0) (2024-12-04)

### Features

- **ContentCard:** add 'button' and 'toggle' kinds ([c1f2fda](https://github.com/narmi/design_system/commit/c1f2fda3d9d8981fb3d461af62ae613dedf65ec9))

### [3.68.1](https://github.com/narmi/design_system/compare/v3.68.0...v3.68.1) (2024-12-03)

### Bug Fixes

- remove fill from feed, security icons ([0f599a2](https://github.com/narmi/design_system/commit/0f599a25b64316ed48056228cc16ebd4f91f58b0))

## [3.68.0](https://github.com/narmi/design_system/compare/v3.67.0...v3.68.0) (2024-12-02)

### Features

- **Drawer:** add footer prop for sticky footer ([ab56244](https://github.com/narmi/design_system/commit/ab562445e6d161b7d7284ff100cc94756b98831d))
- **Row:** add 'space-between' justification option ([7883794](https://github.com/narmi/design_system/commit/78837948f775e123aa927ecfd4349d57e4e2daf2))

## [3.67.0](https://github.com/narmi/design_system/compare/v3.66.0...v3.67.0) (2024-11-27)

### Features

- **Avatar:** add Avatar component ([398daaa](https://github.com/narmi/design_system/commit/398daaac595e635e0732541ce1e80eb91c7cd26f))

## [3.66.0](https://github.com/narmi/design_system/compare/v3.65.0...v3.66.0) (2024-11-07)

### Features

- **CollapsibleCard:** add radiusSize prop to configure border radius ([ef688f1](https://github.com/narmi/design_system/commit/ef688f14d088d51d5018efff2144ae42f9e0777a))

## [3.65.0](https://github.com/narmi/design_system/compare/v3.64.0...v3.65.0) (2024-10-28)

### Features

- **CollapsibleCard:** update disabled state; add renderTitle render func ([5925086](https://github.com/narmi/design_system/commit/5925086696eb03a8cb8ba0d11ca9ec112948171b))

## [3.64.0](https://github.com/narmi/design_system/compare/v3.63.1...v3.64.0) (2024-10-16)

### Features

- **Combobox:** add Combobox.Action support ([43c8258](https://github.com/narmi/design_system/commit/43c82584c84e501cf56e5288854c171dbb1e3c2e))

### [3.63.1](https://github.com/narmi/design_system/compare/v3.63.0...v3.63.1) (2024-10-16)

### Bug Fixes

- **MultiSelect:** apply even spacing to tokens; hide label on selection ([cc23142](https://github.com/narmi/design_system/commit/cc23142de233a29f284f5c33e5f4224c0d02f100))

## [3.63.0](https://github.com/narmi/design_system/compare/v3.62.1...v3.63.0) (2024-10-16)

### Features

- **AutocompleteModal:** adds popup autocomplete component ([d8ff0d6](https://github.com/narmi/design_system/commit/d8ff0d63ae09e2c31cb50dbe38eafe2ab9cf90ce))

### [3.62.1](https://github.com/narmi/design_system/compare/v3.62.0...v3.62.1) (2024-10-16)

### Bug Fixes

- **TokenInput:** stop clearing input on blur ([beefd6d](https://github.com/narmi/design_system/commit/beefd6dfa1eb31387bcb0322a4da001660ad1f26))

## [3.62.0](https://github.com/narmi/design_system/compare/v3.61.0...v3.62.0) (2024-10-16)

### Features

- **MultiSelect:** add tokenLabel prop to items ([fc5d086](https://github.com/narmi/design_system/commit/fc5d086c1a34379c3bd3dc5dec286aaa7ecdf18d))

## [3.61.0](https://github.com/narmi/design_system/compare/v3.60.0...v3.61.0) (2024-10-11)

### Features

- **RadioButtons:** add checkmark variant ([3385811](https://github.com/narmi/design_system/commit/3385811963b4b7de5667b5eef064de6684062c44))

## [3.60.0](https://github.com/narmi/design_system/compare/v3.59.0...v3.60.0) (2024-10-11)

### Features

- **DisabledShim:** add component to disable arbitrary areas ([b027b1b](https://github.com/narmi/design_system/commit/b027b1b24e4a32d5918a1a6fb05c35c625864d2d))

## [3.59.0](https://github.com/narmi/design_system/compare/v3.58.3...v3.59.0) (2024-10-11)

### Features

- **RadioButtons:** add kind 'input-card' ([6f11219](https://github.com/narmi/design_system/commit/6f112190ebb5f3d66511c59a1aa345a795d65d8d))

### [3.58.3](https://github.com/narmi/design_system/compare/v3.58.2...v3.58.3) (2024-10-08)

### Bug Fixes

- **Dialog:** remove left padding from header in desktop mode ([88453b6](https://github.com/narmi/design_system/commit/88453b6ed05e73047e3657033041ad48d23b7ffb))

### [3.58.2](https://github.com/narmi/design_system/compare/v3.58.1...v3.58.2) (2024-10-01)

### Bug Fixes

- **MultiSelect:** prevent field autofocus ([4ce3d16](https://github.com/narmi/design_system/commit/4ce3d168998c215fa23dbb990cb2fec60b8138f9))

### [3.58.1](https://github.com/narmi/design_system/compare/v3.58.0...v3.58.1) (2024-09-26)

### Bug Fixes

- **Checkbox:** fix condensed checkbox sibling styling ([f3fbabf](https://github.com/narmi/design_system/commit/f3fbabf158bb670d204c72e7a79f3989167c7381))
- **Checkbox:** fixwhitespace ([8b32e77](https://github.com/narmi/design_system/commit/8b32e774d28ef60cf48f89c94d98b466e3a31d10))

## [3.58.0](https://github.com/narmi/design_system/compare/v3.57.1...v3.58.0) (2024-09-23)

### Features

- **Dialog:** use condensed header in mobile viewports ([de8b016](https://github.com/narmi/design_system/commit/de8b016b0aff489c49d03d2e389bb7472d02baa6))

### [3.57.1](https://github.com/narmi/design_system/compare/v3.57.0...v3.57.1) (2024-09-23)

### Bug Fixes

- **Dialog:** prevent overflow gradient text overlap ([d773924](https://github.com/narmi/design_system/commit/d7739248ec05d49ae7399e31a9a565cfbf036aad))

## [3.57.0](https://github.com/narmi/design_system/compare/v3.56.2...v3.57.0) (2024-09-23)

### Features

- **timelineEvent:** Add support for a tooltip to TimelineEvent component ([f5f342d](https://github.com/narmi/design_system/commit/f5f342df1b17a22488cfdfa27611b39976a1773f))

### [3.56.2](https://github.com/narmi/design_system/compare/v3.56.1...v3.56.2) (2024-09-23)

### Bug Fixes

- **MenuButton:** restore icon rendering ([9f3541d](https://github.com/narmi/design_system/commit/9f3541d531369ad1591df95e3673c7a76a014395))

### [3.56.1](https://github.com/narmi/design_system/compare/v3.56.0...v3.56.1) (2024-09-23)

### Bug Fixes

- **Error:** aria announce errors ([1c65554](https://github.com/narmi/design_system/commit/1c6555414c7e2badef106b479d092d7007eda977))

## [3.56.0](https://github.com/narmi/design_system/compare/v3.55.0...v3.56.0) (2024-09-23)

### Features

- **IconButton:** add `themed` variant ([8c81cc5](https://github.com/narmi/design_system/commit/8c81cc57396e32dea13c38fcacfc889c3d486fac))

## [3.55.0](https://github.com/narmi/design_system/compare/v3.54.0...v3.55.0) (2024-09-23)

### Features

- **Error:** enable displaying of multiple errors ([dc9d475](https://github.com/narmi/design_system/commit/dc9d47596a5f458fefd8c7081bdc508cc0dd4c09))

## [3.54.0](https://github.com/narmi/design_system/compare/v3.53.0...v3.54.0) (2024-09-20)

### Features

- **Popover:** add onUserEnable prop for controlled mode ([e71e697](https://github.com/narmi/design_system/commit/e71e697b8d5b5f69fcc801f74f24362cdb199324))

## [3.53.0](https://github.com/narmi/design_system/compare/v3.52.0...v3.53.0) (2024-09-04)

### Features

- **Button:** add tonal kind; add 's' and 'xs' sizes ([6fb6f43](https://github.com/narmi/design_system/commit/6fb6f43c5380ade8284fcadcdba30bffa58635c6))
- **Button:** update size variants; update weight ([4d0341f](https://github.com/narmi/design_system/commit/4d0341fce3943a89300b840be1ef4406b7d79cdf))

## [3.52.0](https://github.com/narmi/design_system/compare/v3.51.2...v3.52.0) (2024-09-04)

### Features

- **Combobox:** mv selection indicator to right ([8198228](https://github.com/narmi/design_system/commit/8198228de0e6d5a9711bb0bd3e17a040f916c3c1))
- **MultiSelect:** mv selection indicator to right of item ([2412f09](https://github.com/narmi/design_system/commit/2412f09ed592afaa616bed9ffadbe08c2cff00cb))
- **Select:** mv selection indicator to right side ([f88eca2](https://github.com/narmi/design_system/commit/f88eca28d40d32bcae30114492e33fabbf0b5410))

### [3.51.2](https://github.com/narmi/design_system/compare/v3.51.1...v3.51.2) (2024-09-04)

### Bug Fixes

- **TextInput:** render clear button ([9250b21](https://github.com/narmi/design_system/commit/9250b2188d4d39a682f03cd2d7a5472047e54fc8))

### [3.51.1](https://github.com/narmi/design_system/compare/v3.51.0...v3.51.1) (2024-09-04)

### Bug Fixes

- **TokenInput:** allow input to shrink to 8 char width ([45d657c](https://github.com/narmi/design_system/commit/45d657c5e8051e1a79d6d21074d3c37501059df5))

## [3.51.0](https://github.com/narmi/design_system/compare/v3.50.3...v3.51.0) (2024-09-04)

### Features

- **icons:** add plane icon ([7eeb18c](https://github.com/narmi/design_system/commit/7eeb18c3ee86598d2b796dfbec018ab5b90adac9))

### [3.50.3](https://github.com/narmi/design_system/compare/v3.50.2...v3.50.3) (2024-09-04)

### Bug Fixes

- **RadioButtons:** make error text small font size ([5bc4e0c](https://github.com/narmi/design_system/commit/5bc4e0c22970a9e119da205a722b64baadc96a37))

### [3.50.2](https://github.com/narmi/design_system/compare/v3.50.1...v3.50.2) (2024-08-30)

### Bug Fixes

- **Tooltip:** use even spacing around tooltip content ([8dc54fa](https://github.com/narmi/design_system/commit/8dc54fac698673229708bd86961c1173da4a339f))

### [3.50.1](https://github.com/narmi/design_system/compare/v3.50.0...v3.50.1) (2024-08-29)

### Bug Fixes

- **Combobox, Select:** apply styling to dropdown border, too ([3549899](https://github.com/narmi/design_system/commit/35498995bfde2dd3457cbd389201cced3c9b2e05))
- **Combobox:** handle lack of error ([b59df52](https://github.com/narmi/design_system/commit/b59df52228f941f93f153bc142669fde3421f654))
- **Combobox:** support error highlighting on comboboxes with children ([e75a10a](https://github.com/narmi/design_system/commit/e75a10a84b6fd9f9d4296d0450f749d206f78f53))

## [3.50.0](https://github.com/narmi/design_system/compare/v3.49.0...v3.50.0) (2024-08-29)

### Features

- **Combobox:** allow custom endContent ([4fa1192](https://github.com/narmi/design_system/commit/4fa1192d75b66b3b3b8a51e0aa58aef2989536d6))

### Bug Fixes

- **Combobox:** better defaulting ([f237d82](https://github.com/narmi/design_system/commit/f237d82068192313f94e5ad6be622d1bcdc0e25a))
- **Combobox:** use function instead ([5e40a69](https://github.com/narmi/design_system/commit/5e40a69149df85b707457263447e684ad12e6a42))

## [3.49.0](https://github.com/narmi/design_system/compare/v3.48.0...v3.49.0) (2024-08-27)

### Features

- **typescript:** enable type hints in consumers ([bd8b949](https://github.com/narmi/design_system/commit/bd8b94975662237c552ebf75eea7f8df54571a81))

## [3.48.0](https://github.com/narmi/design_system/compare/v3.47.1...v3.48.0) (2024-08-22)

### Features

- **Checkbox:** add condensed Checkbox ([8b1a899](https://github.com/narmi/design_system/commit/8b1a89953a2a373d8a7a04264ee5f606419180c0))

### Bug Fixes

- **Checkbox:** better comment ([f73fa7f](https://github.com/narmi/design_system/commit/f73fa7f888e2239ba29f46c37a97d136d2749c4a))

### [3.47.1](https://github.com/narmi/design_system/compare/v3.47.0...v3.47.1) (2024-08-09)

### Bug Fixes

- **Select:** fix text size for Select error ([42faa0b](https://github.com/narmi/design_system/commit/42faa0b6922f94bfba360a576f44ef9e46a3ce68))
- **TextInput:** remove unwanted padding between input box and error message ([32228c7](https://github.com/narmi/design_system/commit/32228c74b1fe3766d5aee9690d6d02f34796864c))

## [3.47.0](https://github.com/narmi/design_system/compare/v3.46.0...v3.47.0) (2024-08-08)

### Features

- **TextInput:** allow component to control native HTML 'required' attribute ([ea95f84](https://github.com/narmi/design_system/commit/ea95f84190aafb3fdbc500d815a30d9a669bf257))

## [3.46.0](https://github.com/narmi/design_system/compare/v3.45.2...v3.46.0) (2024-08-06)

### Features

- **icons:** add up-down arrow icon ([7f866c9](https://github.com/narmi/design_system/commit/7f866c94d9ce01e929cd1f99e3c02a8ad0842fb5))

### [3.45.2](https://github.com/narmi/design_system/compare/v3.45.1...v3.45.2) (2024-07-30)

### Bug Fixes

- **MenuButton:** prevent react-aria scrolljacking ([378f971](https://github.com/narmi/design_system/commit/378f97190d4bc55a094a588b50beabadbc945446))

### [3.45.1](https://github.com/narmi/design_system/compare/v3.45.0...v3.45.1) (2024-07-30)

### Bug Fixes

- **Drawer:** add classname to navigation icons in mobile drawer ([ecc04f6](https://github.com/narmi/design_system/commit/ecc04f6c75407a0e9812ed9617233e3a1d850684))

## [3.45.0](https://github.com/narmi/design_system/compare/v3.44.0...v3.45.0) (2024-07-25)

### Features

- **icons:** update 'bank' icon shape ([ee9c4fb](https://github.com/narmi/design_system/commit/ee9c4fbe6b008a97c7c0e251799d68ab2192365b))

## [3.44.0](https://github.com/narmi/design_system/compare/v3.43.0...v3.44.0) (2024-07-19)

### Features

- **IconButton:** support configuring the icon button element tag ([1bc8201](https://github.com/narmi/design_system/commit/1bc82013c8467876ce3b8e46fc4cb69f0c4f0081))

## [3.43.0](https://github.com/narmi/design_system/compare/v3.42.0...v3.43.0) (2024-07-19)

### Features

- **CollapsibleCard:** add option for caret trigger ([3348d24](https://github.com/narmi/design_system/commit/3348d247495e92cf07bba97e5d0bcc50f3c02dda))

## [3.42.0](https://github.com/narmi/design_system/compare/v3.41.4...v3.42.0) (2024-06-28)

### Features

- **AsElement:** support react component element types ([1ac63f9](https://github.com/narmi/design_system/commit/1ac63f9b97b64d49cc8fde0087020bbbce84870c))

### [3.41.4](https://github.com/narmi/design_system/compare/v3.41.3...v3.41.4) (2024-06-27)

### Bug Fixes

- **TextInput:** set label text to xs to avoid resizing container on focus ([2082de3](https://github.com/narmi/design_system/commit/2082de32b0b15d94fc4859c65037e61bafaefc49))

### [3.41.3](https://github.com/narmi/design_system/compare/v3.41.2...v3.41.3) (2024-06-24)

### Bug Fixes

- **Drawer:** When padding none is set on mobile only the top nav padding should be retained ([f7c564e](https://github.com/narmi/design_system/commit/f7c564eaf1cdea483109bf8ce661637077446d47))
- **Drawer:** When padding none is set on mobile only the top nav padding should be retained ([e867897](https://github.com/narmi/design_system/commit/e86789708311cb5fa17a1b6741cf98ad36bd4f8f))

### [3.41.2](https://github.com/narmi/design_system/compare/v3.41.1...v3.41.2) (2024-06-20)

### Bug Fixes

- **slider:** reduce z-index on thumb ([02706f1](https://github.com/narmi/design_system/commit/02706f1aa042b36cb52646c35a437880bf6601f7))

### [3.41.1](https://github.com/narmi/design_system/compare/v3.41.0...v3.41.1) (2024-06-18)

### Bug Fixes

- **TextInput:** add period after error message ([1a2fbd3](https://github.com/narmi/design_system/commit/1a2fbd394614a608bd3343c433788c80a4ea028e))

## [3.41.0](https://github.com/narmi/design_system/compare/v3.40.0...v3.41.0) (2024-06-17)

### Features

- **scss:** add rem function; update Button ([1498b21](https://github.com/narmi/design_system/commit/1498b213a9c8746ded864a0a0def722335504cfa))
- **tokens:** make border radius tokens rem scale ([95f914b](https://github.com/narmi/design_system/commit/95f914bf6cdba963641d7b8d63f8729f6931f3fb))
- **tokens:** use rem sizing for font size ([06c3036](https://github.com/narmi/design_system/commit/06c3036da46d9aaecadb2521fc9bc320ec202866))

### Bug Fixes

- **Checkbox:** scale checkbox with user base font ([55269a7](https://github.com/narmi/design_system/commit/55269a736fb17390977c976124cd266c239de5fd))
- **CollapsibleCard:** scale card with user font size ([895b279](https://github.com/narmi/design_system/commit/895b2796b7267186423a2d19cdefacaab531cbcc))
- **Combobox:** scale icon with user font size ([5abe63c](https://github.com/narmi/design_system/commit/5abe63c8472cfa208088e2068cc87cefdc928d8e))
- **DropdownTrigger:** scale component with user font size ([71a92fb](https://github.com/narmi/design_system/commit/71a92fb2dd53fc8d9e3efabe18395d4649c7f16f))
- **FieldToken:** scale component with user font size ([c6cbd62](https://github.com/narmi/design_system/commit/c6cbd62fed1f315c3813e030eac42764d9954959))
- **FormSection:** scale component with user font size ([a8ad641](https://github.com/narmi/design_system/commit/a8ad641b7b44c80c51fa0a77be7bfeb1361112cd))
- **inputs:** scale inputs and DateInput with user font size ([78bc50a](https://github.com/narmi/design_system/commit/78bc50a8f765a2032be9baad09a8bbbe32f04890))
- make IconButton, LoadingSkeleton, and Pagination scaleable ([82eaeb0](https://github.com/narmi/design_system/commit/82eaeb0d63d551e9a502d83daffc9072f052db1a))
- **ProgressBar:** scale component with user font size ([d4dd099](https://github.com/narmi/design_system/commit/d4dd099e93373a3ccb14e52e53684c467e4c68ea))
- **RadioButtons:** scale positioning with user font size ([018c23f](https://github.com/narmi/design_system/commit/018c23f9766bba5cc192d9d8c8afb955f53f7f4f))
- **Select:** make component scale with user font size ([d79bcbe](https://github.com/narmi/design_system/commit/d79bcbe0a74b894833d16232f7a6d3cf9ac8f1ca))

## [3.40.0](https://github.com/narmi/design_system/compare/v3.39.2...v3.40.0) (2024-06-13)

### Features

- **Drawer:** make padding size configurable via prop ([fbfa3a9](https://github.com/narmi/design_system/commit/fbfa3a9e5967d7ea19990cc72783fb932b78b19a))

### [3.39.2](https://github.com/narmi/design_system/compare/v3.39.1...v3.39.2) (2024-06-13)

### Bug Fixes

- **Combobox:** collapse all unselected categories when reopening ([5271a38](https://github.com/narmi/design_system/commit/5271a3885216bfb6bfa542ed963682c8aed19fbe))

### [3.39.1](https://github.com/narmi/design_system/compare/v3.39.0...v3.39.1) (2024-05-30)

### Bug Fixes

- **TextInput:** read maxLength from `value` prop ([6ac0ecc](https://github.com/narmi/design_system/commit/6ac0ecc83381ccda4dd5be9972b9044a646d471c))

## [3.39.0](https://github.com/narmi/design_system/compare/v3.38.0...v3.39.0) (2024-05-29)

### Features

- **icons:** add loan icon ([2c8933e](https://github.com/narmi/design_system/commit/2c8933e4696752048c8a7b73fad7ce5214f4bb0d))

## [3.38.0](https://github.com/narmi/design_system/compare/v3.37.1...v3.38.0) (2024-05-28)

### Features

- **DropdownTrigger:** add disabled state ([9c55aa6](https://github.com/narmi/design_system/commit/9c55aa6e2ef278b367d7b664d1dd20f0bd87f56d))
- **MultiSelect:** add disabled state ([1fa26f3](https://github.com/narmi/design_system/commit/1fa26f3a66c9de3935ba3a4c5d90752e1cadeae1))
- **Select:** add disabled state ([a4eb090](https://github.com/narmi/design_system/commit/a4eb09088fd35a26cd15766a0a6a881e7dcfc99d))
- **TokenIput:** add disabled state ([91e9e05](https://github.com/narmi/design_system/commit/91e9e0542e6c9216a00e2d2f2ae88acffda03d4d))

### [3.37.1](https://github.com/narmi/design_system/compare/v3.37.0...v3.37.1) (2024-05-14)

### Bug Fixes

- **MultiSelect:** add selectedItems prop for fully controlled component ([e2f14f1](https://github.com/narmi/design_system/commit/e2f14f12ead6d811e11b25e5212caf9869e00474))

## [3.37.0](https://github.com/narmi/design_system/compare/v3.36.1...v3.37.0) (2024-05-14)

### Features

- **DropdownTrigger:** add FieldToken support ([39d36da](https://github.com/narmi/design_system/commit/39d36da4ed4c487a21056f9c5f440323b07e592d))

### [3.36.1](https://github.com/narmi/design_system/compare/v3.36.0...v3.36.1) (2024-05-13)

### Bug Fixes

- **TruncatedAccount:** prevent 'lastFour' from wrapping ([bd8a5dc](https://github.com/narmi/design_system/commit/bd8a5dcca26952433132c313601490a035122e18))

## [3.36.0](https://github.com/narmi/design_system/compare/v3.35.4...v3.36.0) (2024-05-08)

### Features

- **LoadingShim:** Adds a small variant for LoadingShim - good for buttons ([58a7d15](https://github.com/narmi/design_system/commit/58a7d156b544746794d1982c8e0d2c488e4a5e99))
- **Toggle:** Adds a loading and disabled state for the toggle ([69f9dd6](https://github.com/narmi/design_system/commit/69f9dd65a173fdf1b75cd223fccd1f8923ae4083))

### Bug Fixes

- **Toggle:** Update size for loadingshim ([0bbbce6](https://github.com/narmi/design_system/commit/0bbbce6447cd1f81fb27295b8c186c57159db01c))

### [3.35.4](https://github.com/narmi/design_system/compare/v3.35.3...v3.35.4) (2024-05-07)

### Bug Fixes

- **TextInput:** prop was not being passed down to native input element ([ba9f888](https://github.com/narmi/design_system/commit/ba9f8888870f32a9f7c3a48909c93338f97202ab))

### [3.35.3](https://github.com/narmi/design_system/compare/v3.35.2...v3.35.3) (2024-05-06)

### Bug Fixes

- **TimelineEvent:** fix iconSelection map ([40b571c](https://github.com/narmi/design_system/commit/40b571c9700989f891d907b3e1f528da50a0e413))

### [3.35.2](https://github.com/narmi/design_system/compare/v3.35.1...v3.35.2) (2024-05-06)

### Bug Fixes

- **MenuButton:** allow selection handler to fire before closing ([74ed98f](https://github.com/narmi/design_system/commit/74ed98fa7866ae535932abf476dd58bbcff35e9a))

### [3.35.1](https://github.com/narmi/design_system/compare/v3.35.0...v3.35.1) (2024-05-06)

### Bug Fixes

- **input:** render placeholder for multiline text inputs ([534e45e](https://github.com/narmi/design_system/commit/534e45e9ce9ef705c8eaa689d37fe33b1066daf4))

## [3.35.0](https://github.com/narmi/design_system/compare/v3.34.0...v3.35.0) (2024-05-06)

### Features

- **input:** add a character counter to text inputs ([5e8de46](https://github.com/narmi/design_system/commit/5e8de462cf642cbbe87e2d2489ffcf83f38824d6))

## [3.34.0](https://github.com/narmi/design_system/compare/v3.33.0...v3.34.0) (2024-05-03)

### Features

- **FieldToken:** add FieldToken component ([3db5475](https://github.com/narmi/design_system/commit/3db547546736f0d0ceb8c87657004d1e7c2348a9))
- **TokenInput:** add token input ([7aa6e02](https://github.com/narmi/design_system/commit/7aa6e020900b4ef503c1fc630f9c73d99797dc31))

### Bug Fixes

- **Slider:** export Slider ([a7d2647](https://github.com/narmi/design_system/commit/a7d264759461ad78cfda1df19fb5d3b93ee7bbde))

## [3.33.0](https://github.com/narmi/design_system/compare/v3.32.6...v3.33.0) (2024-05-01)

### Features

- **Slider:** Add slider component ([21d276d](https://github.com/narmi/design_system/commit/21d276da7abfb41f744374152e5b7a6ebfaac24c))

### [3.32.6](https://github.com/narmi/design_system/compare/v3.32.5...v3.32.6) (2024-05-01)

### Bug Fixes

- **IconButton:** use default browser outline styling on focus ([841e1eb](https://github.com/narmi/design_system/commit/841e1eb70b714fc4fa3fde8654d550644df9bece))
- **IconButton:** use focus-visible instead ([3e8aa40](https://github.com/narmi/design_system/commit/3e8aa40450ec797387dfec7b726ff90e029dc86e))

### [3.32.5](https://github.com/narmi/design_system/compare/v3.32.4...v3.32.5) (2024-04-25)

### Bug Fixes

- docs for formatters ([f91fc0f](https://github.com/narmi/design_system/commit/f91fc0f510f156517a30dc40c53cc4881122d397))

### [3.32.4](https://github.com/narmi/design_system/compare/v3.32.3...v3.32.4) (2024-04-24)

### Bug Fixes

- **Sidebar:** map SidebarItem to Sidebar.Item ([80cce7c](https://github.com/narmi/design_system/commit/80cce7c1052a47e7aa32d632710b61ea1cb1c570))

### [3.32.3](https://github.com/narmi/design_system/compare/v3.32.2...v3.32.3) (2024-04-08)

### Bug Fixes

- **menu:** allow closing the menu via the trigger ([2ac0894](https://github.com/narmi/design_system/commit/2ac089452f22d7753fb277d3896247280652d94b))

### [3.32.2](https://github.com/narmi/design_system/compare/v3.32.1...v3.32.2) (2024-04-04)

### Bug Fixes

- **RadioButtons:** Fix duck-typing for radio buttons options ([4708f3c](https://github.com/narmi/design_system/commit/4708f3c1388161d64df5e7349ea0739c5256363f))

### [3.32.1](https://github.com/narmi/design_system/compare/v3.32.0...v3.32.1) (2024-04-01)

### Bug Fixes

- **RadioButtons:** Cleaner transition for RadioButtons component and this also fixes the card background color ([68833ec](https://github.com/narmi/design_system/commit/68833ec10228824bf29402b7a8cab44194770cea))

## [3.32.0](https://github.com/narmi/design_system/compare/v3.31.0...v3.32.0) (2024-04-01)

### Features

- **RadioButtons:** Add details to the RadioButtons component ([76239e2](https://github.com/narmi/design_system/commit/76239e27bc7538b187c291202398ff828173a089))

## [3.31.0](https://github.com/narmi/design_system/compare/v3.30.2...v3.31.0) (2024-03-29)

### Features

- **Drawer:** use takeover drawer for mobile sized screens ([4878c42](https://github.com/narmi/design_system/commit/4878c42906e82867bdc024416512f6d8fa274930))

### [3.30.2](https://github.com/narmi/design_system/compare/v3.30.1...v3.30.2) (2024-03-21)

### Bug Fixes

- **Popover:** don't bubble up the user events that we handle ([3e98cc8](https://github.com/narmi/design_system/commit/3e98cc8d37de8cb4a0312983dbf73ea124560ff1))

### [3.30.1](https://github.com/narmi/design_system/compare/v3.30.0...v3.30.1) (2024-03-20)

### Bug Fixes

- force patch release ([63a7b8c](https://github.com/narmi/design_system/commit/63a7b8c027f3520b1d35a98ad7ea6c978cb8b406))

## [3.30.0](https://github.com/narmi/design_system/compare/v3.29.0...v3.30.0) (2024-03-18)

### Features

- **TimelineEvent:** add timeline component ([d90dbc3](https://github.com/narmi/design_system/commit/d90dbc3a99b88e56b5ca1a46f591b3fe57ca2a90))

## [3.29.0](https://github.com/narmi/design_system/compare/v3.28.2...v3.29.0) (2024-03-13)

### Features

- **IconButton:** allow passing type to IconButton ([1d69c29](https://github.com/narmi/design_system/commit/1d69c29efa774a85bc86816833e5b1b6eb805d72))

### [3.28.2](https://github.com/narmi/design_system/compare/v3.28.1...v3.28.2) (2024-03-07)

### Bug Fixes

- **MenuButton:** enable auto placement of popover ([fbfd15e](https://github.com/narmi/design_system/commit/fbfd15e4cf7aa8a617b269c9d1335f615793b69d))

### [3.28.1](https://github.com/narmi/design_system/compare/v3.28.0...v3.28.1) (2024-03-06)

### Bug Fixes

- **TextInput:** restore disabled background color ([6460f58](https://github.com/narmi/design_system/commit/6460f5847b0c3c3e6edf6ea41167f1603715429d))

## [3.28.0](https://github.com/narmi/design_system/compare/v3.27.0...v3.28.0) (2024-03-05)

### Features

- **tag:** Support dismissable tag behavior for all kinds ([2e3b926](https://github.com/narmi/design_system/commit/2e3b9266f114b9529460d6daa89e95241bb06ee2))

## [3.27.0](https://github.com/narmi/design_system/compare/v3.26.0...v3.27.0) (2024-03-01)

### Features

- **drawer:** allow the close button to be hidden ([fa3740b](https://github.com/narmi/design_system/commit/fa3740b9c63ca75edfb7d320f718b3622cee2522))

## [3.26.0](https://github.com/narmi/design_system/compare/v3.25.0...v3.26.0) (2024-02-14)

### Features

- **Checkbox:** add table kind; indeterminate state ([4f54101](https://github.com/narmi/design_system/commit/4f541017915bf808565dc4570fe396205d163ee5))

## [3.25.0](https://github.com/narmi/design_system/compare/v3.24.0...v3.25.0) (2024-02-14)

### Features

- **alert:** Customizable icon and new alert kind ([e87b53a](https://github.com/narmi/design_system/commit/e87b53a97cbfb345f5cce8b9a26fced3e909696b))

## [3.24.0](https://github.com/narmi/design_system/compare/v3.23.1...v3.24.0) (2024-02-14)

### Features

- **drawer:** allow children to be a render function ([8ade35f](https://github.com/narmi/design_system/commit/8ade35f18c25d3ccc9b8bbad1b7f896cee84f250))

### [3.23.1](https://github.com/narmi/design_system/compare/v3.23.0...v3.23.1) (2024-02-13)

### Bug Fixes

- **Dialog:** prevent misplaced scroll gradient in firefox ([a200ac8](https://github.com/narmi/design_system/commit/a200ac8de4ec092cab5412cc133e42597aec16bf))

## [3.23.0](https://github.com/narmi/design_system/compare/v3.22.0...v3.23.0) (2024-02-12)

### Features

- **popover:** allow popover to be controlled ([b9d6b97](https://github.com/narmi/design_system/commit/b9d6b978ba95f0646a68571f60f6c902d5e3b50f))

## [3.22.0](https://github.com/narmi/design_system/compare/v3.21.0...v3.22.0) (2024-02-08)

### Features

- **checkbox:** add indeterminate state property ([a0dd690](https://github.com/narmi/design_system/commit/a0dd69083bdea5b8c9b29cb28cdcc366ebdc4fa2))

## [3.21.0](https://github.com/narmi/design_system/compare/v3.20.0...v3.21.0) (2024-02-06)

### Features

- **Alert:** add testid prop ([7140f5d](https://github.com/narmi/design_system/commit/7140f5df2d3ca6b775d4d0c92357cc4898d840fc))

## [3.20.0](https://github.com/narmi/design_system/compare/v3.19.0...v3.20.0) (2024-02-01)

### Features

- **ProgressBar:** add ProgressBar component ([d30d3ff](https://github.com/narmi/design_system/commit/d30d3ffcbd3b5cc5a38c9e33e1c37baef671d033))

## [3.19.0](https://github.com/narmi/design_system/compare/v3.18.0...v3.19.0) (2024-01-31)

### Features

- **helper-classes:** add rotation helpers ([d3a9e35](https://github.com/narmi/design_system/commit/d3a9e3590550f1f708879bd50ecbc1b2c8bd56c4))

## [3.18.0](https://github.com/narmi/design_system/compare/v3.17.3...v3.18.0) (2024-01-18)

### Features

- **typography:** use real weight and italics instead of faux bolding and oblique ([94c5143](https://github.com/narmi/design_system/commit/94c514351b4183c8341e51eccd8c9faa5199060e))

### [3.17.3](https://github.com/narmi/design_system/compare/v3.17.2...v3.17.3) (2024-01-18)

### Bug Fixes

- **MenuButton:** prevent popover from closing before selection callback ([7017f61](https://github.com/narmi/design_system/commit/7017f61dfa157a253e612ba61f9812e92bdd9397))

### [3.17.2](https://github.com/narmi/design_system/compare/v3.17.1...v3.17.2) (2024-01-17)

### Bug Fixes

- **docs:** fix release notes mdx for storybook v7 ([969f5e1](https://github.com/narmi/design_system/commit/969f5e1ac3a33b18dc18235d49f10195f9c43a73))

### [3.17.1](https://github.com/narmi/design_system/compare/v3.17.0...v3.17.1) (2024-01-11)

### Bug Fixes

- **MenuButton:** close on typical userDismiss actions ([afdfbeb](https://github.com/narmi/design_system/commit/afdfbebfafea2764e116bdef9a31d1c76b693d88))
- **MenuButton:** style default trigger hover state ([9ebcaf5](https://github.com/narmi/design_system/commit/9ebcaf5ac945ccbb17fe386737bd6ea87fc3b94f))
- use react-laag popover for MenuButton ([adfdfd7](https://github.com/narmi/design_system/commit/adfdfd7f460d8ef46f4e9a425a78ec3e77895451))

## [3.17.0](https://github.com/narmi/design_system/compare/v3.16.0...v3.17.0) (2024-01-10)

### Features

- **CollapsibleCard:** add CollapsibleCard component ([79b7b3f](https://github.com/narmi/design_system/commit/79b7b3f99904c744d8c28d55734a71ea685f1c25))

## [3.16.0](https://github.com/narmi/design_system/compare/v3.15.0...v3.16.0) (2023-12-14)

### Features

- **numberFormat:** add option to not show cents on currency ([85b32ff](https://github.com/narmi/design_system/commit/85b32ffadc23f59a33acbff3c08f8a4fffd3ba15))

## [3.15.0](https://github.com/narmi/design_system/compare/v3.14.4...v3.15.0) (2023-12-11)

### Features

- **Dialog:** add notification content slot ([016a83b](https://github.com/narmi/design_system/commit/016a83b9bcdd0e387234b55fc5a1d71fe627472d))

### [3.14.4](https://github.com/narmi/design_system/compare/v3.14.3...v3.14.4) (2023-12-08)

### Bug Fixes

- **TextInput:** Fix start content property for text input ([1c49a35](https://github.com/narmi/design_system/commit/1c49a35173a4b10b8d625b44f541c3e3f9d028fb))

### [3.14.3](https://github.com/narmi/design_system/compare/v3.14.2...v3.14.3) (2023-11-28)

### Bug Fixes

- **Dialog:** prevent mobile chrome from overlapping dialog footer ([992e314](https://github.com/narmi/design_system/commit/992e314eff3a19a18c957cad9bd075b5928660d1))

### [3.14.2](https://github.com/narmi/design_system/compare/v3.14.1...v3.14.2) (2023-11-28)

### Bug Fixes

- **Checkbox:** fix top alignment for multiline labels ([50c73be](https://github.com/narmi/design_system/commit/50c73be3259ea6b81038c3254ba509f368556ce8))
- **Checkbox:** reset paragraph spacing in markdown labels ([718a134](https://github.com/narmi/design_system/commit/718a134c5c8ebdcbb5842e30f129f882aba141a4))
- **Checkbox:** reset paragraph spacing in markdown labels ([6c96c12](https://github.com/narmi/design_system/commit/6c96c122d5f5fc1e9be6f8ef121c1383c9fb4b5d))

### [3.14.1](https://github.com/narmi/design_system/compare/v3.14.0...v3.14.1) (2023-11-22)

### Bug Fixes

- **MenuButton:** set default z-index for reach-ui portals ([397841c](https://github.com/narmi/design_system/commit/397841c722642dafcf7ec85becea071c5d49670b))

## [3.14.0](https://github.com/narmi/design_system/compare/v3.13.3...v3.14.0) (2023-11-22)

### Features

- **Alert:** add Alert component ([f5ae67f](https://github.com/narmi/design_system/commit/f5ae67f11d8d4a0d8e9edaa5d6c760cf34e17624))

### [3.13.3](https://github.com/narmi/design_system/compare/v3.13.2...v3.13.3) (2023-11-16)

### Bug Fixes

- **MenuButton:** use hover effect on icon trigger when menu is open ([1cc04c8](https://github.com/narmi/design_system/commit/1cc04c8b64e65fd43e2a4f78524f74af86b8dab3))

### [3.13.2](https://github.com/narmi/design_system/compare/v3.13.1...v3.13.2) (2023-11-02)

### Bug Fixes

- **row:** set min-width on Row.Item ([76dca24](https://github.com/narmi/design_system/commit/76dca24da75cd6c0d55892d785ce996b9730a26d))

### [3.13.1](https://github.com/narmi/design_system/compare/v3.13.0...v3.13.1) (2023-10-26)

### Bug Fixes

- **Tag:** prevent label overflow ([054e20a](https://github.com/narmi/design_system/commit/054e20a8990889bafa1dd4c81d2cae8c715369ec))

## [3.13.0](https://github.com/narmi/design_system/compare/v3.12.0...v3.13.0) (2023-10-21)

### Features

- **MenuButton:** add custom trigger and icon options ([721173d](https://github.com/narmi/design_system/commit/721173d696610846061c048f7021f185a760abb7))
- **MenuButton:** add MenuButton component ([ed11c54](https://github.com/narmi/design_system/commit/ed11c54f1a05b56b1d6e3ea53999b71a3c7cbc3a))

## [3.12.0](https://github.com/narmi/design_system/compare/v3.11.0...v3.12.0) (2023-10-19)

### Features

- **Dialog:** add `banner` header style ([f61bd58](https://github.com/narmi/design_system/commit/f61bd580c90b8d3401ec25c0701b3cbfbc67d323))

## [3.11.0](https://github.com/narmi/design_system/compare/v3.10.0...v3.11.0) (2023-10-17)

### Features

- **TextInput:** add startContent and endContent props for custom icons ([16d3ff7](https://github.com/narmi/design_system/commit/16d3ff77d375c4ed79030ed62942f64dc8699ba0))

## [3.10.0](https://github.com/narmi/design_system/compare/v3.9.1...v3.10.0) (2023-10-10)

### Features

- **Combobox:** add clearing behavior when revisiting a completed input ([31e2059](https://github.com/narmi/design_system/commit/31e2059e7b190f50cf59c0558c861fe62a34a299))

### [3.9.1](https://github.com/narmi/design_system/compare/v3.9.0...v3.9.1) (2023-10-10)

### Bug Fixes

- use consistent text-rendering for input labels ([ea0cf64](https://github.com/narmi/design_system/commit/ea0cf64288e7d81e9ee22e7dc0946ea296491613))

## [3.9.0](https://github.com/narmi/design_system/compare/v3.8.0...v3.9.0) (2023-10-04)

### Features

- **Sidebar:** add Sidebar component ([148718c](https://github.com/narmi/design_system/commit/148718cf7dd25d7c893a7b0820d807bf0b935cda))

## [3.8.0](https://github.com/narmi/design_system/compare/v3.7.5...v3.8.0) (2023-10-04)

### Features

- **SeparatorList:** add noWrap prop ([da26926](https://github.com/narmi/design_system/commit/da2692633a7656575038a6e88f6b269c1a377755))

### [3.7.5](https://github.com/narmi/design_system/compare/v3.7.4...v3.7.5) (2023-10-04)

### Bug Fixes

- **ContentCard:** reduce boldness thickness when selected ([f46a175](https://github.com/narmi/design_system/commit/f46a17514643b0421d0c71be84b9e5829645e627))

### [3.7.4](https://github.com/narmi/design_system/compare/v3.7.3...v3.7.4) (2023-10-03)

### Bug Fixes

- **Combobox, Select:** Fixes a regression when rendering Select and Comboboxes inside of a Dialog. ([38a5554](https://github.com/narmi/design_system/commit/38a5554b959298500a8101d81369bda20840a184))

### [3.7.3](https://github.com/narmi/design_system/compare/v3.7.2...v3.7.3) (2023-09-27)

### Bug Fixes

- **DateInput:** use TextInput component instead of native input directly ([6bf6887](https://github.com/narmi/design_system/commit/6bf68875cab5415b9bcf8258b5c11983cacdd20d))

### [3.7.2](https://github.com/narmi/design_system/compare/v3.7.1...v3.7.2) (2023-09-25)

### Bug Fixes

- **Combobox:** render error outside of positioning ref for dropdown ([6db32ad](https://github.com/narmi/design_system/commit/6db32ad96fc9858ddb56929ffb7a831b17c90b36))

### [3.7.1](https://github.com/narmi/design_system/compare/v3.7.0...v3.7.1) (2023-09-21)

### Bug Fixes

- **Drawer:** lower z indecies; use DOM order for stacking ([365e1d3](https://github.com/narmi/design_system/commit/365e1d3dbf7e6d1673b28a48565bdd62e10dcb42))

## [3.7.0](https://github.com/narmi/design_system/compare/v3.6.1...v3.7.0) (2023-09-21)

### Features

- **ResponsiveFlex:** add useViewportSizes hook and ResponsiveFlex ([9ddb9e9](https://github.com/narmi/design_system/commit/9ddb9e9264bf6111ee94c030b115fbc545532a0f))

### [3.6.1](https://github.com/narmi/design_system/compare/v3.6.0...v3.6.1) (2023-09-21)

### Bug Fixes

- **Combobox:** use combobox value for new selection ([6562814](https://github.com/narmi/design_system/commit/656281460920f73a266f17ced61028954380ac90))

## [3.6.0](https://github.com/narmi/design_system/compare/v3.5.0...v3.6.0) (2023-09-21)

### Features

- **Combobox:** add `Combobox.Category` support ([255ddd4](https://github.com/narmi/design_system/commit/255ddd436fe5f97390b7949f2fd6a1d710ab7e7f))
- **Combobox:** add filterItemsByInput prop for custom filtering ([4dc11be](https://github.com/narmi/design_system/commit/4dc11be829d44214ef3d512080b45d6341119765))

### Bug Fixes

- **Combobox:** add hover to categories; prefer bottom placement ([fbabbff](https://github.com/narmi/design_system/commit/fbabbff12951b861fc8d685a748b6ca57e742723))
- **Combobox:** when input has a selected item; reset the menulist when reopening ([69f4a51](https://github.com/narmi/design_system/commit/69f4a519c7faa74d64514c42f7dc588a3a832be5))

## [3.5.0](https://github.com/narmi/design_system/compare/v3.4.2...v3.5.0) (2023-09-20)

### Features

- **Combobox:** add searchValue to items for typeahead control ([3ad86f2](https://github.com/narmi/design_system/commit/3ad86f202ecf2ee23c92dd7a86078adbaf168762))

### Bug Fixes

- use searchValue for input val if available ([37447bf](https://github.com/narmi/design_system/commit/37447bff3399a517bc4016d3fc80ffafb174e094))

### [3.4.2](https://github.com/narmi/design_system/compare/v3.4.1...v3.4.2) (2023-09-20)

### Bug Fixes

- **icons:** remove fill from filter-2 icon ([6de6f3e](https://github.com/narmi/design_system/commit/6de6f3e4c58f608d7d2e20c78c67d47715d45ba8))

### [3.4.1](https://github.com/narmi/design_system/compare/v3.4.0...v3.4.1) (2023-09-18)

### Bug Fixes

- **TextInput:** support the 'time' and 'datetime-local' types ([67f928f](https://github.com/narmi/design_system/commit/67f928fabe67443844d242beceba608d192e6a27))

## [3.4.0](https://github.com/narmi/design_system/compare/v3.3.2...v3.4.0) (2023-09-15)

### Features

- **Error:** expose component publicly ([10b8c66](https://github.com/narmi/design_system/commit/10b8c6652ba1478a4abbf382dcd3f835651dd5c0))

### [3.3.2](https://github.com/narmi/design_system/compare/v3.3.1...v3.3.2) (2023-09-06)

### Bug Fixes

- **Select:** use correct state change types in state reducer ([2564f95](https://github.com/narmi/design_system/commit/2564f958df658fd9ff6c19539415278d0d59ea1b))

### [3.3.1](https://github.com/narmi/design_system/compare/v3.3.0...v3.3.1) (2023-09-06)

### Bug Fixes

- **icon:** remove color from filter-2 ([8a99335](https://github.com/narmi/design_system/commit/8a99335681ce9eb05ae5560af9a3634351240946))

## [3.3.0](https://github.com/narmi/design_system/compare/v3.2.2...v3.3.0) (2023-08-30)

### Features

- **DateInput:** add `disablePortal` for use inside popover ([f992f95](https://github.com/narmi/design_system/commit/f992f959126f7ac5bbd129c146192b5d3a2bd4cb))

### [3.2.2](https://github.com/narmi/design_system/compare/v3.2.1...v3.2.2) (2023-08-30)

### Bug Fixes

- **tabs:** align tab panel with the menu area, not the arrows ([97b10ec](https://github.com/narmi/design_system/commit/97b10ec1e5a6f6c2c6a45a895873b1801fed5c56))

### [3.2.1](https://github.com/narmi/design_system/compare/v3.2.0...v3.2.1) (2023-08-30)

### Bug Fixes

- **Select:** enable typing in faux input before menu is open ([8e8083d](https://github.com/narmi/design_system/commit/8e8083dc5c164bc4368ac43c1adeb92466774649))

## [3.2.0](https://github.com/narmi/design_system/compare/v3.1.8...v3.2.0) (2023-08-29)

### Features

- **icons:** add `filter-2` icon ([92e021b](https://github.com/narmi/design_system/commit/92e021be8af3c4c137dd5af34e59d6ecaba603bb))

### [3.1.8](https://github.com/narmi/design_system/compare/v3.1.7...v3.1.8) (2023-08-25)

### Bug Fixes

- **Popover:** use typeof for SSR check ([f2ebd66](https://github.com/narmi/design_system/commit/f2ebd666d5c60f6fe64f5b0541f79b228e868f19))

### [3.1.7](https://github.com/narmi/design_system/compare/v3.1.6...v3.1.7) (2023-08-25)

### Bug Fixes

- **Popover:** check if SSR in useLayer options ([08de555](https://github.com/narmi/design_system/commit/08de55599be8011373370d2363f1edfd2e7235ca))

### [3.1.6](https://github.com/narmi/design_system/compare/v3.1.5...v3.1.6) (2023-08-24)

### Bug Fixes

- **docs:** update popover stories to use type button ([f3b04c0](https://github.com/narmi/design_system/commit/f3b04c00136ce2d3dcb2e8adfc6d08ceccae9c0a))

### [3.1.5](https://github.com/narmi/design_system/compare/v3.1.4...v3.1.5) (2023-08-23)

### Bug Fixes

- **Dialog:** prevent width prop from overriding mobile viewport behavior ([8c86a06](https://github.com/narmi/design_system/commit/8c86a06a20114f817c4829f1eaf112a1e9cd080c))

### [3.1.4](https://github.com/narmi/design_system/compare/v3.1.3...v3.1.4) (2023-08-23)

### Bug Fixes

- **DropdownTrigger:** remove z-index on chevron-down ([42800a9](https://github.com/narmi/design_system/commit/42800a91ffbeac20f65d92feb39dc08b4f7bf48c))

### [3.1.3](https://github.com/narmi/design_system/compare/v3.1.2...v3.1.3) (2023-08-18)

### Bug Fixes

- **Dialog:** add bottom spacing when no footer is passed in ([db70bab](https://github.com/narmi/design_system/commit/db70bab093f6384de7063a355cbb87a6a5adc4fe))

### [3.1.2](https://github.com/narmi/design_system/compare/v3.1.1...v3.1.2) (2023-08-17)

### Bug Fixes

- **Select:** Max-height 50vh ([50bb8f9](https://github.com/narmi/design_system/commit/50bb8f95563dd0acc037f7608e9dca00b3544da5))

### [3.1.1](https://github.com/narmi/design_system/compare/v3.1.0...v3.1.1) (2023-08-15)

### Bug Fixes

- **tabs:** responsive tab titles should not wrap ([70cb938](https://github.com/narmi/design_system/commit/70cb93804f55b90b40be12dea83531b7dc50b810))

## [3.1.0](https://github.com/narmi/design_system/compare/v3.0.2...v3.1.0) (2023-08-15)

### Features

- **ContentCard:** add radiusSize prop ([38ba965](https://github.com/narmi/design_system/commit/38ba965be8961a758dbbd334e0a6cad13382e720))

### [3.0.2](https://github.com/narmi/design_system/compare/v3.0.1...v3.0.2) (2023-08-08)

### Bug Fixes

- **Button:** use implicit type; add 'reset' type ([14a6bca](https://github.com/narmi/design_system/commit/14a6bcaac095842c8a0d2fef9c80bcb233bd2e48))

### [3.0.1](https://github.com/narmi/design_system/compare/v3.0.0...v3.0.1) (2023-08-08)

### Bug Fixes

- remove modal stories ([bcc9b4d](https://github.com/narmi/design_system/commit/bcc9b4d10ac4d3a9e033060ea4d58f2649adc418))

## [3.0.0](https://github.com/narmi/design_system/compare/v2.56.0...v3.0.0) (2023-08-07)

### ⚠ BREAKING CHANGES

- **Button:** set default type attribute as 'button'
- **Card:** Removes Card component. Use `ContentCard` moving forward.
- **Checkbox:** use auto spacing between checkboxes (adjust bottom margin overrides accordingly)
- **ContentCard:** remove deprecated `type` prop
- **Dialog:** Remove Modal component. Use `Dialog` moving forward.
- **TextInput:** Remove deprecated 'icon' prop. Use 'startIcon' and 'endIcon' instead

### Bug Fixes

- **Button:** set default type attribute as 'button' ([5b0336f](https://github.com/narmi/design_system/commit/5b0336f4cbcb074ace3ce9f836538a9d7dc42848))
- **Dialog:** important auto Dialog height ([6ce230c](https://github.com/narmi/design_system/commit/6ce230cad3fbd4cc5f61f3985e86df417d0ef159))
- **Dialog:** use 80vh as max Dialog height ([e85165d](https://github.com/narmi/design_system/commit/e85165d2c465ebe9c80961aee27759bfedb251c7))

## [2.56.0](https://github.com/narmi/design_system/compare/v2.55.0...v2.56.0) (2023-08-07)

### Features

- **Select:** add getTypeaheadString prop for custom typeahead behavior ([7730808](https://github.com/narmi/design_system/commit/773080868f3340bdc9a3b6a142ee40f12bbad0bb))

## [2.55.0](https://github.com/narmi/design_system/compare/v2.54.0...v2.55.0) (2023-08-04)

### Features

- **Select:** add category grouping feature ([46b6a54](https://github.com/narmi/design_system/commit/46b6a544897d0da2155b0c0ebc114743da5d0dd9))

## [2.54.0](https://github.com/narmi/design_system/compare/v2.53.0...v2.54.0) (2023-08-03)

### Features

- **ContentCard:** add bordered kind ([b17249e](https://github.com/narmi/design_system/commit/b17249e4d22608024726087b1e45b3eac883c037))

## [2.53.0](https://github.com/narmi/design_system/compare/v2.52.3...v2.53.0) (2023-08-03)

### Features

- **Pagination:** enable fully controlled mode ([6e1b638](https://github.com/narmi/design_system/commit/6e1b638121b0f7b0f130f17cf7b386bac12b8cb4))

### [2.52.3](https://github.com/narmi/design_system/compare/v2.52.2...v2.52.3) (2023-08-01)

### Bug Fixes

- **dropdown:** ellipsize dropdown label ([716cb10](https://github.com/narmi/design_system/commit/716cb1057250d47d896a4d82a6e65498b84a042e))

### [2.52.2](https://github.com/narmi/design_system/compare/v2.52.1...v2.52.2) (2023-07-28)

### Bug Fixes

- **focus traps:** diable autofocus in Popover and Dialog ([1a6d390](https://github.com/narmi/design_system/commit/1a6d39073d85eb5afae8bae75e8d07cf4b254b60))

### [2.52.1](https://github.com/narmi/design_system/compare/v2.52.0...v2.52.1) (2023-07-25)

### Bug Fixes

- **tabs:** non-responsive tabs should not be flex ([c56d799](https://github.com/narmi/design_system/commit/c56d799d141216e60a19e426a71ca0b87e93a250))

## [2.52.0](https://github.com/narmi/design_system/compare/v2.51.0...v2.52.0) (2023-07-24)

### Features

- **toggle:** add enabled/disabled label for screen readers ([d45f77b](https://github.com/narmi/design_system/commit/d45f77be96feec760fda52007e166150f1a132bc))

## [2.51.0](https://github.com/narmi/design_system/compare/v2.50.1...v2.51.0) (2023-07-24)

### Features

- **checkbox:** Allow markdown ([5583667](https://github.com/narmi/design_system/commit/5583667f2afd0849ef784a5e96eec5fb69abe630))

### Bug Fixes

- **Checkbox:** Comments ([58d3da5](https://github.com/narmi/design_system/commit/58d3da5061daf344eb14e1dca80d0ab81469258e))
- **import:** import react-markdown properly ([9a80a95](https://github.com/narmi/design_system/commit/9a80a955329f4cd23084936279fc577314996579))
- **select:** Select must have id ([44f543a](https://github.com/narmi/design_system/commit/44f543a05a059a006a43ee2f15e6e481b8edbd1d))

### [2.50.1](https://github.com/narmi/design_system/compare/v2.50.0...v2.50.1) (2023-07-21)

### Bug Fixes

- **date input:** handle NaN selected date ([c020b6a](https://github.com/narmi/design_system/commit/c020b6ad3a8fa8a33c4b0075eb50a19af3095c33))

## [2.50.0](https://github.com/narmi/design_system/compare/v2.49.3...v2.50.0) (2023-07-21)

### Features

- **Typography:** darken secondary text; add thin Mullish weight ([c50dd57](https://github.com/narmi/design_system/commit/c50dd57143c1cc2608031bbd3c29c226362c0305))

### [2.49.3](https://github.com/narmi/design_system/compare/v2.49.2...v2.49.3) (2023-07-18)

### Bug Fixes

- **tabslist:** Tabslist scroll removal throwing error ([63a36d9](https://github.com/narmi/design_system/commit/63a36d97e5816e618538b100391547a5cf1f6eaf))

### [2.49.2](https://github.com/narmi/design_system/compare/v2.49.1...v2.49.2) (2023-07-12)

### Bug Fixes

- **Select:** use portalled popover element ([a7b1b42](https://github.com/narmi/design_system/commit/a7b1b4234d51a6f196549fa7bbdffe1e2d96334e))

### [2.49.1](https://github.com/narmi/design_system/compare/v2.49.0...v2.49.1) (2023-07-12)

### Bug Fixes

- **DatePicker:** Android mobile datepicker doesn't like backspace ([6a8d759](https://github.com/narmi/design_system/commit/6a8d759f1be088e0624bd2295ecd1d5caffde2ed))

## [2.49.0](https://github.com/narmi/design_system/compare/v2.48.0...v2.49.0) (2023-07-11)

### Features

- **button:** Create optional button input for ariaLabel ([7ef1b95](https://github.com/narmi/design_system/commit/7ef1b952d38bbea18ae8b274ac62a498659caf00))

## [2.48.0](https://github.com/narmi/design_system/compare/v2.47.5...v2.48.0) (2023-07-11)

### Features

- **tabs:** Create responsive tabs component ([5c74e54](https://github.com/narmi/design_system/commit/5c74e5479909b95c85297c3458dea72323ef78cd))

### [2.47.5](https://github.com/narmi/design_system/compare/v2.47.4...v2.47.5) (2023-07-11)

### Bug Fixes

- **tabs:** lift aria role for tabs up ([acfdd31](https://github.com/narmi/design_system/commit/acfdd31bb6e9fc7ffdcb54cba0ced0185305f7a3))

### [2.47.4](https://github.com/narmi/design_system/compare/v2.47.3...v2.47.4) (2023-07-11)

### Bug Fixes

- **tooltip:** add aria-label to tooltip trigger ([aafd106](https://github.com/narmi/design_system/commit/aafd10631ab7affbe433111b7055d580f8796741))

### [2.47.3](https://github.com/narmi/design_system/compare/v2.47.2...v2.47.3) (2023-07-10)

### Bug Fixes

- **radio:** set check icon to presentation role ([3ddd15c](https://github.com/narmi/design_system/commit/3ddd15c07d1eabb1c57bc0da97fa7afb4819835b))

### [2.47.2](https://github.com/narmi/design_system/compare/v2.47.1...v2.47.2) (2023-07-10)

### Bug Fixes

- **FormSection:** update styling to better suit design use case ([78bed9e](https://github.com/narmi/design_system/commit/78bed9e075af06f38aabe4649e73ea881a9a40d1))

### [2.47.1](https://github.com/narmi/design_system/compare/v2.47.0...v2.47.1) (2023-06-29)

### Bug Fixes

- **IconButton:** export IconButton in index.js ([33e580c](https://github.com/narmi/design_system/commit/33e580c7ff4ec48f8722ccb8f4390272ca32b05d))

## [2.47.0](https://github.com/narmi/design_system/compare/v2.46.3...v2.47.0) (2023-06-28)

### Features

- **Popover:** add alignment prop for more position control ([beb557a](https://github.com/narmi/design_system/commit/beb557aa12dff01d8344c94f894de53774f84203))
- **IconButton:** add new component, `IconButton`

### [2.46.3](https://github.com/narmi/design_system/compare/v2.46.2...v2.46.3) (2023-06-27)

### Bug Fixes

- **TextInput:** make clearInput call onChange ([62f8b23](https://github.com/narmi/design_system/commit/62f8b230ed8010e143a505d39b96e60ebd3ce26c))

### [2.46.2](https://github.com/narmi/design_system/compare/v2.46.1...v2.46.2) (2023-06-26)

### Bug Fixes

- **LoadingShim:** make loading visual smaller ([bb0e713](https://github.com/narmi/design_system/commit/bb0e713aecb68d8a20008e4191d33d04d3457318))

### [2.46.1](https://github.com/narmi/design_system/compare/v2.46.0...v2.46.1) (2023-06-12)

### Bug Fixes

- **Radio:** add aria-label ([5b4dc81](https://github.com/narmi/design_system/commit/5b4dc81f735933d12dec11930468d7e2a9226feb))

## [2.46.0](https://github.com/narmi/design_system/compare/v2.45.1...v2.46.0) (2023-05-12)

### Features

- **TextInput:** add support for clear input icon ([3c16c68](https://github.com/narmi/design_system/commit/3c16c686c03042dc8235e24bab90e4e7ce8dcb9d))

### [2.45.1](https://github.com/narmi/design_system/compare/v2.45.0...v2.45.1) (2023-05-09)

### Bug Fixes

- **dist:** add deprecations json to dist/ ([bef439d](https://github.com/narmi/design_system/commit/bef439d40e72af665e0b057f4f8ffc49b2d7eff6))

## [2.45.0](https://github.com/narmi/design_system/compare/v2.44.0...v2.45.0) (2023-05-03)

### Features

- Support React 18 consumers ([c35f79c](https://github.com/narmi/design_system/commit/c35f79c15cd0b28b44a3f1c0b6f76852104059bd))

## [2.44.0](https://github.com/narmi/design_system/compare/v2.43.8...v2.44.0) (2023-04-12)

### Features

- **icons:** inline icon font asset ([d597930](https://github.com/narmi/design_system/commit/d5979308a11ac49c785720d00503ccee9bc3e0d4))

### [2.43.8](https://github.com/narmi/design_system/compare/v2.43.7...v2.43.8) (2023-04-05)

### Bug Fixes

- **TextInput:** fix placeholder color ([7b9042e](https://github.com/narmi/design_system/commit/7b9042e7f7a97db1351aa1f09988d7beaf875400))

### [2.43.7](https://github.com/narmi/design_system/compare/v2.43.6...v2.43.7) (2023-03-28)

### Bug Fixes

- **base-styles:** skip ink on text underline globally ([306812d](https://github.com/narmi/design_system/commit/306812db9c4260d1b82c6d5627587e347779706d))

### [2.43.6](https://github.com/narmi/design_system/compare/v2.43.5...v2.43.6) (2023-03-28)

### Bug Fixes

- increase button border radius size on mobile ([07e453d](https://github.com/narmi/design_system/commit/07e453dde8e258f491f475f72aa00a4f19d455ce))

### [2.43.5](https://github.com/narmi/design_system/compare/v2.43.4...v2.43.5) (2023-03-20)

### Bug Fixes

- **Button, Checkbox, TextInput:** add aria-label ([43d581c](https://github.com/narmi/design_system/commit/43d581cb9f16e845f6a5d07875ac4f0b6e05f7e5))

### [2.43.4](https://github.com/narmi/design_system/compare/v2.43.3...v2.43.4) (2023-03-10)

### Bug Fixes

- **Popover:** only open with Enter key on trigger event ([8467735](https://github.com/narmi/design_system/commit/84677353518ba5cd52563d8a48aa497fab0f3798))

### [2.43.3](https://github.com/narmi/design_system/compare/v2.43.2...v2.43.3) (2023-03-10)

### Bug Fixes

- **Dialog:** remove min-height of dialog ([f0c84fb](https://github.com/narmi/design_system/commit/f0c84fb93856f4ae4a2d0c3e41218ba6709623cf))

### [2.43.2](https://github.com/narmi/design_system/compare/v2.43.1...v2.43.2) (2023-03-09)

### Bug Fixes

- RadioButtons and Checkbox card kinds use bold text ([1f20d54](https://github.com/narmi/design_system/commit/1f20d54c193c210f606732657e888c34ffb0602c))

### [2.43.1](https://github.com/narmi/design_system/compare/v2.43.0...v2.43.1) (2023-03-02)

### Bug Fixes

- **DropdownTrigger:** set explicit text color for value ([19e4880](https://github.com/narmi/design_system/commit/19e4880ac47b36ec892f60e23aa7e2f958a2781c))

## [2.43.0](https://github.com/narmi/design_system/compare/v2.42.4...v2.43.0) (2023-03-02)

### Features

- **FormSection:** add FormSection component ([47e0cc8](https://github.com/narmi/design_system/commit/47e0cc83a0a2d2d00fd3dde60dc06c21669ad2d7))

### [2.42.4](https://github.com/narmi/design_system/compare/v2.42.3...v2.42.4) (2023-03-01)

### Bug Fixes

- **Select:** prevent chevron from overlapping other open popovers ([cde33f8](https://github.com/narmi/design_system/commit/cde33f840bd62cc3daef597b754d1d1ae9101d77))

### [2.42.3](https://github.com/narmi/design_system/compare/v2.42.2...v2.42.3) (2023-03-01)

### Bug Fixes

- **icon:** make 'business' and 'profiles' accept custom color ([69c36d5](https://github.com/narmi/design_system/commit/69c36d57eb1789696b4d7649826dda8557001bf1))

### [2.42.2](https://github.com/narmi/design_system/compare/v2.42.1...v2.42.2) (2023-03-01)

### Bug Fixes

- **Select:** minor style changes ([a96e81c](https://github.com/narmi/design_system/commit/a96e81ca4d16593093e2e67abec4b090581b7e7c))

### [2.42.1](https://github.com/narmi/design_system/compare/v2.42.0...v2.42.1) (2023-03-01)

### Bug Fixes

- **ContentCard:** thicken border of selected interactive card ([4389f6a](https://github.com/narmi/design_system/commit/4389f6a523d71680eda428cc5a50f0083de27e45))

## [2.42.0](https://github.com/narmi/design_system/compare/v2.41.0...v2.42.0) (2023-02-28)

### Features

- **Button:** add isLoading prop for disabled loading state ([31923a6](https://github.com/narmi/design_system/commit/31923a6c085b4e6ca1052e38bf22d4f309a34f52))

## [2.41.0](https://github.com/narmi/design_system/compare/v2.40.2...v2.41.0) (2023-02-27)

### Features

- **icons:** Add 'profile' and 'business' icons ([1437e6b](https://github.com/narmi/design_system/commit/1437e6b2da3107b9323f7d314ed07a1c64bb7727))

### [2.40.2](https://github.com/narmi/design_system/compare/v2.40.1...v2.40.2) (2023-02-23)

### Bug Fixes

- **select:** correctly render with less than two options ([cc16e51](https://github.com/narmi/design_system/commit/cc16e51272c6deff485d3aeed1f93365d1220fda))

### [2.40.1](https://github.com/narmi/design_system/compare/v2.40.0...v2.40.1) (2023-02-18)

### Bug Fixes

- **DateInput:** format onChange callback based on useIsoChange prop ([718588a](https://github.com/narmi/design_system/commit/718588acb5df9f3b6fb2f7fe8eb505cb4339ce2c))

## [2.40.0](https://github.com/narmi/design_system/compare/v2.39.3...v2.40.0) (2023-02-17)

### Features

- **icons:** Add 'logo-remitly' icon ([b6c49da](https://github.com/narmi/design_system/commit/b6c49da0c31038a5cea50903108c01c786e27b6c))

### [2.39.3](https://github.com/narmi/design_system/compare/v2.39.2...v2.39.3) (2023-02-14)

### Bug Fixes

- **Input:** error color wins against focus color ([0cbaed2](https://github.com/narmi/design_system/commit/0cbaed2553c7b2556addca0f671969ccd1180057))

### [2.39.2](https://github.com/narmi/design_system/compare/v2.39.1...v2.39.2) (2023-02-08)

### Bug Fixes

- **formatNumber:** Always format numbers with 2 decimal places ([8fb1800](https://github.com/narmi/design_system/commit/8fb1800fff455cd96c01cb2d7448da07563d9b15))

### [2.39.1](https://github.com/narmi/design_system/compare/v2.39.0...v2.39.1) (2023-02-02)

### Bug Fixes

- **Tag:** change `grey` Tag to `subdued-secondary` ([e6fab53](https://github.com/narmi/design_system/commit/e6fab5398216d70a05e84086166f57b736eca7f5))

## [2.39.0](https://github.com/narmi/design_system/compare/v2.38.1...v2.39.0) (2023-02-01)

### Features

- **Tag:** add new `grey` kind ([a47e822](https://github.com/narmi/design_system/commit/a47e8223a1d17f4b87d42e2fb5f8dc2f9893f302))

### [2.38.1](https://github.com/narmi/design_system/compare/v2.38.0...v2.38.1) (2023-02-01)

### Bug Fixes

- **Drawer:** update navigation panel design ([442d496](https://github.com/narmi/design_system/commit/442d49687d549a72a01576e865f051381802c533))

## [2.38.0](https://github.com/narmi/design_system/compare/v2.37.1...v2.38.0) (2023-01-23)

### Features

- **Drawer:** allow popovers within Drawer by decreasing z-index ([be77c89](https://github.com/narmi/design_system/commit/be77c89c951623cfde347823d4e55c42ff9c8986))

### [2.37.1](https://github.com/narmi/design_system/compare/v2.37.0...v2.37.1) (2023-01-20)

### Bug Fixes

- **radiobuttons:** Decrease padding between option and text ([3112ba2](https://github.com/narmi/design_system/commit/3112ba213bab2ced8e12a567b6467087e9977f6b))

## [2.37.0](https://github.com/narmi/design_system/compare/v2.36.1...v2.37.0) (2023-01-05)

### Features

- **Tag:** add success, warn and error kinds ([d210588](https://github.com/narmi/design_system/commit/d21058865fabee60c1f8d9292ec0409b5a59cc36))

### [2.36.1](https://github.com/narmi/design_system/compare/v2.36.0...v2.36.1) (2023-01-05)

### Bug Fixes

- **Tabs:** set selected tab's font weight to semibold ([cf24522](https://github.com/narmi/design_system/commit/cf24522e125f424bf83d73660cb1a4692770d88d))

## [2.36.0](https://github.com/narmi/design_system/compare/v2.35.2...v2.36.0) (2022-12-21)

### Features

- **Drawer:** add Drawer component ([235fec9](https://github.com/narmi/design_system/commit/235fec9adf0a430bea0ef260303df4e463374fdd))

### [2.35.2](https://github.com/narmi/design_system/compare/v2.35.1...v2.35.2) (2022-11-22)

### Bug Fixes

- **icons:** update list of mobile-compatible icons ([a74793b](https://github.com/narmi/design_system/commit/a74793bc83cedd14e4d830d42eaf7f4a64c39636))

### [2.35.1](https://github.com/narmi/design_system/compare/v2.35.0...v2.35.1) (2022-11-22)

### Bug Fixes

- **Checkbox:** correct styling for hover and focus states ([cacd269](https://github.com/narmi/design_system/commit/cacd2690335d6a1a318a39d6807d871052128aee))

## [2.35.0](https://github.com/narmi/design_system/compare/v2.34.1...v2.35.0) (2022-11-18)

### Features

- **Button:** add `xs` size option ([5d592d3](https://github.com/narmi/design_system/commit/5d592d379fec2cdd864780c2b0bb12bf95079c0e)), closes [/github.com/narmi/design_system/pull/852#pullrequestreview-1186812380](https://github.com/narmi//github.com/narmi/design_system/pull/852/issues/pullrequestreview-1186812380)

### [2.34.1](https://github.com/narmi/design_system/compare/v2.34.0...v2.34.1) (2022-11-14)

### Bug Fixes

- **Checkbox,RadioButtons:** specify label font weights ([a414975](https://github.com/narmi/design_system/commit/a41497521e23211a0b5d9ede88851fb43b9c028b))

## [2.34.0](https://github.com/narmi/design_system/compare/v2.33.1...v2.34.0) (2022-10-28)

### Features

- **Combobox:** use react-laag positioning engine for dropdown ([d0526b5](https://github.com/narmi/design_system/commit/d0526b52b0189bfc836dcdd93d07db6ac84765a8))

### [2.33.1](https://github.com/narmi/design_system/compare/v2.33.0...v2.33.1) (2022-10-26)

### Bug Fixes

- **Checkbox:** checkbox itself should have error border if in error state ([686fc1a](https://github.com/narmi/design_system/commit/686fc1aea988e16312a3c3368700e907802f1f3c))

## [2.33.0](https://github.com/narmi/design_system/compare/v2.32.0...v2.33.0) (2022-10-26)

### Features

- **icons:** add list of mobile-compatible icons to the built dist ([597b1f8](https://github.com/narmi/design_system/commit/597b1f8ad34f689a24c00709f752b8b7db4c9bfc))

## [2.32.0](https://github.com/narmi/design_system/compare/v2.31.0...v2.32.0) (2022-10-26)

### Features

- **icons:** document mobile-compatible icons ([7781d2d](https://github.com/narmi/design_system/commit/7781d2d2efc822d1ae2f29cebf664d3e122cdb8d))

## [2.31.0](https://github.com/narmi/design_system/compare/v2.30.0...v2.31.0) (2022-10-25)

### Features

- **Checkbox:** add error prop to display error beneath checkbox ([f313524](https://github.com/narmi/design_system/commit/f313524ed07403a267e65508601ff6ccf1f4e9cf))

## [2.30.0](https://github.com/narmi/design_system/compare/v2.29.5...v2.30.0) (2022-10-18)

### Features

- **icons:** add zelle outline icon ([baf4b58](https://github.com/narmi/design_system/commit/baf4b58b8db768018c3722a6e9be25adc12390b6))

### [2.29.5](https://github.com/narmi/design_system/compare/v2.29.4...v2.29.5) (2022-10-11)

### Bug Fixes

- **TextInput:** add `aria-label` property as a11y fallback ([910832f](https://github.com/narmi/design_system/commit/910832f8c5126e4deef4dfcb354a447a9f92ac43))

### [2.29.4](https://github.com/narmi/design_system/compare/v2.29.3...v2.29.4) (2022-10-03)

### Bug Fixes

- **TextInput:** prevent global CSS from modifying input height ([c62b3a5](https://github.com/narmi/design_system/commit/c62b3a5ceb5e83862c5a07e30d701fa66d219acc))

### [2.29.3](https://github.com/narmi/design_system/compare/v2.29.2...v2.29.3) (2022-10-03)

### Bug Fixes

- **RadioButtons:** card-style radio buttons should have font weight bold and color theme primary ([730a810](https://github.com/narmi/design_system/commit/730a810dbede941b3866777a16fb71f2b147c33c))

### [2.29.2](https://github.com/narmi/design_system/compare/v2.29.1...v2.29.2) (2022-10-03)

### Bug Fixes

- **RadioButtons:** spacing should exist between the last option and an error, if one exists. ([dfe1057](https://github.com/narmi/design_system/commit/dfe1057625e5a0986709b042e52308337d160816))

### [2.29.1](https://github.com/narmi/design_system/compare/v2.29.0...v2.29.1) (2022-10-01)

### Bug Fixes

- **RadioButtons:** don't show bottom margin on last radio button option ([178d8d6](https://github.com/narmi/design_system/commit/178d8d6b2f242233bb19af20e61669db9f295825))

## [2.29.0](https://github.com/narmi/design_system/compare/v2.28.0...v2.29.0) (2022-09-28)

### Features

- **icons:** add 9 new icons for MX categories ([fc26f46](https://github.com/narmi/design_system/commit/fc26f46b6e54871272486fa3bb5f1e2e3edf0c2d))

## [2.28.0](https://github.com/narmi/design_system/compare/v2.27.7...v2.28.0) (2022-09-23)

### Features

- **helper-casses:** add theme color variants for fontColor and bgColor ([96f41f8](https://github.com/narmi/design_system/commit/96f41f8a67c7fb228da298613ab81269cc114ff5))

### [2.27.7](https://github.com/narmi/design_system/compare/v2.27.6...v2.27.7) (2022-09-22)

### Bug Fixes

- **RadioButtons:** adjust spacing and border widths ([1d4ad5e](https://github.com/narmi/design_system/commit/1d4ad5e1cf4cef6d1798c01b5c7a7fecc3c91bb7))

### [2.27.6](https://github.com/narmi/design_system/compare/v2.27.5...v2.27.6) (2022-08-31)

### Bug Fixes

- **TruncatedAccount:** show full account name in `title` on hover ([089c938](https://github.com/narmi/design_system/commit/089c938971692a203004e1b17fc21544432e2a7d))

### [2.27.5](https://github.com/narmi/design_system/compare/v2.27.4...v2.27.5) (2022-08-31)

### Bug Fixes

- **Tooltip:** allow SSR by using default `container` option of `useLayer` ([3fd8d0a](https://github.com/narmi/design_system/commit/3fd8d0a5f2ad31746e1d16084fc74f6508d8ad44))

### [2.27.4](https://github.com/narmi/design_system/compare/v2.27.3...v2.27.4) (2022-08-08)

### Bug Fixes

- **RadioButtons:** set radio backgrounds to white ([d349697](https://github.com/narmi/design_system/commit/d349697f36845931a8282e4d18d29a34b714428c))

### [2.27.3](https://github.com/narmi/design_system/compare/v2.27.2...v2.27.3) (2022-08-07)

### Bug Fixes

- **TextInput:** ensure autofill styling doesn't overlap floating label ([3480c86](https://github.com/narmi/design_system/commit/3480c86424f12ba069fdb56f7896dd88053c92a4))

### [2.27.2](https://github.com/narmi/design_system/compare/v2.27.1...v2.27.2) (2022-08-05)

### Bug Fixes

- **Select:** cover deselection case in controlled mode ([9107832](https://github.com/narmi/design_system/commit/910783221ccb53c371187b7d801c463c64368dda))

### [2.27.1](https://github.com/narmi/design_system/compare/v2.27.0...v2.27.1) (2022-07-29)

### Bug Fixes

- **icons:** make all glyphs equal width; pixel hint and center all shapes ([7c3d41c](https://github.com/narmi/design_system/commit/7c3d41c52140ee4c343cd90eeaa4b6ca8f4cd1b5))

## [2.27.0](https://github.com/narmi/design_system/compare/v2.26.1...v2.27.0) (2022-07-26)

### Features

- **tokens:** generate dist for react native web ([38b53f9](https://github.com/narmi/design_system/commit/38b53f9cbf577205ca655bdba01accc63eb1607c))

### [2.26.1](https://github.com/narmi/design_system/compare/v2.26.0...v2.26.1) (2022-07-25)

### Bug Fixes

- **DropdownTrigger:** set `type` attribute on button element ([b4c88dc](https://github.com/narmi/design_system/commit/b4c88dc08221c984f7a3b95d2681987fcec0f2d4))

## [2.26.0](https://github.com/narmi/design_system/compare/v2.25.0...v2.26.0) (2022-07-21)

### Features

- **Combobox:** add `inputValue` prop to enable fully controlled input ([e2d6970](https://github.com/narmi/design_system/commit/e2d6970076e4ed344daa6b4177eba514f7be961f))
- **RadioButtons:** add `error` prop to support RadioButtons error state ([9134b91](https://github.com/narmi/design_system/commit/9134b912acb2ccf5ce14de846cfe0cf0ecb15d1e))

## [2.25.0](https://github.com/narmi/design_system/compare/v2.24.0...v2.25.0) (2022-07-20)

### Features

- **Button:** add `size` prop to support size variants ([7f1ceca](https://github.com/narmi/design_system/commit/7f1ceca55204e4bd4be14724a7e61083d0289a92))

## [2.24.0](https://github.com/narmi/design_system/compare/v2.23.2...v2.24.0) (2022-07-15)

### Features

- **fonts:** add xxs font size (and helper class) ([75322a9](https://github.com/narmi/design_system/commit/75322a99b187849e10b7ecc43a83b868b3bb3464))

### [2.23.2](https://github.com/narmi/design_system/compare/v2.23.1...v2.23.2) (2022-07-11)

### Bug Fixes

- **TextInput:** prevent descenders in floating label from being cut off ([7ed2020](https://github.com/narmi/design_system/commit/7ed2020ad1ee9de0f12ab6f03ade634273aa8063))

### [2.23.1](https://github.com/narmi/design_system/compare/v2.23.0...v2.23.1) (2022-07-11)

### Bug Fixes

- **Pagination:** fix unselected page number color ([ad29994](https://github.com/narmi/design_system/commit/ad29994eb46406cf9c157ba08f1fd4f34c52be80))

## [2.23.0](https://github.com/narmi/design_system/compare/v2.22.0...v2.23.0) (2022-07-06)

### Features

- **Toggle:** add `isActive` prop to `Toggle` (fully controlled) ([060cc74](https://github.com/narmi/design_system/commit/060cc74f0ad1cf7a4ec2b5029cd52ef3221f0072))

## [2.22.0](https://github.com/narmi/design_system/compare/v2.21.2...v2.22.0) (2022-07-06)

### Features

- **TruncatedAccount:** add `TruncatedAccount` component ([8c83aa7](https://github.com/narmi/design_system/commit/8c83aa773b1f59a2fd875368a91905f18098dabb))

### [2.21.2](https://github.com/narmi/design_system/compare/v2.21.1...v2.21.2) (2022-07-01)

### Bug Fixes

- **icons:** add icon aliases for mobile support ([fe02052](https://github.com/narmi/design_system/commit/fe0205240dfa68e8622d4faaee53b25b48bdd4bd))

### [2.21.1](https://github.com/narmi/design_system/compare/v2.21.0...v2.21.1) (2022-06-24)

### Bug Fixes

- **icons:** include ttf and woff font assets in dist for mobile ([3b2ca54](https://github.com/narmi/design_system/commit/3b2ca54c751996a1e1634db913409b7de8ccaf4b))

## [2.21.0](https://github.com/narmi/design_system/compare/v2.20.1...v2.21.0) (2022-06-23)

### Features

- **icons:** add `security` and `feed` shapes to cover mobile UI ([6a141ad](https://github.com/narmi/design_system/commit/6a141adc64185bfb3475d778f131ec2f5fb9fbf5))

### [2.20.1](https://github.com/narmi/design_system/compare/v2.20.0...v2.20.1) (2022-06-21)

### Bug Fixes

- minor styling tweaks for `Tabs` and `Dialog` ([676693d](https://github.com/narmi/design_system/commit/676693d6ff11a897ad818ad552718e052ea5744d))

## [2.20.0](https://github.com/narmi/design_system/compare/v2.19.2...v2.20.0) (2022-06-14)

### Features

- **Combobox:** add autocomplete Combobox component ([f07b1a8](https://github.com/narmi/design_system/commit/f07b1a87b47fc147118160240df360a4f5f8e85d))

### [2.19.2](https://github.com/narmi/design_system/compare/v2.19.1...v2.19.2) (2022-06-10)

### Bug Fixes

- **icons:** inline icon assets ([5ea4754](https://github.com/narmi/design_system/commit/5ea4754dfa83c2bb5303c1fe0354daa26e19cc19))

### [2.19.1](https://github.com/narmi/design_system/compare/v2.19.0...v2.19.1) (2022-06-07)

### Bug Fixes

- update unshimmed legacy theme vars ([25fb8ab](https://github.com/narmi/design_system/commit/25fb8ab259c39c89f19b4b50b25703cee0c24e85))

## [2.19.0](https://github.com/narmi/design_system/compare/v2.18.2...v2.19.0) (2022-06-01)

### Features

- add prop to all components ([61aff40](https://github.com/narmi/design_system/commit/61aff40de3ea1842988ae2ba970e57605181adde))

### [2.18.2](https://github.com/narmi/design_system/compare/v2.18.1...v2.18.2) (2022-05-27)

### Bug Fixes

- **formatting:** Expect decimal representation in backfall percent formatter ([c333af4](https://github.com/narmi/design_system/commit/c333af409cec2561f7f49ff1d123d2aa996c23f1))

### [2.18.1](https://github.com/narmi/design_system/compare/v2.18.0...v2.18.1) (2022-05-24)

### Bug Fixes

- **Checkbox:** fix fully controlled mode via prop ([e3a17fa](https://github.com/narmi/design_system/commit/e3a17fafc15c0ff5866d830d37e2180be58929f5))

## [2.18.0](https://github.com/narmi/design_system/compare/v2.17.1...v2.18.0) (2022-05-17)

### Features

- **helper-classes:** add xxl spacing size ([4672a2c](https://github.com/narmi/design_system/commit/4672a2ca2cf68290b737f375d98d31a067dfbca3))

### [2.17.1](https://github.com/narmi/design_system/compare/v2.17.0...v2.17.1) (2022-05-17)

### Bug Fixes

- **Button:** restrict hover underlines to text label ([cdef21b](https://github.com/narmi/design_system/commit/cdef21bb1855652b04d95bc5d99c5084e9cdcceb))

## [2.17.0](https://github.com/narmi/design_system/compare/v2.16.1...v2.17.0) (2022-05-17)

### Features

- **RadioButtons:** set fully controlled mode when prop is passed ([688a905](https://github.com/narmi/design_system/commit/688a905deab2d5055a93b4ef2318ac2d24eae2bf))

### [2.16.1](https://github.com/narmi/design_system/compare/v2.16.0...v2.16.1) (2022-05-12)

### Bug Fixes

- **ContentCard:** deprecate ; use prop for variants ([b679912](https://github.com/narmi/design_system/commit/b679912d9c359d839dbe8670f47688abf9712a7f))
- **TextArea:** deprecate prop; use moving forward ([f491380](https://github.com/narmi/design_system/commit/f4913808c1d15f1d1a31ad4545de13c49cac2b8a))

## [2.16.0](https://github.com/narmi/design_system/compare/v2.15.4...v2.16.0) (2022-05-11)

### Features

- **Select:** add checkmark to selected item in menu list ([7351890](https://github.com/narmi/design_system/commit/7351890ad611c52eff6d53caff7ebaaafbc65958))

### [2.15.4](https://github.com/narmi/design_system/compare/v2.15.3...v2.15.4) (2022-05-11)

### Bug Fixes

- **Select:** fix children filtering for SSR & React 17 ([5704b72](https://github.com/narmi/design_system/commit/5704b72514ae38e1d5f689836ef495a018d3fda6))

### [2.15.3](https://github.com/narmi/design_system/compare/v2.15.2...v2.15.3) (2022-05-10)

### Bug Fixes

- **Card fields:** match design spec for card variants of radios and checkbox ([ea2b07a](https://github.com/narmi/design_system/commit/ea2b07a97beea1e129110bc8b1612eac2fe8bd9f))

### [2.15.2](https://github.com/narmi/design_system/compare/v2.15.1...v2.15.2) (2022-05-10)

### Bug Fixes

- **ContentCard:** update styles to match design specs ([8187f9c](https://github.com/narmi/design_system/commit/8187f9ce7ca1dbc1fa775927387b2725f34f99d8))

### [2.15.1](https://github.com/narmi/design_system/compare/v2.15.0...v2.15.1) (2022-05-10)

### Bug Fixes

- **Select:** enable SSR ([a3c139f](https://github.com/narmi/design_system/commit/a3c139fe47ee34625ef40d255e5303c21f8dd633))

## [2.15.0](https://github.com/narmi/design_system/compare/v2.14.6...v2.15.0) (2022-05-10)

### Features

- **TextInput:** add icon support to TextInput ([ea8975a](https://github.com/narmi/design_system/commit/ea8975a094e0f3d68c9f5c9abb4eccc41ea1a6fb))

### [2.14.6](https://github.com/narmi/design_system/compare/v2.14.5...v2.14.6) (2022-05-09)

### Bug Fixes

- **TextInput:** force wrap long lines ([eb5a15a](https://github.com/narmi/design_system/commit/eb5a15a26fce4b99db504f8e8f696fcee561b8cd))

### [2.14.5](https://github.com/narmi/design_system/compare/v2.14.4...v2.14.5) (2022-05-02)

### Bug Fixes

- **numberformat:** Add native JS failover ([b7bde22](https://github.com/narmi/design_system/commit/b7bde228f323e8c6e5451968c03901c32c2ced16))

### [2.14.4](https://github.com/narmi/design_system/compare/v2.14.3...v2.14.4) (2022-05-02)

### Bug Fixes

- **RadioButtons/Checkbox:** explicitly set font size ([ed6ab6c](https://github.com/narmi/design_system/commit/ed6ab6c1f9522d51b2de3c74841d1d05081fef61))

### [2.14.3](https://github.com/narmi/design_system/compare/v2.14.2...v2.14.3) (2022-05-02)

### Bug Fixes

- **numberformat:** Catch error in case of browser unsupported currency format ([c4863d0](https://github.com/narmi/design_system/commit/c4863d0ebf18f27f12bd86618f4c9cc6785427a8))

### [2.14.2](https://github.com/narmi/design_system/compare/v2.14.1...v2.14.2) (2022-04-26)

### Bug Fixes

- **Tooltip:** fix `maxWidth` prop ([dd6105f](https://github.com/narmi/design_system/commit/dd6105f2265a0a781c3d14ea83f4f62d2647dac5))

### [2.14.1](https://github.com/narmi/design_system/compare/v2.14.0...v2.14.1) (2022-04-26)

### Bug Fixes

- **Checkbox:** forward event to onChange ([11ccd18](https://github.com/narmi/design_system/commit/11ccd18bbffa0f426d31277db99478851b87a760))

## [2.14.0](https://github.com/narmi/design_system/compare/v2.13.0...v2.14.0) (2022-04-22)

### Features

- **icons:** add `car`, `student`, `signal`, `question`, and `hand-spock` ([d6c50fc](https://github.com/narmi/design_system/commit/d6c50fc4d4c84bdf7c30d38651f908130137f8bc))

## [2.13.0](https://github.com/narmi/design_system/compare/v2.12.1...v2.13.0) (2022-04-13)

### Features

- **Dialog:** use takeover modal for mobile sized screens ([0d3da0e](https://github.com/narmi/design_system/commit/0d3da0e9e8365e7697ca0ed6f0602a744e26ccd8))

### [2.12.1](https://github.com/narmi/design_system/compare/v2.12.0...v2.12.1) (2022-04-13)

### Bug Fixes

- **Tag:** adjust sizes on variants ([10bf1f7](https://github.com/narmi/design_system/commit/10bf1f7ad5bbc69722695e12e964c258c009f5d3))

## [2.12.0](https://github.com/narmi/design_system/compare/v2.11.2...v2.12.0) (2022-04-08)

### Features

- **Radiobuttons:** add `card` variant ([ad98fb6](https://github.com/narmi/design_system/commit/ad98fb6da9aeb09d7d941f04efc1e999898bdcf2))

### [2.11.2](https://github.com/narmi/design_system/compare/v2.11.1...v2.11.2) (2022-04-08)

### Bug Fixes

- **Select:** minor style fixes; show example in Dialog ([f480546](https://github.com/narmi/design_system/commit/f480546a5b485a7a312b26e427e9d2754726a968))

### [2.11.1](https://github.com/narmi/design_system/compare/v2.11.0...v2.11.1) (2022-04-06)

### Bug Fixes

- **Tag:** font size should be xs ([a21be51](https://github.com/narmi/design_system/commit/a21be51b0c474656c81a8836be9005b42a40fac3))

## [2.11.0](https://github.com/narmi/design_system/compare/v2.10.0...v2.11.0) (2022-04-06)

### Features

- **Select:** add `value` prop to enable fully controlled mode ([44a443f](https://github.com/narmi/design_system/commit/44a443ffb58bb2b48182efc5f76f4f2c478a7a74))

## [2.10.0](https://github.com/narmi/design_system/compare/v2.9.0...v2.10.0) (2022-04-05)

### Features

- **Checkbox:** add `card` variant ([d0b52c5](https://github.com/narmi/design_system/commit/d0b52c5383a18beaebcc4be46b02e683d03fa0c8))

## [2.9.0](https://github.com/narmi/design_system/compare/v2.8.0...v2.9.0) (2022-03-31)

### Features

- **Tabs:** add `xPadding` prop to `Tabs.TabsList` ([68ae4a0](https://github.com/narmi/design_system/commit/68ae4a076b62236261a4a4bd38642d0fd09f3ccf))

## [2.8.0](https://github.com/narmi/design_system/compare/v2.7.4...v2.8.0) (2022-03-31)

### Features

- **Button:** add `kind="negative"` for negating action buttons ([0809841](https://github.com/narmi/design_system/commit/0809841f6674ffe8a446000a004a94c9e5d41657))

### [2.7.4](https://github.com/narmi/design_system/compare/v2.7.3...v2.7.4) (2022-03-31)

### Bug Fixes

- **Tag:** bump font size; fix height to 26px ([434fd2a](https://github.com/narmi/design_system/commit/434fd2a0a1dc5d6642912185450b7b8356d84722))

### [2.7.3](https://github.com/narmi/design_system/compare/v2.7.2...v2.7.3) (2022-03-31)

### Bug Fixes

- **Checkbox:** enable keyboard navigation for a11y ([75ce0d0](https://github.com/narmi/design_system/commit/75ce0d048e56d8c64fe48f08c26641cdf6a2033b))

### [2.7.2](https://github.com/narmi/design_system/compare/v2.7.1...v2.7.2) (2022-03-31)

### Bug Fixes

- **Button:** use secondary theme color for plain button ([a227ef9](https://github.com/narmi/design_system/commit/a227ef90e5271dc93205d6f6605a249c9f560918))

### [2.7.1](https://github.com/narmi/design_system/compare/v2.7.0...v2.7.1) (2022-03-31)

### Bug Fixes

- **RadioButtons:** fix keyboard navigation for a11y ([9376301](https://github.com/narmi/design_system/commit/9376301ddc740eabc6c8c8fd47a3e9cb33b061db))

## [2.7.0](https://github.com/narmi/design_system/compare/v2.6.1...v2.7.0) (2022-03-30)

### Features

- **ContentCard:** add ContentCard ([5f19bec](https://github.com/narmi/design_system/commit/5f19bec5729cc1ec4c9f224caf76c6e58dc20169))

### [2.6.1](https://github.com/narmi/design_system/compare/v2.6.0...v2.6.1) (2022-03-29)

### Bug Fixes

- **Toggle:** allow accessible labelling of Toggles ([39e0e28](https://github.com/narmi/design_system/commit/39e0e282c17eee2d40f41a8254054f748d52189e))

## [2.6.0](https://github.com/narmi/design_system/compare/v2.5.0...v2.6.0) (2022-03-25)

### Features

- **Select:** add `Select` component ([4ebc061](https://github.com/narmi/design_system/commit/4ebc06148e5bfc6f10121ef5519274d0c87f80ab))

## [2.5.0](https://github.com/narmi/design_system/compare/v2.4.1...v2.5.0) (2022-03-24)

### Features

- **DropdownTrigger:** add component for triggering popovers ([678ee0b](https://github.com/narmi/design_system/commit/678ee0be629a4b119e58fc3e257a587376986116))

### [2.4.1](https://github.com/narmi/design_system/compare/v2.4.0...v2.4.1) (2022-03-24)

### Bug Fixes

- **Popover:** add focus trap for a11y ([7952529](https://github.com/narmi/design_system/commit/7952529c40550ccd616cd04627b9246cd45ddba2))

## [2.4.0](https://github.com/narmi/design_system/compare/v2.3.4...v2.4.0) (2022-03-22)

### Features

- **helper-classes:** add border helpers ([5c84f3b](https://github.com/narmi/design_system/commit/5c84f3b6921a0831e91d2f9887a93c30339c7a4d))

### [2.3.4](https://github.com/narmi/design_system/compare/v2.3.3...v2.3.4) (2022-03-21)

### Bug Fixes

- **Button:** make secondary hover color consistent in all contexts ([e28ea39](https://github.com/narmi/design_system/commit/e28ea3988f3902e8bc0762c15377ed242b658c2f))

### [2.3.3](https://github.com/narmi/design_system/compare/v2.3.2...v2.3.3) (2022-03-21)

### Bug Fixes

- **Dialog:** add focus trap to prevent focusing hidden elements ([1e970c8](https://github.com/narmi/design_system/commit/1e970c88dca55b10f35fca1a94b462a1ed599519))

### [2.3.2](https://github.com/narmi/design_system/compare/v2.3.1...v2.3.2) (2022-03-16)

### Bug Fixes

- **Button:** remove uncessary role attr; update docs for anchor buttons ([f72784f](https://github.com/narmi/design_system/commit/f72784f62a7357180f5dcfb8db6c23a1122cf868))

### [2.3.1](https://github.com/narmi/design_system/compare/v2.3.0...v2.3.1) (2022-03-16)

### Bug Fixes

- **peers:** allow React 17 as a peer dependency ([64ba6f0](https://github.com/narmi/design_system/commit/64ba6f058e8477bfa3337c6cf00b7f5f400ed2af))

## [2.3.0](https://github.com/narmi/design_system/compare/v2.2.7...v2.3.0) (2022-03-14)

### Features

- **helper-classes:** add text flow control helpers ([d984d85](https://github.com/narmi/design_system/commit/d984d852bc563a0a6b3796782cff52db8da45aaa))

### [2.2.7](https://github.com/narmi/design_system/compare/v2.2.6...v2.2.7) (2022-03-11)

### Bug Fixes

- **Tag:** match tag height to default text height ([c94a2c0](https://github.com/narmi/design_system/commit/c94a2c0aea7c0b68eae519b0ac3d7873ca3dbbfc))

### [2.2.6](https://github.com/narmi/design_system/compare/v2.2.5...v2.2.6) (2022-03-10)

### Bug Fixes

- **helper-classes:** add default space axis helpers ([7e944c3](https://github.com/narmi/design_system/commit/7e944c32b3c56736dd62e41374fe69c9e6636ebb))

### [2.2.5](https://github.com/narmi/design_system/compare/v2.2.4...v2.2.5) (2022-03-07)

### Bug Fixes

- **helper-classes:** fix alignChild base selector to apply to any class order ([0c12774](https://github.com/narmi/design_system/commit/0c127740291fe7650f47c37c72ec2cac2fd242dd))

### [2.2.4](https://github.com/narmi/design_system/compare/v2.2.3...v2.2.4) (2022-03-07)

### Bug Fixes

- **Tag:** make themable; prevent auto height using inline-block display ([95686fd](https://github.com/narmi/design_system/commit/95686fd4f9d185dd46a61e37e304b7ca2967d36e))

### [2.2.3](https://github.com/narmi/design_system/compare/v2.2.2...v2.2.3) (2022-03-04)

### Bug Fixes

- **Dialog:** capture click events on shim to close modal ([cc9b7ea](https://github.com/narmi/design_system/commit/cc9b7eaf65f314c793543844e0de73637893c6c9))

### [2.2.2](https://github.com/narmi/design_system/compare/v2.2.1...v2.2.2) (2022-03-02)

### Bug Fixes

- **Pagination:** accommodate large numbers in page styles; address design feedback ([6439c8d](https://github.com/narmi/design_system/commit/6439c8dddd56b33de2c46b62e39e902e72b20134))

### [2.2.1](https://github.com/narmi/design_system/compare/v2.2.0...v2.2.1) (2022-03-01)

### Bug Fixes

- **TextInput:** use CSS grid for multiline autogrow ([5e184ec](https://github.com/narmi/design_system/commit/5e184ecc65c18beb6909fb18df23fb48fd99ac5e))

## [2.2.0](https://github.com/narmi/design_system/compare/v2.1.1...v2.2.0) (2022-02-28)

### Features

- **Button:** add `startIcon` and `endIcon` props for Button icons ([9e0b748](https://github.com/narmi/design_system/commit/9e0b7484600216aea2c2048ff72d56cc3c8605a5))

### [2.1.1](https://github.com/narmi/design_system/compare/v2.1.0...v2.1.1) (2022-02-25)

### Bug Fixes

- **helper-classes:** important all background color and spacing helpers ([e43b002](https://github.com/narmi/design_system/commit/e43b00234cd9a08c8d5f4e8e30b2030cd75cef66))

## [2.1.0](https://github.com/narmi/design_system/compare/v2.0.4...v2.1.0) (2022-02-25)

### Features

- **Tabs:** add `selectedIndex` prop to enable fully controlled Tabs ([33b0f73](https://github.com/narmi/design_system/commit/33b0f733805f8a61b7e33278eeea6b54136ed519))

### [2.0.4](https://github.com/narmi/design_system/compare/v2.0.3...v2.0.4) (2022-02-23)

### Bug Fixes

- **Dialog:** more robustly check if a click event target is not inside the Dialog, before calling dismiss method. ([e794182](https://github.com/narmi/design_system/commit/e794182677dbe5cdb3fee969f0d696fc895a6f4a))

### [2.0.3](https://github.com/narmi/design_system/compare/v2.0.2...v2.0.3) (2022-02-22)

### Bug Fixes

- **Dialog:** close dialog on click outside of content box ([c35fa0f](https://github.com/narmi/design_system/commit/c35fa0f64517a7fdc9b2120ba372156193982099))

### [2.0.2](https://github.com/narmi/design_system/compare/v2.0.1...v2.0.2) (2022-02-09)

### Bug Fixes

- **Input:** add margin between error message icon and text ([14dcd55](https://github.com/narmi/design_system/commit/14dcd550d07e84c227e61ea59a522b0f4d80dafe))

### [2.0.1](https://github.com/narmi/design_system/compare/v2.0.0...v2.0.1) (2022-02-08)

### Bug Fixes

- **Card:** don't pass iconSize prop to native elements, to avoid console warning ([b65c5b2](https://github.com/narmi/design_system/commit/b65c5b2e4d307158dadff47784f2957a6ce83615))

## [2.0.0](https://github.com/narmi/design_system/compare/v1.31.1...v2.0.0) (2022-02-01)

### ⚠ BREAKING CHANGES

- **Button:** rename `type` prop to `kind`
- **Button:** remove `className` support
- **Button:** render as button element by default
- **ButtonBar:** remove `ButtonBar` component
- remove `NavBar`, `Details` from available components
- **Checkbox:** rename export from `CheckBox` to `Checkbox`

### [1.31.1](https://github.com/narmi/design_system/compare/v1.31.0...v1.31.1) (2022-01-31)

### Bug Fixes

- **formatNumber:** use default NumberFormat behavior for percentage formatting ([5967149](https://github.com/narmi/design_system/commit/5967149e00ca9486929710a158d55e8ec771b8f5))

## [1.31.0](https://github.com/narmi/design_system/compare/v1.30.0...v1.31.0) (2022-01-28)

### Features

- **Tabs:** add `hadBorder` prop to provide border control ([d0f05eb](https://github.com/narmi/design_system/commit/d0f05eb6d885b99fc56665f6986dc1462347a06b))

## [1.30.0](https://github.com/narmi/design_system/compare/v1.29.2...v1.30.0) (2022-01-27)

### Features

- **formatters:** add formatDate utility function ([1c864cf](https://github.com/narmi/design_system/commit/1c864cffc232f90cc24856678515169beb5e9f82))

### [1.29.2](https://github.com/narmi/design_system/compare/v1.29.1...v1.29.2) (2022-01-27)

### Bug Fixes

- **Pagination:** render empty fragment when totalPages is 1 ([c4f3a95](https://github.com/narmi/design_system/commit/c4f3a957c73ee8afd0c9336c98f800ef79d7a2c6))

### [1.29.1](https://github.com/narmi/design_system/compare/v1.29.0...v1.29.1) (2022-01-26)

### Bug Fixes

- **dist:** fix main exports in dist ([808da3f](https://github.com/narmi/design_system/commit/808da3f420ccb69dce725f1bcfc0c8e8b52856f8))

## [1.29.0](https://github.com/narmi/design_system/compare/v1.28.1...v1.29.0) (2022-01-26)

### Features

- **formatters:** add value formatting helper functions ([2b43e9f](https://github.com/narmi/design_system/commit/2b43e9f903b3224a8473e4d3c27a4e67e34430a1))

### [1.28.1](https://github.com/narmi/design_system/compare/v1.28.0...v1.28.1) (2022-01-24)

### Bug Fixes

- **Dialog:** address design feedback ([cdc9dd0](https://github.com/narmi/design_system/commit/cdc9dd0dcb237da432371e7c5bb361bd08c1eed5))

## [1.28.0](https://github.com/narmi/design_system/compare/v1.27.2...v1.28.0) (2022-01-24)

### Features

- **typography:** add heading0 font size token with helper class ([ee2d644](https://github.com/narmi/design_system/commit/ee2d6440fe34ce18d4e33bb5ff151c06174f5e8f))

### [1.27.2](https://github.com/narmi/design_system/compare/v1.27.1...v1.27.2) (2022-01-20)

### [1.27.1](https://github.com/narmi/design_system/compare/v1.27.0...v1.27.1) (2022-01-19)

## [1.27.0](https://github.com/narmi/design_system/compare/v1.26.1...v1.27.0) (2022-01-14)

### Features

- **base-styles:** add reset and base CSS ([70002b0](https://github.com/narmi/design_system/commit/70002b0b5cd9ea95eaad9f6a588c94f7ba3e5d87))

### [1.26.1](https://github.com/narmi/design_system/compare/v1.26.0...v1.26.1) (2022-01-12)

### Bug Fixes

- **Dialog:** use heading color in dialog headting text ([75eb250](https://github.com/narmi/design_system/commit/75eb250748850231f067a8e18b4a6a1acbab4455))

## [1.26.0](https://github.com/narmi/design_system/compare/v1.25.0...v1.26.0) (2022-01-11)

### Features

- **LoadingSkeleton:** add component ([f3979d7](https://github.com/narmi/design_system/commit/f3979d7318a1e0193bfe014148c0273fc5da31bb))

## [1.25.0](https://github.com/narmi/design_system/compare/v1.24.6...v1.25.0) (2022-01-07)

### Features

- **Row:** add `justifyContent` prop ([2aad9d7](https://github.com/narmi/design_system/commit/2aad9d7ebd62e8f905628e4aeebe99888911216c))

### [1.24.6](https://github.com/narmi/design_system/compare/v1.24.5...v1.24.6) (2021-12-21)

### Bug Fixes

- sub-header style should display text as --nds-black ([ee0fc74](https://github.com/narmi/design_system/commit/ee0fc74aec9fd117c44eae4f7e8347d9dd82bedc))

### [1.24.5](https://github.com/narmi/design_system/compare/v1.24.4...v1.24.5) (2021-12-20)

### Bug Fixes

- **Button:** remove width restriction from plain button ([613fdff](https://github.com/narmi/design_system/commit/613fdff47aa3c9fc028aa8e3c8ea829179ffadc0))

### [1.24.4](https://github.com/narmi/design_system/compare/v1.24.3...v1.24.4) (2021-12-16)

### Bug Fixes

- **Tabs:** prevent state race condition with useEffect wrappers ([c5eb2a8](https://github.com/narmi/design_system/commit/c5eb2a88be4c10d12654741febc41a8bedc44a72))

### [1.24.3](https://github.com/narmi/design_system/compare/v1.24.2...v1.24.3) (2021-12-15)

### Bug Fixes

- **LoadingShim:** add z-index to absolutely positioend shim ([8d8a740](https://github.com/narmi/design_system/commit/8d8a740837ed01e0aa70f16f0fc484b31c604b5d))

### [1.24.2](https://github.com/narmi/design_system/compare/v1.24.1...v1.24.2) (2021-12-14)

### Bug Fixes

- **typography:** use correct vars from design tokens; fix heading color ([05614f9](https://github.com/narmi/design_system/commit/05614f9cafa89ec029edd0afc53e9f4badb24cb6))

### [1.24.1](https://github.com/narmi/design_system/compare/v1.24.0...v1.24.1) (2021-12-08)

### Bug Fixes

- **Pagination:** fix bad import in pagination component ([46b30bb](https://github.com/narmi/design_system/commit/46b30bb8f648d1709902f4be16347c7e208975c5))

## [1.24.0](https://github.com/narmi/design_system/compare/v1.23.0...v1.24.0) (2021-12-06)

### Features

- **Tabs:** add Tabs component ([70d99fe](https://github.com/narmi/design_system/commit/70d99feebfda7905f55d79e109a2dfc80fd324f6))

## [1.23.0](https://github.com/narmi/design_system/compare/v1.22.1...v1.23.0) (2021-12-03)

### Features

- **Toggle:** add Toggle component ([1820d64](https://github.com/narmi/design_system/commit/1820d647ed29e46e548ec3d6262686eb1f4f4beb))

### [1.22.1](https://github.com/narmi/design_system/compare/v1.22.0...v1.22.1) (2021-12-03)

### Bug Fixes

- **Button:** fix background of primary button when rendering as button element ([10a4801](https://github.com/narmi/design_system/commit/10a4801c2eca32cf0a2e1d3efe7d05ae3279e4bb))

## [1.22.0](https://github.com/narmi/design_system/compare/v1.21.2...v1.22.0) (2021-12-02)

### Features

- **Tokens:** add default RGB values for theme colors ([2eace7c](https://github.com/narmi/design_system/commit/2eace7c0b03f82e510bbf35e2ffc6067cf5fc980))

### [1.21.2](https://github.com/narmi/design_system/compare/v1.21.1...v1.21.2) (2021-12-02)

### Bug Fixes

- **Card:** don't render space inside icon element ([#438](https://github.com/narmi/design_system/issues/438)) ([9561dd0](https://github.com/narmi/design_system/commit/9561dd0d83aa43e8eeb936c9117fbf89d2564678))

### [1.21.1](https://github.com/narmi/design_system/compare/v1.21.0...v1.21.1) (2021-11-30)

### Bug Fixes

- **Dialog:** add minimum z-index to shim ([f5fe662](https://github.com/narmi/design_system/commit/f5fe6623b513b1ff972a425d6e5dd93c746db7d4))

## [1.21.0](https://github.com/narmi/design_system/compare/v1.20.2...v1.21.0) (2021-11-30)

### Features

- **Popover:** add generic Popover component ([dc65c45](https://github.com/narmi/design_system/commit/dc65c454055adc9c034d163e1b8a1c45f454134f))

### [1.20.2](https://github.com/narmi/design_system/compare/v1.20.1...v1.20.2) (2021-11-30)

### Bug Fixes

- **Pagination:** use recommended markup for a11y ([98f7b51](https://github.com/narmi/design_system/commit/98f7b511bd4db4f5dbaf6782cdda712e3b0585b4))

### [1.20.1](https://github.com/narmi/design_system/compare/v1.20.0...v1.20.1) (2021-11-30)

### Bug Fixes

- **Input:** ensure input box does not gain height on user type event ([4a7fbdc](https://github.com/narmi/design_system/commit/4a7fbdcaf8535c10a11107920172f671f27d1ed9))

## [1.20.0](https://github.com/narmi/design_system/compare/v1.19.0...v1.20.0) (2021-11-29)

### Features

- **Row:** add support for `as` prop in `Row` and `RowItem` ([54ba139](https://github.com/narmi/design_system/commit/54ba139e126caa910a5e146b1413f857fc7db43d))

## [1.19.0](https://github.com/narmi/design_system/compare/v1.18.0...v1.19.0) (2021-11-24)

### Features

- **SeparatorList:** add SeparatorList component ([eeaa5fe](https://github.com/narmi/design_system/commit/eeaa5fe79a4cd7ec60c2b62fa3c9bbc31623e43f))

## [1.18.0](https://github.com/narmi/design_system/compare/v1.17.0...v1.18.0) (2021-11-23)

### Features

- **Pagination:** add Pagination component ([a491bf5](https://github.com/narmi/design_system/commit/a491bf5272a52db28221102a3e192224ccd1157f))

## [1.17.0](https://github.com/narmi/design_system/compare/v1.16.0...v1.17.0) (2021-11-22)

### Features

- **Row:** add `Row` layout component ([1f5ca8b](https://github.com/narmi/design_system/commit/1f5ca8bae7b30088d3b31409ddfa52d054bd70c8))

## [1.16.0](https://github.com/narmi/design_system/compare/v1.15.0...v1.16.0) (2021-11-22)

### Features

- **helper-classes:** add color helpers for font and backgrounds ([62c7aa8](https://github.com/narmi/design_system/commit/62c7aa86a4d45a201f182a0f30b47c76c6a59c28))

## [1.15.0](https://github.com/narmi/design_system/compare/v1.14.0...v1.15.0) (2021-11-19)

### Features

- **Card:** allow passing in icon size ([5eb8f19](https://github.com/narmi/design_system/commit/5eb8f194a08237cec541263b5ce8e5a748db180c))
- **Card:** allow passing in icon size ([82bd362](https://github.com/narmi/design_system/commit/82bd36231a9741580a453593e5131e88d53ffd52))

## [1.14.0](https://github.com/narmi/design_system/compare/v1.13.0...v1.14.0) (2021-11-19)

### Features

- **Classes:** add spacing and font helper classes ([65b8e69](https://github.com/narmi/design_system/commit/65b8e69c115e672b6ea54d09bbd7385bcb83bd42))

## [1.13.0](https://github.com/narmi/design_system/compare/v1.12.1...v1.13.0) (2021-11-19)

### Features

- **Dialog:** add `Dialog` component ([dd9aefa](https://github.com/narmi/design_system/commit/dd9aefad18c1110d7ce42065997b24b5ceab0a8d))

### [1.12.1](https://github.com/narmi/design_system/compare/v1.12.0...v1.12.1) (2021-11-16)

### Bug Fixes

- **Button:** pass custom `className` string through ([d3c0def](https://github.com/narmi/design_system/commit/d3c0def1d26063797d562fa23d4825e57e0d6a9d))

## [1.12.0](https://github.com/narmi/design_system/compare/v1.11.0...v1.12.0) (2021-11-15)

### Features

- **Button:** add new variants - secondary, plain ([1b9217f](https://github.com/narmi/design_system/commit/1b9217ff94c8d369604b5b7ae7d035dafb32e268))

## [1.11.0](https://github.com/narmi/design_system/compare/v1.10.5...v1.11.0) (2021-11-09)

### Features

- **LoadingShim:** add component ([880812c](https://github.com/narmi/design_system/commit/880812cfd95d721e3d24ef4b3dc69cbcb2b02e37))

### [1.10.5](https://github.com/narmi/design_system/compare/v1.10.4...v1.10.5) (2021-11-08)

### Bug Fixes

- **RadioButtons:** properly set line height on label, and unchecked colour on checkbox ([#352](https://github.com/narmi/design_system/issues/352)) ([514df8b](https://github.com/narmi/design_system/commit/514df8b00c3d83120d860db77425ea91d55635ed))

### [1.10.4](https://github.com/narmi/design_system/compare/v1.10.3...v1.10.4) (2021-11-08)

### Bug Fixes

- **Input:** keep label margin consistent when focused, to avoid undesired shift on focus ([#351](https://github.com/narmi/design_system/issues/351)) ([6d94221](https://github.com/narmi/design_system/commit/6d942218494e7a09a5dfb2c514904bc3ebbc122c))

### [1.10.3](https://github.com/narmi/design_system/compare/v1.10.2...v1.10.3) (2021-11-08)

### Bug Fixes

- **Card:** remove box shadow from hoverable state ([#350](https://github.com/narmi/design_system/issues/350)) ([8ae2cd9](https://github.com/narmi/design_system/commit/8ae2cd9ad4bd2baee37b7ece76d850bf81e4a7fe))

### [1.10.2](https://github.com/narmi/design_system/compare/v1.10.1...v1.10.2) (2021-11-05)

### Bug Fixes

- **RadioButtons:** explicitly set font weight on label ([#347](https://github.com/narmi/design_system/issues/347)) ([af5044d](https://github.com/narmi/design_system/commit/af5044dd4438fbf013404f0a5067647245b3e978))

### [1.10.1](https://github.com/narmi/design_system/compare/v1.10.0...v1.10.1) (2021-11-05)

### Bug Fixes

- **Card:** set line height for header ([#346](https://github.com/narmi/design_system/issues/346)) ([f8fe7af](https://github.com/narmi/design_system/commit/f8fe7af7df650bc544bfdc1093fc36474a63592c))

## [1.10.0](https://github.com/narmi/design_system/compare/v1.9.2...v1.10.0) (2021-11-05)

### Features

- **TextInput:** add search input styling ([#332](https://github.com/narmi/design_system/issues/332)) ([fa18103](https://github.com/narmi/design_system/commit/fa18103730eaac95dcfe41878ac2968df3b800f8))

### [1.9.2](https://github.com/narmi/design_system/compare/v1.9.1...v1.9.2) (2021-11-04)

### Bug Fixes

- **Input:** make icon smaller if shown ([#330](https://github.com/narmi/design_system/issues/330)) ([15d591b](https://github.com/narmi/design_system/commit/15d591b9f7883f5efd75ceda1859386777e644da))

### [1.9.1](https://github.com/narmi/design_system/compare/v1.9.0...v1.9.1) (2021-11-04)

### Bug Fixes

- **Input:** increase space very slightly between label and input value ([93a69f4](https://github.com/narmi/design_system/commit/93a69f408a479af8beb2b65f75de220ebe26d89a))

## [1.9.0](https://github.com/narmi/design_system/compare/v1.8.0...v1.9.0) (2021-11-04)

### Features

- **Tooltip:** add prop to control styling behavior of trigger wrapper ([2e0354c](https://github.com/narmi/design_system/commit/2e0354cd86136f0a855cd12b2f98c4f92fab27de))

## [1.8.0](https://github.com/narmi/design_system/compare/v1.7.5...v1.8.0) (2021-11-03)

### Features

- add Tooltip to dist; add 'admin user' icon ([510ff35](https://github.com/narmi/design_system/commit/510ff3584f6c8cd90121b40ea81c599eaa0a2d67))

### [1.7.5](https://github.com/narmi/design_system/compare/v1.7.4...v1.7.5) (2021-11-02)

### Bug Fixes

- **Button, PlainButton:** prevent props.className from overriding calculated className ([#316](https://github.com/narmi/design_system/issues/316)) ([00060b8](https://github.com/narmi/design_system/commit/00060b8391c38b8e9a6d40d6976e163b7753bd70))

### [1.7.4](https://github.com/narmi/design_system/compare/v1.7.3...v1.7.4) (2021-11-02)

### Bug Fixes

- **Modal:** padding around dismiss icon should be 12px ([#312](https://github.com/narmi/design_system/issues/312)) ([598e1ad](https://github.com/narmi/design_system/commit/598e1ad7e52bfcc1a5ff63607380583b0d7e1450))

### [1.7.3](https://github.com/narmi/design_system/compare/v1.7.2...v1.7.3) (2021-11-01)

### Bug Fixes

- remove tooltip from dist ([a6dd180](https://github.com/narmi/design_system/commit/a6dd18092ee7dd2e9814687dbbb9f2ec34195b97))

### [1.7.2](https://github.com/narmi/design_system/compare/v1.7.1...v1.7.2) (2021-11-01)

### Bug Fixes

- make Tooltip importable ([3cecda8](https://github.com/narmi/design_system/commit/3cecda89ed90e8ee4ef0ba6355d06636cd39eed2))

### [1.7.1](https://github.com/narmi/design_system/compare/v1.7.0...v1.7.1) (2021-11-01)

### Bug Fixes

- **Modal:** condition showing action row element on if actions are passed in ([#306](https://github.com/narmi/design_system/issues/306)) ([3dacefd](https://github.com/narmi/design_system/commit/3dacefd1242487dcf2afccde806934fa3deb5ca8))

## [1.7.0](https://github.com/narmi/design_system/compare/v1.6.0...v1.7.0) (2021-10-28)

### Features

- **Modal:** add styles and support for wide detail modals ([#280](https://github.com/narmi/design_system/issues/280)) ([5f6bbf5](https://github.com/narmi/design_system/commit/5f6bbf546dc518f24cc93bae746a81d5b91391c0))

## [1.6.0](https://github.com/narmi/design_system/compare/v1.5.0...v1.6.0) (2021-10-28)

### Features

- **RadioButtons:** add RadioButtons ([#294](https://github.com/narmi/design_system/issues/294)) ([9e77354](https://github.com/narmi/design_system/commit/9e77354bfbf118e79e319f7f742c6fafdb28a658))

## [1.5.0](https://github.com/narmi/design_system/compare/v1.4.5...v1.5.0) (2021-10-28)

### Features

- add Tooltip component ([8bc6e0c](https://github.com/narmi/design_system/commit/8bc6e0cfcd456eed6b0b3578f6a706f2c47308d3))

### [1.4.5](https://github.com/narmi/design_system/compare/v1.4.4...v1.4.5) (2021-10-27)

### Bug Fixes

- remove optimizeLegibility for headers ([#289](https://github.com/narmi/design_system/issues/289)) ([24883dd](https://github.com/narmi/design_system/commit/24883dde4ef847cb4c2a7f71d8609080a43f8c82))

### [1.4.4](https://github.com/narmi/design_system/compare/v1.4.3...v1.4.4) (2021-10-27)

### Bug Fixes

- **Button:** set font size to 16px for PlainButton ([#287](https://github.com/narmi/design_system/issues/287)) ([d9887cd](https://github.com/narmi/design_system/commit/d9887cd41d8eadf01cd4e6d40021d25058ca22ea))

### [1.4.3](https://github.com/narmi/design_system/compare/v1.4.2...v1.4.3) (2021-10-27)

### Bug Fixes

- **DateInput:** increase space between input element and calendar ([#288](https://github.com/narmi/design_system/issues/288)) ([ac448c7](https://github.com/narmi/design_system/commit/ac448c7ade66cb0dc0e73b99cafae92e3fc6353c))

### [1.4.2](https://github.com/narmi/design_system/compare/v1.4.1...v1.4.2) (2021-10-27)

### Bug Fixes

- **Input:** set font weight for value to 400 ([#286](https://github.com/narmi/design_system/issues/286)) ([cf165c5](https://github.com/narmi/design_system/commit/cf165c5c3848b6061c3ab4e786f2a7c9402b1f65))

### [1.4.1](https://github.com/narmi/design_system/compare/v1.4.0...v1.4.1) (2021-10-27)

### Bug Fixes

- **Modal:** hide scrollbar space if not needed ([#285](https://github.com/narmi/design_system/issues/285)) ([1a0c522](https://github.com/narmi/design_system/commit/1a0c522eb48592e7621c1027dded7eea1109063c))

## [1.4.0](https://github.com/narmi/design_system/compare/v1.3.2...v1.4.0) (2021-10-27)

### Features

- **Modal:** allow setting maxWidth CSS property on modal container ([b67a6c1](https://github.com/narmi/design_system/commit/b67a6c1dc2d34fdc5f9515d80b6494137f4ffda4))

### [1.3.2](https://github.com/narmi/design_system/compare/v1.3.1...v1.3.2) (2021-10-26)

### Bug Fixes

- **Card:** set font size inside card content to be 16px ([#283](https://github.com/narmi/design_system/issues/283)) ([292b205](https://github.com/narmi/design_system/commit/292b20522e9851e0de2fea6e0af0501d11086f00))

### [1.3.1](https://github.com/narmi/design_system/compare/v1.3.0...v1.3.1) (2021-10-25)

### Bug Fixes

- **Input:** set line height and lower font weight ([#276](https://github.com/narmi/design_system/issues/276)) ([c10646e](https://github.com/narmi/design_system/commit/c10646e47a3083532fd59e549d98372d9c2d86a5))

## [1.3.0](https://github.com/narmi/design_system/compare/v1.2.1...v1.3.0) (2021-10-19)

### Features

- **DateInput:** expose dateFormat prop ([319f298](https://github.com/narmi/design_system/commit/319f298dfdd5e392f24983508ff28747e6688ce7))

### [1.2.1](https://github.com/narmi/design_system/compare/v1.2.0...v1.2.1) (2021-10-19)

### Bug Fixes

- **Modal:** limit height of modal, and allow for vertical scroll ([#250](https://github.com/narmi/design_system/issues/250)) ([eb37832](https://github.com/narmi/design_system/commit/eb37832e636628bd4f05404c728784283b750baa))

## [1.2.0](https://github.com/narmi/design_system/compare/v1.1.1...v1.2.0) (2021-10-19)

### Features

- **DateInput:** allow defaultDate to be set; document all prop types ([e0b726b](https://github.com/narmi/design_system/commit/e0b726b0d54cceb556964c58cac17fd45de46d2e))

### [1.1.1](https://github.com/narmi/design_system/compare/v1.1.0...v1.1.1) (2021-10-19)

### Bug Fixes

- **Modal:** continue to support closing modal via handleClose prop ([#246](https://github.com/narmi/design_system/issues/246)) ([1017d5c](https://github.com/narmi/design_system/commit/1017d5cbd3a55d229856733e30654dc91be79a51))

## [1.1.0](https://github.com/narmi/design_system/compare/v1.0.0...v1.1.0) (2021-10-18)

### Features

- **DateInput:** add `disableDays` prop for disabling dates ([d7dd43a](https://github.com/narmi/design_system/commit/d7dd43acbf6eb01356fb4a2ea2e1ec850633f154))

## [1.0.0](https://github.com/narmi/design_system/compare/v0.2.0...v1.0.0) (2021-10-12)

### ⚠ BREAKING CHANGES

- remove dist dir from versioning

### Code Refactoring

- remove dist dir from versioning ([9f6bca4](https://github.com/narmi/design_system/commit/9f6bca47b70cee488ec483528fec74563a2f5755))

## [0.2.0](https://github.com/narmi/design_system/compare/v0.1.0...v0.2.0) (2021-10-12)

### Features

- force first release ([e9d223d](https://github.com/narmi/design_system/commit/e9d223d019e4da380f2aa3739628b85933993973))
- update release github token ([b5f932f](https://github.com/narmi/design_system/commit/b5f932ff5a8258b4144b5b228078a059ca03915d))
- use workflow dispatch for releases for now ([7b99b70](https://github.com/narmi/design_system/commit/7b99b700cf2f275aa1725bc6ddcf0c34cad727db))
