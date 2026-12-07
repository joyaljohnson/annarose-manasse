import { z } from 'zod';

export const CHAPTER_THEMES = ['pearl', 'jewel', 'gold', 'pastel-metallic'] as const;
export type ChapterTheme = (typeof CHAPTER_THEMES)[number];

const required = (what: string) => z.string().min(1, `Please enter ${what}.`);

const eventSchema = z.object({
  label: z.string().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Please pick a date.'),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Please enter a time like 18:30.')
    .nullable(),
  timeNote: z.string().optional(),
  venueName: required('the venue name'),
  mapsUrl: z.string().url('Please paste a full Google Maps link, starting with https://'),
});

const chapterSchema = z.object({
  id: z.string(),
  number: z.number().int().min(1),
  title: z.string().min(1),
  theme: z.enum(CHAPTER_THEMES),
  /** Optional; falls back to the theme's default icon. */
  icon: z.enum(['home', 'ring', 'sunset', 'bible']).optional(),
  events: z.array(eventSchema).min(1).max(2),
});

/** How a name is printed on the card: the full name, and a line for the family under it. */
const personSchema = z.object({
  fullName: required('the full name'),
  /** e.g. "D/O CA Pauly and Shaija Pauly". */
  parents: z.string().optional(),
  /** The family home, e.g. "Chettungal House, Ayroor". */
  home: z.string().optional(),
});

/** The wedding invitation: the same for every guest, kept in src/content/invitation.ts. */
export const invitationSchema = z.object({
  bride: required('the bride’s name'),
  groom: required('the groom’s name'),
  /** Optional: the names as printed on the card (the short names stay on the envelope). */
  brideDetails: personSchema.optional(),
  groomDetails: personSchema.optional(),
  /** Handwriting font for the names (an id from src/lib/handwriting.ts). */
  fontId: z.string(),
  cover: z.object({
    /** A Bible verse at the top of the card. */
    verse: z.object({ text: required('the verse'), reference: required('the verse reference') }),
    /** Small line above the names, e.g. "Together with their families". */
    intro: required('the line above the names'),
    /** The invitation itself, under the names. */
    invite: required('the invitation line'),
  }),
  chapters: z.array(chapterSchema).min(1),
  /** The note after the event cards, signed with the couple's names. */
  closing: z.object({ note: required('the closing note'), signoff: required('the sign-off') }),
  /** An optional link under the event cards, such as a Pinterest board for outfit ideas. */
  moodboard: z
    .object({
      label: required('a label for the link'),
      url: z.string().url('Please paste the full link, starting with https://'),
    })
    .optional(),
});

export type Invitation = z.infer<typeof invitationSchema>;
export type LetterChapter = z.infer<typeof chapterSchema>;
export type LetterEvent = z.infer<typeof eventSchema>;

/** "Annarose & Manasse". */
export const coupleNames = (inv: Pick<Invitation, 'bride' | 'groom'>) =>
  `${inv.bride} & ${inv.groom}`;
