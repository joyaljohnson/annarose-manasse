import { useCallback, useEffect, useMemo, useState } from 'react';
import { loadHandwritingFont } from '../lib/handwriting';
import type { Invitation } from '../lib/letterTypes';
import { LetterScroll } from './LetterScroll';
import { ChaptersPage } from './pages/ChaptersPage';
import { ClosingPage } from './pages/ClosingPage';
import { CoverPage } from './pages/CoverPage';

type InvitationCardProps = {
  invitation: Invitation;
  /** First opening only: write the names like a pen, then ease on to the event cards. */
  firstOpening?: boolean;
};

/** The invitation itself: the card's front, the event cards and a closing note, in one vertical scroll. */
export function InvitationCard({ invitation, firstOpening = false }: InvitationCardProps) {
  const [written, setWritten] = useState(false);
  const onWritten = useCallback(() => setWritten(true), []);

  useEffect(() => {
    void loadHandwritingFont(invitation.fontId);
  }, [invitation.fontId]);

  const pages = useMemo(
    () => [
      {
        key: 'cover',
        label: 'Invitation',
        node: <CoverPage invitation={invitation} write={firstOpening} onWritten={onWritten} />,
      },
      {
        key: 'events',
        label: 'Events',
        node: <ChaptersPage chapters={invitation.chapters} moodboard={invitation.moodboard} />,
      },
      { key: 'closing', label: 'With love', node: <ClosingPage invitation={invitation} /> },
    ],
    [invitation, firstOpening, onWritten],
  );

  return (
    <div
      data-palette="river"
      style={{ position: 'relative', height: '100%', background: 'var(--paper)' }}
    >
      <LetterScroll pages={pages} autoAdvanceAfterMs={firstOpening && written ? 3000 : undefined} />
    </div>
  );
}
