import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { openInvitation } from './support';

// WCAG 2.1 A and AA rules, run on every screen a guest can reach.
async function scan(page: Page, label: string) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const summary = results.violations.map(
    (v) =>
      `${label}: ${v.id} (${v.impact}) ${v.help}\n   ${v.nodes
        .slice(0, 3)
        .map((n) => n.target.join(' '))
        .join('\n   ')}`,
  );
  expect(summary, summary.join('\n')).toEqual([]);
}

test('the envelope, front and back', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Annarose & Manasse', { exact: true })).toBeVisible({
    timeout: 10_000,
  });
  await scan(page, 'envelope front');
  await expect(page.getByRole('button', { name: 'Open your invitation' })).toBeEnabled({
    timeout: 10_000,
  });
  await scan(page, 'envelope back');
});

test('the invitation card, the events and the closing note', async ({ page }) => {
  await openInvitation(page);
  await page.getByRole('heading', { level: 1 }).click(); // finish the writing
  await page.waitForTimeout(700);
  await scan(page, 'cover');
  await page.getByRole('article').first().scrollIntoViewIfNeeded();
  await scan(page, 'events');
  await page.getByRole('article').last().scrollIntoViewIfNeeded();
  await scan(page, 'closing');
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('the card', async ({ page }) => {
    await openInvitation(page);
    await scan(page, 'card, reduced motion');
  });
});
