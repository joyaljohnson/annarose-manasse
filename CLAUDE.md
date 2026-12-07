# Annarose & Manasse wedding invitation: standing rules

One public wedding invitation for every guest, at the site's home page (`#/`). No backend, no
database, no login, no per-guest links. `BUILD_PROMPT.md` is history from an earlier bridesmaid-letter
project; this file wins wherever they differ.

## Stack

Vite + React + TS (strict, no `any`), plain CSS tokens + CSS Modules, Framer Motion, HashRouter,
zod, self-hosted `@fontsource` fonts, GitHub Pages via Actions. No Supabase, no html-to-image.

## Content

- Everything a guest sees is in `src/content/invitation.ts` (`Invitation` in `src/lib/letterTypes.ts`):
  bride, groom (short names: envelope, sign-off), optional `brideDetails` / `groomDetails` (full
  name and family line such as "D/o CA Pauly", printed on the card), handwriting `fontId`, `cover.verse` / `cover.intro` / `cover.invite`, `chapters`
  (the event cards), `closing` (note + sign-off), optional `moodboard`. The repo is public, so this content is public; that is the owner's choice.
- `src/lib/letterTypes.test.ts` validates the real file.
- Times: written in India time, shown in Asia/Kolkata.

## The flow

- `GreetingScreen` ("You're invited") on mint paper; `index.html` draws the same before any script,
  so keep them matching `src/envelope`.
- The envelope flies in (EnvelopeStage `fly`). The front shows "Annarose & Manasse" in handwriting,
  "are getting married" and the Mark 10:9 stamp; after 3 s (a tap sooner) it turns to the back.
  The seal is a labelled button ("Open your invitation") with a soft pulse.
- The seal is drawn (`src/envelope/WaxSeal.tsx`, forest-green wax, "A & M" monogram). It lifts off
  whole on tap; `navigator.vibrate(15)`. Reduced motion: it just fades.
- Then the card (`src/letter/InvitationCard.tsx`, lazy chunk) in one vertical scroll (`LetterScroll`,
  thin progress line): cover page (`CoverPage`: Bible verse, intro, names written by pen, flourish,
  invitation line), the event cards (`ChaptersPage`), then `ClosingPage` (note, sign-off, names in
  handwriting).
- A refresh in the same tab skips the envelope and the pen writing (`src/lib/openedSession.ts`, key
  `invitation`). Unknown routes redirect to `#/`.

## Design

Ivory embossed paper, soft luxe, river-green palette (`data-palette="river"` in tokens.css) on the
card; the envelope pictures stay cream. Cormorant Garamond (display/body), Cinzel (small caps),
handwriting font for the names. Card is light-only. Colour via `color-mix` on tokens, no hard-coded rgba.

- Event cards: plain cards, always showing their details (no expand/collapse, no vibe or colour).
  Themed (pearl, jewel without red, gold, pastel-metallic, all greens in river), with an icon (home,
  ring box, sunset, Bible) and the title, then date, time and venue. The venue is a dotted-underline
  link with a pin icon (no "Get directions" button).
- The names are written letter by letter (`PenWriting`, `penTiming`, capped at 4.5 s) with a feather
  quill (`PenCursor`: no CSS filters or will-change on it; shadow inside the SVG; clock from the
  letters' CSS animation startTime). Tap skips; reduced motion shows all at once; full text always
  available to screen readers. First opening only.
- First opening only: 3 s after the names finish (or are skipped) the card eases down to the events
  (`autoAdvanceAfterMs`); any touch, wheel or key cancels it, as does having scrolled already.
- No instruction text anywhere ("scroll", "tap", "click"). Compact type (body about 16px).
- Favicon/apple icon: two interlocked green rings (`npm run icons:build`). Artwork: `docs/ASSETS.md`.

## Mobile-first

Design at 360/390/430. `100dvh`, safe-area insets, no horizontal scroll, targets >= 44px, no
hover-only. Respect `prefers-reduced-motion`. WCAG AA contrast. Test visual changes in WebKit too.

## Definition of done

`npm run typecheck`, `npm run lint`, `npm test` pass; `npm run e2e` passes (Playwright, installed
Chrome, real content; axe on every screen); no console errors; right at 360/390/430; reduced motion
works. Lighthouse mobile: Performance >= 90, Accessibility >= 95, Best Practices >= 95. First load
stays light: the greeting is separate from EnvelopeStage and the card chunk. Manual checks: docs/QA.md.

Before every push run `npm run ci:local`; after every push confirm the Actions run succeeded:
`curl -s "https://api.github.com/repos/joyaljohnson/annarose-manasse/actions/runs?per_page=1"`.

## Working style

Quality over speed. If something is better done another way, say so. Missing art: same-size
placeholder with the exact filename.

**The project folder must not contain a colon.** npm/npx put `<folder>/node_modules/.bin` on `PATH`
(colon-separated) and Vite's file allow-list rejects such paths, so scripts, `npx` and `npm run e2e`
all fail from e.g. `Clients:work/`. Work from a colon-free path.
