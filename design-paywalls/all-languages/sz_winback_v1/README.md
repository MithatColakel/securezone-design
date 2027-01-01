# sz_winback_v1 · all languages (VPN-2530)

The win-back screen (iPhone and iPad) in all 50 app locales, both states, from one template.

- `texts.json`: the source of every text (50 locales, 19 texts each, with the source APP / NEW / SAME AS). Use this file for the build.
- `f4` is "Worldwide servers" since VPN-2261 round 8 (NEW). No number, no "virtual" and no "location" in any locale.
- `texts.js`: the same texts for the template (made from `texts.json`).
- `frame.html?l=<locale>&s=offer|none&d=se|440|ipad|mini|ipad13`: the screen. `ipad` 820 × 1180, `mini` 744 × 1133 and `ipad13` 1032 × 1376 use the one-card layout (VPN-2261 round 4).
- `img/onboarding4-globe.png`: the app's `onboarding4.png` without its grey outer ring (circle crop, 660 px). For the iPad layout.
- `img/close-128.png`: the app's `close.png` (50 px), same shape and colour, enlarged to 128 px. For the 32 pt ✕ on iPad (VPN-2261 round 6).
- `pages.json`: the order of the pictures on the design review site.
- `fonts.css`, `fonts/`: Inter and Noto (SIL Open Font License, `fonts/OFL.txt`), only the glyphs of the texts. Made by `subset.mjs`. They are for review pictures only; the app uses the iOS system fonts.
- Prices are Adapty price tags, never typed.
