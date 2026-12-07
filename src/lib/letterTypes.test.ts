import { describe, expect, it } from 'vitest';
import { invitation } from '../content/invitation';
import { HANDWRITING_FONTS } from './handwriting';
import { coupleNames, invitationSchema } from './letterTypes';

const base = {
  bride: 'A',
  groom: 'B',
  fontId: 'parisienne',
  cover: { verse: { text: 'Love', reference: '1 Cor 13' }, intro: 'Together', invite: 'Come' },
  chapters: [
    {
      id: 'c1',
      number: 1,
      title: 'T',
      theme: 'pearl',
      events: [
        { date: '2026-12-25', time: null, venueName: 'V', mapsUrl: 'https://example.com/x' },
      ],
    },
  ],
  closing: { note: 'Thanks', signoff: 'With love,' },
};

describe('invitationSchema', () => {
  it('accepts valid content with a null time', () => {
    expect(invitationSchema.safeParse(base).success).toBe(true);
  });

  it('rejects an unknown theme, bad dates and missing names', () => {
    const bad = structuredClone(base);
    bad.chapters[0]!.theme = 'neon';
    expect(invitationSchema.safeParse(bad).success).toBe(false);
    const badDate = structuredClone(base);
    badDate.chapters[0]!.events[0]!.date = '25/12/2026';
    expect(invitationSchema.safeParse(badDate).success).toBe(false);
    expect(invitationSchema.safeParse({ ...base, groom: '' }).success).toBe(false);
  });
});

describe('the invitation content', () => {
  it('is valid, with a known handwriting font and unique card ids', () => {
    const parsed = invitationSchema.safeParse(invitation);
    expect(parsed.error?.issues ?? []).toEqual([]);
    expect(HANDWRITING_FONTS.some((f) => f.id === invitation.fontId)).toBe(true);
    const ids = invitation.chapters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('names the couple', () => {
    expect(coupleNames(invitation)).toBe('Annarose & Manasse');
  });
});
