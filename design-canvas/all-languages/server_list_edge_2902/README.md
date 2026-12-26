# Server list edge · Proposal — VPN-2902

When the server list scrolls, rows must look as if they go under the header. Two options. Not approved, not built.

- `frame.html?v=<today|A|B>&l=<en|ar>&d=<phone|ipad>&o=<scroll offset in pt>`: the screen.
- `frame.html?cmp=today,A,B&z=80&h=560&...`: the same moment side by side, with the edge enlarged 2x.
- **A · soft fade:** 24 pt over the top of the list, page colour (`background` #080b13; iPad panel `board` #131724), alpha 1 / .844 / .5 / .156 / 0 at 0 / 25 / 50 / 75 / 100 %.
- **B · thin line:** 1 pt, #3a3f4c (the value of `noTimePanelSheet`), full width, in the last point of the header.
- Both: opacity = scroll offset / 8 pt, from 0 to 1. At the top of the list nothing shows. No taps are taken.
- Texts: the app's `Localizable.xcstrings` and `../ipad_home_2546/texts.js`. No new text. Fonts: `../ipad_home_2546/fonts` (review pictures only; the app uses the iOS system fonts).
- The panel is the approved panel of VPN-2546; the status bar is the system's.
- It sits beside the canvas because the canvas is near its limit of 512 files.
