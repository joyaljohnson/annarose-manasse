import { expect, test } from '@playwright/test';
import { formatEventDate } from '../src/lib/format';
import { invitation, NAMES, noSideScroll, openInvitation } from './support';

const first = invitation.chapters[0]!;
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

test('the invitation card and its event cards @responsive', async ({ page }) => {
  await openInvitation(page);
  await expect(page.getByText(invitation.cover.intro)).toBeVisible();
  await expect(page.getByText(invitation.cover.invite)).toBeAttached();

  // No letter, signing, download or music is left anywhere.
  for (const gone of [/Yes, I do/, /I swear/, /Seal it/, /Download/, /Sound|Music/]) {
    await expect(page.getByRole('button', { name: gone })).toHaveCount(0);
  }
  await expect(page.locator('video, audio')).toHaveCount(0);

  // One card per event, closed at first, opening on tap with the date and a map link.
  const cards = page.getByRole('button', { name: /Chapter (One|Two|Three|Four)/ });
  await expect(cards).toHaveCount(invitation.chapters.length);
  const card = page.getByRole('button', { name: new RegExp(first.title) });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('aria-expanded', 'false');
  await card.click();
  await expect(card).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText(formatEventDate(first.events[0]!.date))).toBeVisible();
  await expect(
    page.getByRole('link', { name: new RegExp(first.events[0]!.venueName) }).first(),
  ).toHaveAttribute('href', first.events[0]!.mapsUrl);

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
  await expect(page.locator('h1 .sr-only')).toBeAttached();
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

test('after the names are written the card scrolls on to the events, and chapter one opens', async ({
  page,
}) => {
  await openInvitation(page);
  expect(await scroller(page).evaluate((el) => el.scrollTop)).toBeLessThan(10);
  await expect
    .poll(() => scroller(page).evaluate((el) => el.scrollTop), { timeout: 20_000 })
    .toBeGreaterThan(200);
  await expect(page.getByRole('button', { name: /Chapter One/ })).toHaveAttribute(
    'aria-expanded',
    'true',
    { timeout: 10_000 },
  );
  await expect(page.getByRole('button', { name: /Chapter Two/ })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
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
  for (const card of await page.getByRole('button', { name: /Chapter/ }).all()) {
    await card.scrollIntoViewIfNeeded();
    await card.click();
  }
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
