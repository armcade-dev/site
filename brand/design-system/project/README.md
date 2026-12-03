# Armcade

Retro games in the Steam library of SteamOS-like ARM handhelds. The identity says the same thing as the product:
pick your games and play. It borrows the colours of an 80s arcade sunset and keeps everything else quiet.

Dark is the primary theme. The logo was designed on `night`, and that is where it looks best.

## Voice

- Plain and short. Say what happens: "Pick your folders. Armcade does the rest."
- Talk about games, not emulators. The promise is "you never see an emulator".
- No hype words and no exclamation marks. The sunset carries the excitement; the copy stays calm.
- English for the site, code and docs. Product name is always "Armcade"; the wordmark is always lowercase `armcade`.

## Logo

The mark is a letter A whose crossbar is a play button. The A carries the sunset gradient, cut by five horizon lines
that thicken towards the base and sag in the middle, as seen through the curved glass of a CRT.

| File | Use |
|---|---|
| `armcade-mark-on-dark.svg` | Default. On `night` or any dark ground. Play triangle in `#f1eefb`. |
| `armcade-mark-on-light.svg` | On `paper` or any light ground. Play triangle in `#3d3663`. |
| `armcade-mark-small-on-dark.svg`, `armcade-mark-small-on-light.svg` | Below 32px (favicon, tab icon). Same mark without the horizon cuts, which blur at that size. |

| `armcade-mark-mono-black.svg`, `armcade-mark-mono-white.svg` | One ink, where colour is not available (print, stamps, engraving, a single-colour UI). The cuts stay as gaps. |
| `armcade-mark-mono-small-black.svg`, `armcade-mark-mono-small-white.svg` | One ink below 32px, without the cuts. |

Use the colour mark whenever colour is available; the one-ink marks are a fallback, not an alternative style.

Rules:

- Clear space: keep at least one stroke width of the A (about 1/6 of the mark's width) free on every side.
- Minimum size: 32px for the full mark, 16px for the small one.
- Grounds: `night`, `paper`, or a flat colour of similar lightness. Never on photos, mid-tones or the sunset
  colours themselves.
- Do not recolour the gradient, rotate, outline, add shadows or change the cuts.
- Lockup: mark, then the wordmark in the `wordmark` style, vertically centred. The gap is 0.3 of the mark's width
  (`space-12` for a 40px mark). The wordmark takes `ink`, never the gradient.

## Colour

Two groups. Keep them apart.

**Neutrals** do the work: `ground`, `surface`, `line`, `ink`, `muted`. They are violet-tinted, never pure grey.

**Sunset** is the identity: `sun`, `ember`, `rose`, `violet`, always in that order from top to bottom, as a vertical
gradient with stops at 0%, 40%, 72% and 100%. Use it for the mark and for at most one hero element per page. Never
for body text, borders or backgrounds of large areas.

`accent` is the only sunset colour allowed in the interface: links, the primary button and focus rings. On the dark
theme it is `rose`; on the light theme it is a darker rose so link text keeps a 4.5:1 contrast.

Contrast, checked: `ink` on `ground` 15.8:1 (dark) and 15.5:1 (light); `muted` on `ground` 7.4:1 and 5.5:1;
`accent` on `ground` 5.4:1 and 5.3:1. `sun` on `paper` is 1.3:1 and `violet` on `night` is 3.9:1: neither is a
text colour there.

## Type

| Role | Face | Where |
|---|---|---|
| Display | Space Grotesk 700 | The wordmark and headings. Tight tracking on the largest sizes. |
| Body | Inter 400 | Everything that is read. |
| Pixel | Pixelify Sans 500 | Short uppercase labels and tags. The only retro face, used sparingly. |

All three are open-source (SIL OFL) and served by Google Fonts. One hero headline per page in `display-xl`.
A page that uses the pixel face for more than a few words has too much of it.

## Shape

- The horizon cut is the one motif: horizontal lines that thicken downwards. Use it once per page, on the hero
  element, not as a repeated decoration.
- Corners: `radius-lg` on panels, `radius-md` on controls, `radius-sm` on tags. Strokes of the mark are round-capped;
  interface icons should be too.
- No shadows or glows. Depth comes from `surface` on `ground` and a `line` border.
