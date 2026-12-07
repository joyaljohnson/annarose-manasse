# Wedding invitation for Annarose & Manasse

A small website that opens like a real envelope: "You're invited", then an envelope addressed
from Annarose & Manasse flies in, turns over, and the green wax seal opens it. Inside is the
invitation card (a Bible verse, then the couple's names written out like a pen), one card per
event with the date, time and place (with a map link), and a closing note from the couple.

There is no server, database, login or tracking. It is a static site on GitHub Pages, and
**everything on it is public**, including whatever you write in the invitation.

## Changing the words, dates and places

Everything a guest sees is in one file: [`src/content/invitation.ts`](src/content/invitation.ts).

- `bride`, `groom`: the short names on the envelope and the sign-off.
- `brideDetails`, `groomDetails` (optional): the full name and family line printed on the card,
  e.g. `{ fullName: 'Anna Rose Paul', parents: 'D/O CA Pauly and Shaija Pauly', home: 'Chettungal House, Ayroor' }`.
- `fontId`: the handwriting for the names (ids are in `src/lib/handwriting.ts`).
- `cover.verse`: the Bible verse at the top (text and reference).
- `cover.intro`, `cover.invite`: the lines above and below the names.
- `chapters`: one card per event (title, theme, up to two times and places: date `YYYY-MM-DD`,
  time `HH:MM` in India time or `null`, venue name, a full Google Maps link).
- `closing`: the note after the events and its sign-off (signed with both names).
- `moodboard` (optional): a link shown after the event cards.

`npm test` checks the file (a wrong date or a missing map link fails with a clear message).

> The events in the file are **placeholders**. Replace them before sharing the link.

## Local setup

```bash
npm install
npm run dev
```

Open the address it prints. A refresh in the same tab skips the envelope; open a new tab to see it again.

> The project folder must not contain a colon (`:`), or npm scripts and Vite fail. Clone it to a
> path like `~/code/annarose-manasse`.

## Checks

```bash
npm run ci:local   # type check, lint, unit tests, build (what GitHub runs)
npm run e2e        # browser tests at 360, 390 and 430 px, with accessibility checks
```

## Publishing (GitHub Pages)

1. Repository, Settings, Pages: Source **GitHub Actions**.
2. Push to `main`. The workflow checks, builds and deploys to
   `https://<owner>.github.io/<repo>/` (set in `.github/workflows/deploy.yml`; change it there for a
   custom domain). Confirm the run succeeded in the
   Actions tab.

The link preview (WhatsApp and so on) shows the envelope picture and "You're invited", and search
engines are asked not to list the site.

## Artwork

See [docs/ASSETS.md](docs/ASSETS.md). Manual phone checks: [docs/QA.md](docs/QA.md).
