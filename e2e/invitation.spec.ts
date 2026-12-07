import { expect, test } from '@playwright/test';
import { formatEventDate } from '../src/lib/format';
import { invitation, NAMES, noSideScroll, openInvitation } from './support';

const scroller = (page: import('@playwright/test').Page) => page.getByLabel('Your invitation');

test('the greeting, then the envelope with the couple’s names, then the seal', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'You’re invited' })).toBeVisible();
  await expect(page.getByText('Annarose & Manasse', { exact: true })).toBeVisible({
    timeout: 10_000,
  });
  await expect(page.getByText('are getting married')).toBeVisible();
  await expect(page.getByRole('img', { name: /Mark 10:9/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open your invitation' })).toBeEnabled({
    timeout: 10_000,
  });
  await expect(page.getByText('Annarose & Manasse', { exact: true })).toHaveCount(0);
});

test('tapping the envelope front turns it over without waiting', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Annarose & Manasse', { exact: true })).toBeVisible({
    timeout: 10_000,
  });
  await page.waitForTimeout(2500); // the fly-in has landed
  await page.mouse.click(195, 400);
  await expect(page.getByRole('button', { name: 'Open your invitation' })).toBeEnabled({
    timeout: 3000,
  });
});

test('the invitation card, its event cards and the closing note @responsive', async ({ page }) => {
  await openInvitation(page);
  await expect(page.getByText(invitation.cover.verse.text)).toBeVisible();
  await expect(page.getByText(invitation.cover.verse.reference)).toBeVisible();
  await expect(page.getByText(invitation.cover.intro)).toBeVisible();
  await expect(page.getByText(invitation.cover.invite)).toBeAttached();
  for (const person of [invitation.brideDetails, invitation.groomDetails]) {
    for (const line of [person?.parents, person?.home]) {
      if (line) await expect(page.getByText(line)).toBeVisible();
    }
  }

  // No letter, signing, download or music is left anywhere, and nothing to open or close.
  for (const gone of [/Yes, I do/, /I swear/, /Seal it/, /Download/, /Sound|Music/]) {
    await expect(page.getByRole('button', { name: gone })).toHaveCount(0);
  }
  await expect(page.locator('[aria-expanded]')).toHaveCount(0);
  await expect(page.locator('video, audio')).toHaveCount(0);
  await expect(page.getByText(/^(Vibe|The colour)$/)).toHaveCount(0);

  // One card per event, each showing its dates and map links straight away.
  await expect(page.getByRole('article')).toHaveCount(invitation.chapters.length);
  for (const chapter of invitation.chapters) {
    const card = page.getByRole('article', { name: chapter.title });
    await expect(card.getByRole('heading', { level: 2, name: chapter.title })).toBeAttached();
    for (const e of chapter.events) {
      await expect(card.getByText(formatEventDate(e.date)).first()).toBeAttached();
      await expect(
        card.getByRole('link', { name: new RegExp(e.venueName.replace(/[.()]/g, '\\$&')) }),
      ).toHaveAttribute('href', e.mapsUrl);
    }
  }
  const lastCard = page.getByRole('article').last();
  await lastCard.scrollIntoViewIfNeeded();
  await expect(lastCard).toBeInViewport();

  // The closing note, signed with the couple's names.
  const note = page.getByText(invitation.closing.note);
  await note.scrollIntoViewIfNeeded();
  await expect(note).toBeVisible();
  await expect(page.getByText(invitation.closing.signoff)).toBeVisible();

  expect(await noSideScroll(page)).toBe(false);
});

test('the names are written out like a pen, and a tap finishes them', async ({ page }) => {
  await openInvitation(page);
  const letters = page.locator('h1 span[class*="char"]');
  expect(await letters.count()).toBeGreaterThan(10);
  const lastClip = await letters.last().evaluate((el) => getComputedStyle(el).clipPath);
  expect(lastClip).not.toBe('none');
  await expect(page.locator('[data-pen-cursor] svg')).toBeVisible();
  // Screen readers get the whole names from the start.
  await expect(page.locator('h1 .sr-only')).toHaveCount(2);
  await page.getByRole('heading', { level: 1 }).click();
  await expect(letters).toHaveCount(0);
  await expect(page.locator('[data-pen-cursor]')).toHaveCount(0);
  await expect(page.getByText(invitation.cover.invite)).toBeVisible();
});

test('a refresh goes straight back to the card without the envelope or the writing', async ({
  page,
}) => {
  await openInvitation(page);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: NAMES })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open your invitation' })).toHaveCount(0);
  await expect(page.locator('h1 span[class*="char"]')).toHaveCount(0);
});

test('after the names are written the card scrolls on to the events', async ({ page }) => {
  await openInvitation(page);
  expect(await scroller(page).evaluate((el) => el.scrollTop)).toBeLessThan(10);
  await expect
    .poll(() => scroller(page).evaluate((el) => el.scrollTop), { timeout: 20_000 })
    .toBeGreaterThan(200);
  await expect(page.getByRole('article').first()).toBeInViewport();
});

test('reading yourself cancels the automatic scroll', async ({ page }) => {
  await openInvitation(page);
  await scroller(page).hover();
  await page.mouse.wheel(0, 80);
  await page.waitForTimeout(500);
  const left = await scroller(page).evaluate((el) => el.scrollTop);
  expect(left).toBeGreaterThan(24);
  await page.waitForTimeout(9000);
  const now = await scroller(page).evaluate((el) => el.scrollTop);
  expect(Math.abs(now - left)).toBeLessThan(5);
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('the envelope still opens and the names are shown at once', async ({ page }) => {
    await openInvitation(page);
    const letters = page.locator('h1 span[class*="char"]');
    if ((await letters.count()) > 0) {
      expect(await letters.last().evaluate((el) => getComputedStyle(el).clipPath)).toBe('none');
    }
    await expect(page.locator('[data-pen-cursor] svg')).toBeHidden();
  });
});

test('if the handwriting fonts fail to load, the card still opens and reads fine', async ({
  page,
}) => {
  await page.route(/\.woff2?(\?.*)?$/, (route) =>
    /parisienne|great-vibes|allura|pinyon|alex-brush|sacramento|dancing|homemade/i.test(
      route.request().url(),
    )
      ? route.abort('failed')
      : route.continue(),
  );
  await openInvitation(page);
  expect(await noSideScroll(page)).toBe(false);
});

test('the whole journey runs without a single console error or warning', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  await openInvitation(page);
  await page.getByText(invitation.closing.note).scrollIntoViewIfNeeded();
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: NAMES })).toBeVisible();
  expect(problems).toEqual([]);
});

test('old links (bridesmaid letters, the admin) land on the invitation', async ({ page }) => {
  await page.goto('/#/l/0123456789abcdef0123456789abcdef01234567');
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByRole('button', { name: 'Open your invitation' })).toBeEnabled({
    timeout: 15_000,
  });
});
