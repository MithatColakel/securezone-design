# P1 time wall (sz_z1_time_wall) · sizes A and B · Proposal — VPN-2980

The page "Your free minutes are up" with a larger clock picture and larger texts. Not approved, not built. The app's code draws this page (`OfferMomentViews.swift`), not Adapty.

- `frame.html?o=<T|A|B>&d=<440|430|428|420|414|402|393|390|375x812|375|ipad>&s=<m|w|c>&l=<locale>`: the screen. T = today, A = the top part grows, B = everything grows. m = monthly + 1 week free, w = weekly + 3 days free, c = former subscriber.
- The sizes are in the table `T` in `frame.html`. The height of the page (screen without the safe areas) picks the step: 835 pt or more XL, 800 to 834 L, 770 to 799 M, less than 770 the size of today. If the content does not fit without scrolling, the page takes the next smaller step.
- Not changed: texts, prices, colours, order, spacing, the button, the terms line (11 pt) and the legal links (12 pt).
- The subtitle (16 pt), the price in the plan box (14 pt) and the badge (12 pt) keep the size of today at every step, on iPad too, in A and in B. Reason: App Review rule 3.1.2(c), the amount that is charged must be the most prominent price; the terms line stays 11 pt.
- `texts.json`, `texts.js`: the app's `Localizable.xcstrings` at `rc/5.0.10-2`, with the subtitle of VPN-2898 ("Watch short videos to keep going"). English is the wording of that task. Arabic, French, Russian and Tamil are drafts for the pictures; the other languages still show the text of today.
- Prices: sample store prices of the app's screen gallery (US; AED in Arabic). Dates are samples.
- `icons/`: the three timeline symbols, cut from the app's own screenshot. In the app they are SF Symbols.
- `fonts/`, `fonts.css`: Inter and Noto (SIL Open Font License, `fonts/OFL.txt`) for review pictures only; the app uses the iOS system font. Letter spacing is set so that the English lines have the widths of the real 440 pt screenshot. Line heights of Indic, Thai and Urdu text are estimates.
- It sits beside the canvas because the canvas is near its limit of 512 files.
