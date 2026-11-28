# For my favorite person 💚

A love-letter "login" page: a frog in a window, draggable stickers, and a sealed
letter that opens with a secret word. Plain HTML/CSS/JS, no build step:
open `index.html` in a browser (works from disk or GitHub Pages).

## Where to change things

| I want to change…                                   | Edit                 |
|-----------------------------------------------------|----------------------|
| Her name, the secret word, hints, welcome titles    | `js/config.js`       |
| What the frog says                                  | `js/config.js` → `frog` |
| Ribbon text at the bottom                           | `js/config.js` → `ribbons` |
| Which stickers appear, where, and what they say     | `js/config.js` → `stickers` |
| The letter's wording ("every date, every photo…")   | `index.html`         |
| Colours / fonts used everywhere                     | `css/base.css` (`:root` tokens) |
| Draw a new sticker or icon                          | `js/sprites.js` (add a `<symbol>`) |

## Files

```
index.html            page markup only
assets/frog.png       frog sticker sheet used on the opened letter

css/                  loaded in this order (order matters for ties)
  base.css            colour tokens, easings, heart cursor, reset
  background.css      gingham blanket + stickers layer
  layout.css          page column, stage, paper backs, letter "set"
  header.css          top pill + bouncy headline
  window.css          window scene, sill plants, frog moods, speech bubble
  letter.css          tape, stamp, sealed view, input, wax seal, hint, opened view
  ribbons.css         bottom marquee ribbons
  effects.css         particles, sticky-note hints, sticker tags
  animations.css      all @keyframes
  responsive.css      ≤820px and ≤420px overrides
  accessibility.css   focus rings + reduced motion

js/                   plain scripts sharing one global `App` object
  sprites.js          SVG library (icons, sticker art, wax seal); runs first
  config.js           ALL personal content and settings
  utils.js            helpers, pointer tracking, App.onFrame() animation loop
  effects.js          App.fx: particles, bursts, tags, trail, floating hearts
  decorations.js      name, headline letters, stamp edge, ribbons
  stickers.js         draggable / pokeable stickers
  frog.js             App.frog: speech, hop, eyes that follow you
  login.js            secret word, peek button, hints, open / reseal
  parallax.js         blanket, paper backs, window layers, 3D tilt
```

Scripts are plain (not ES modules) so the page still works when opened directly
from disk. Keep the `<script>` order in `index.html`: `config` → `utils` →
`effects` → the rest.

## Adding a sticker

1. In `js/sprites.js`, add `<symbol id="st-yourthing" viewBox="0 0 100 100">…</symbol>`.
2. In `js/config.js`, add `{ id: 'st-yourthing', x: 50, y: 50, s: 90, r: 0, d: .5, says: ['hi!'] }`
   to `stickers`.

## Note on the secret word

The secret word is in `js/config.js`, so anyone who views the page source can
find it. That's fine for a cute puzzle; it is not real protection for private
photos. Real privacy would need a server-side check or encrypted content.
