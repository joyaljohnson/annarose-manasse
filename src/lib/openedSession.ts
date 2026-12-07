/**
 * Remembers, for the current tab only, that a link has already been opened, so a refresh goes
 * straight back to the letter instead of replaying the envelope (and is not counted as a view).
 * sessionStorage is cleared when the tab closes. Storage can be unavailable (private windows,
 * blocked site data), so every call is wrapped and the app works without it.
 */
const key = (token: string) => `opened:${token}`;

function store(): Storage | null {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null;
  }
}

export function markOpened(token: string): void {
  try {
    store()?.setItem(key(token), '1');
  } catch {
    /* ignore */
  }
}

export function wasOpened(token: string): boolean {
  try {
    return store()?.getItem(key(token)) === '1';
  } catch {
    return false;
  }
}

export function forgetOpened(token: string): void {
  try {
    store()?.removeItem(key(token));
  } catch {
    /* ignore */
  }
}
