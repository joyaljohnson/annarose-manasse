import { useState, type ReactNode } from 'react';
import { EnvelopeScene } from './EnvelopeScene';
import type { Recipient } from './recipient';

type EnvelopeGateProps = {
  fontId: string;
  recipient: Recipient;
  onOpened?: () => void;
  onSealTap?: () => void;
  /** Rendered after the envelope has opened. */
  children: ReactNode;
};

/** Shows the envelope until it has opened, then hands over to the letter with a fade. */
export function EnvelopeGate({
  fontId,
  recipient,
  onOpened,
  onSealTap,
  children,
}: EnvelopeGateProps) {
  const [opened, setOpened] = useState(false);
  if (!opened) {
    return (
      <EnvelopeScene
        fontId={fontId}
        recipient={recipient}
        onSealTap={onSealTap}
        onOpened={() => {
          setOpened(true);
          onOpened?.();
        }}
      />
    );
  }
  return (
    <div className="fade-in" style={{ height: '100%' }}>
      {children}
    </div>
  );
}
