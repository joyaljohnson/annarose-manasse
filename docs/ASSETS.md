# Artwork

The final envelope artwork is in. Originals live in `assets-src/` on the machine that made them
(the large originals are not committed to GitHub; keep your copies). The web-ready files are in
`public/img/` and **are** committed.

## How the pictures are used

| File you supplied         | What it is                                         | Used for                                                                                                                                                                       |
| ------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `envelope-front.png`      | Envelope front with embossed ferns                 | The envelope's front, with the stamp and the couple's names                                                                                                                    |
| `envelope-back-body.png`  | The **closed** back of the envelope, flap attached | Both the **flap** (the big triangle) and the **pocket** (everything else). Closed, they line up exactly; when opening, the flap swings away and the inside shows through the V |
| `envelope-flap-inner.png` | Plain warm paper with a glow                       | The inside of the envelope, and the underside of the flap                                                                                                                      |
| `paper-texture.png`       | Cream paper with fibres                            | The paper behind the pages, made seamless so it can repeat                                                                                                                     |
| `og-envelope.jpg`         | Envelope on linen with petals                      | The WhatsApp link preview (cropped to 1200 x 630)                                                                                                                              |
| `envelope-flap.png`       | A flat card with ferns                             | **Not used.** The flap is taken from the closed-back picture instead, so it matches the envelope exactly.                                                                      |

## Drawn, not photographed

- **The wax seal** is drawn in code (`src/envelope/WaxSeal.tsx`): forest-green wax with an "A & M"
  monogram pressed into it, in the card's own serif. It needs no picture, stays sharp at any size,
  and lifts off whole when tapped. To change the letters, pass a different `monogram` (for example
  `"A&M"`); the colours are at the top of the file.
- **The browser-tab icon and the phone home-screen icon** are two interlocked rings in the letter's
  greens on its mint paper, drawn by `scripts/build-icons.mjs` (`npm run icons:build`). No text, so
  they look the same on every machine.

## Rebuilding after a change

Put a new picture in `assets-src/` with the same file name, then:

```bash
npm run art:build
```

That makes the paper seamless, writes the WebP files and the link preview, and redraws the icons. Then run `npm run dev` and watch the opening in a new tab.

## If you ever regenerate the art

- **Closed back picture** (`envelope-back-body.png`): the flap triangle is cut out using its measured
  outline in `src/envelope/EnvelopeArt.tsx` (corner clips at 40 px and 160 px, point at 1251 px, on a
  2528 x 1696 picture). If the flap's shape or position changes, update those numbers. Keep the
  flap's edge crisp and the envelope's aspect ratio at about 1.49 : 1.
- Keep dates and venues out of the pictures: they change, and the pictures are cached by link previews.
