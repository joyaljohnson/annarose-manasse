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
  vibe: required('the vibe'),
  dressCode: required('the colour'),
  dressCodeNote: z.string().optional(),
  /** Colour strip under "The colour" (hex codes). Left out, the chapter's theme supplies a default. */
  swatches: z
    .array(
      z.object({
        name: z.string().optional(),
        hex: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Write each colour like: Champagne #F7E7CE'),
      }),
    )
    .max(12)
    .optional(),
});

/** The wedding invitation: the same for every guest, kept in src/content/invitation.ts. */
export const invitationSchema = z.object({
  bride: required('the bride’s name'),
  groom: required('the groom’s name'),
  /** Handwriting font for the names (an id from src/lib/handwriting.ts). */
  fontId: z.string(),
  cover: z.object({
    /** Small line above the names, e.g. "Together with their families". */
    intro: required('the line above the names'),
    /** The invitation itself, under the names. */
    invite: required('the invitation line'),
  }),
  chapters: z.array(chapterSchema).min(1),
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
