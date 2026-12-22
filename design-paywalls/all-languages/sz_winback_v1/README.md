# sz_winback_v1 · all languages (VPN-2530)

The win-back screen (iPhone) in all 50 app locales, both states, from one template.

- `texts.json`: the source of every text (50 locales, 19 texts each, with the source APP / NEW / SAME AS). Use this file for the build.
- `texts.js`: the same texts for the template (made from `texts.json`).
- `frame.html?l=<locale>&s=offer|none&d=se|440`: the screen.
- `pages.json`: the order of the pictures on the design review site.
- `fonts.css`, `fonts/`: Inter and Noto (SIL Open Font License, `fonts/OFL.txt`), only the glyphs of the texts. Made by `subset.mjs`. They are for review pictures only; the app uses the iOS system fonts.
- Prices are Adapty price tags, never typed.
