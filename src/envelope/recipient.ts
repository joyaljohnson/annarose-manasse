import { coupleNames, type Invitation } from '../lib/letterTypes';

/** What the envelope's front says, and the seal's accessible name. */
export type Recipient = {
  /** Large, in handwriting: "Annarose & Manasse". */
  name: string;
  /** The smaller line under it. */
  from: string;
  /** Handwriting font for the front. */
  fontId?: string;
  /** The seal button's accessible name. */
  sealLabel: string;
};

export function makeRecipient(invitation: Invitation): Recipient {
  return {
    name: coupleNames(invitation),
    from: 'are getting married',
    fontId: invitation.fontId,
    sealLabel: 'Open your invitation',
  };
}
