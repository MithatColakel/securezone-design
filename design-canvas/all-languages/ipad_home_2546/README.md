# iPad home without the server column · Proposal — VPN-2546

The iPad home (window of 700 pt or more): a server button on the home, the server list in a panel from the side.
Not approved, not built. Every frame comes from one template.

- `frame.html?f=<1..14, 2B>&l=<locale>`: the screen. `2B` is an extra size option of frame 2. `&t=2126`: the VPN-2126 wording of the 8 languages of `rc/5.0.10`. `&c=DE,FR,...`: other countries in the list (for checks).
- `texts.json`: the texts, copied from the app (`rc/5.0.10` for its 8 languages, the VPN-2126 branch for the other 42). No new text. `texts.js` is the same for the template.
- `pages.json`: the order of the pictures on the design review site.
- `fonts.css`, `fonts/`: Inter and Noto (SIL Open Font License, `fonts/OFL.txt`), only the glyphs of the texts, made by `subset.mjs`. For review pictures only; the app uses the iOS system fonts.
- The keyboard, the status bar and the window controls are the system's; they are drawn only to show what they cover.
- It sits beside the canvas because the canvas is near its limit of 512 files.
