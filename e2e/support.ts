import { expect, type Page } from '@playwright/test';
import { invitation } from '../src/content/invitation';

export { invitation };

const brideName = invitation.brideDetails?.fullName ?? invitation.bride;
const groomName = invitation.groomDetails?.fullName ?? invitation.groom;

/** The couple's names as the card's heading reads them (a family line may sit between). */
export const NAMES = new RegExp(`${brideName}[\\s\\S]*&\\s*${groomName}`);

/** Opens the site, waits for the envelope to turn over and taps the seal. */
export async function openInvitation(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open your invitation' }).click({ timeout: 15_000 });
  await expect(page.getByRole('heading', { level: 1, name: NAMES })).toBeVisible({
    timeout: 15_000,
  });
}

export const noSideScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
