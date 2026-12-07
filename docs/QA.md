# QA checklist

What is already checked by machines, and what still needs a real phone.

## Checked automatically

Run all of it with `npm run ci:local` (type check, lint, unit tests, build) and `npm run e2e` (the
browser tests, against the real invitation content).

| Area                                                                                               | How                             |
| -------------------------------------------------------------------------------------------------- | ------------------------------- |
| Dates, weekdays, times (India), the invitation file is valid (dates, map links, font, unique ids)  | Unit tests (`src/**/*.test.ts`) |
| Greeting, envelope, seal, verse, card, event cards, map links and closing note at 360, 390, 430 px | `e2e/invitation.spec.ts`        |
| Pen writing and tap-to-finish, refresh skips the envelope, automatic scroll and cancelling it      | `e2e/invitation.spec.ts`        |
| Reduced motion, handwriting fonts failing to load, no console errors or warnings, old links        | `e2e/invitation.spec.ts`        |
| Accessibility (WCAG 2.1 A and AA) on every screen, with axe                                        | `e2e/a11y.spec.ts`              |

Lighthouse (mobile) should be re-run on the production build: targets are Performance >= 90,
Accessibility >= 95, Best Practices >= 95.

## Still needs a real phone

### 1. iPhone, Safari

- [ ] Open the link from a message. "You're invited" appears quickly, then the envelope flies in with "Annarose & Manasse". Nothing jumps.
- [ ] The envelope turns over, the green A & M seal can be tapped, it lifts off, the flap opens, the card rises. Tap during it: it skips to the end.
- [ ] The names are written out; a tap finishes them. A few seconds later the card eases down to the events.
- [ ] Swiping scrolls smoothly. Nothing scrolls sideways. The bottom bar and notch do not cover text.
- [ ] Each event card shows its date, time and place; the place links open the map. The closing note is at the end.
- [ ] Rotate to landscape: still usable. Turn on Dark Mode: the card stays light.

### 2. Inside WhatsApp (iPhone and Android)

- [ ] Tap the link in a chat: the same journey works in the in-app browser.

### 3. Android, Chrome

- [ ] The same journey as Safari.
- [ ] Back button leaves the site sensibly (it does not replay the envelope by accident).

### 4. The link preview

- [ ] Send the link to yourself in WhatsApp. The preview shows the envelope picture and "You're invited". (Previews are cached; if you change the picture, test with a fresh link.)

### 5. Slow network and reduced motion

- [ ] Slow 4G: "You're invited" still appears within a few seconds and stays until the envelope is ready.
- [ ] Reduce Motion on: the envelope fades instead of turning, the seal just fades, the names show at once, everything still works.

### 6. The seal and icons

- [ ] The A & M monogram on the seal is crisp on both phones.
- [ ] The browser tab and home-screen icon show the two green rings.

## Before sharing the link

- [ ] Every event in `src/content/invitation.ts` is real (no "to be announced" placeholders), with spellings, dates, times and map links confirmed by Annarose & Manasse.
- [ ] The deploy run on GitHub succeeded and the live site shows the new details.
