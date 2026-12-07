import { lazy, Suspense, useCallback, useEffect, useState, type CSSProperties } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { invitation } from './content/invitation';
import { EnvelopeGate } from './envelope/EnvelopeGate';
import { makeRecipient } from './envelope/recipient';
import { PhoneStage } from './letter/PhoneStage';
import { DEFAULT_FONT_ID, handwritingVars } from './lib/handwriting';
import { markOpened, wasOpened } from './lib/openedSession';

// The card's pages are only needed after the envelope, so they load separately and the greeting
// appears sooner. The envelope screen starts fetching them while it plays.
const loadCard = () => import('./letter/InvitationCard');
const InvitationCard = lazy(() => loadCard().then((m) => ({ default: m.InvitationCard })));

const OPENED_KEY = 'invitation';

/** "You're invited", the envelope with the couple's names, the seal, then the invitation card. */
function InvitationPage() {
  // A refresh in the same tab goes straight to the card and does not replay the writing.
  const [resumed] = useState(() => wasOpened(OPENED_KEY));
  const [opened, setOpened] = useState(resumed);
  const onOpened = useCallback(() => {
    markOpened(OPENED_KEY);
    setOpened(true);
  }, []);

  useEffect(() => {
    if (!opened) void loadCard();
  }, [opened]);

  const card = (
    <Suspense fallback={<div style={{ height: '100%', background: 'var(--paper)' }} />}>
      <InvitationCard invitation={invitation} firstOpening={!resumed} />
    </Suspense>
  );

  if (!opened) {
    return (
      <PhoneStage palette="river" style={handwritingVars(DEFAULT_FONT_ID) as CSSProperties}>
        <EnvelopeGate
          fontId={DEFAULT_FONT_ID}
          recipient={makeRecipient(invitation)}
          onOpened={onOpened}
        >
          {null}
        </EnvelopeGate>
      </PhoneStage>
    );
  }
  return (
    <PhoneStage palette="river" style={handwritingVars(invitation.fontId) as CSSProperties}>
      <div className={resumed ? undefined : 'fade-in'} style={{ height: '100%' }}>
        {card}
      </div>
    </PhoneStage>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<InvitationPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
