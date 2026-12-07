import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from 'react';
import { handwritingVars, loadHandwritingFont } from '../lib/handwriting';
import { Flourish } from '../letter/Flourish';
import styles from './EnvelopeScene.module.css';
import type { Recipient } from './recipient';

type EnvelopeSceneProps = {
  /** Called once the opening animation has finished and the letter should take over. */
  onOpened: () => void;
  /** Called straight from the tap on the seal. */
  onSealTap?: () => void;
  /** Handwriting font for "A letter for you" (the default font). */
  fontId: string;
  /** The name and sender written on the envelope's front. */
  recipient: Recipient;
};

// The animation code is a separate download, so the greeting can appear first.
const loadStage = () => import('./EnvelopeStage');
const EnvelopeStage = lazy(loadStage);

/** The first screen: plain paper with "You're invited". index.html draws a copy of it before any script. */
export function GreetingScreen({ fontId }: { fontId: string }) {
  return (
    <div className={styles.scene} style={handwritingVars(fontId) as CSSProperties}>
      <div className={styles.greeting}>
        <h1 className={`hand ${styles.heading}`}>You&rsquo;re invited</h1>
        <Flourish className={styles.headingFlourish} />
      </div>
    </div>
  );
}

/** Keeps the greeting up until the animation code and her handwriting are here, then the envelope. */
export function EnvelopeScene({ onOpened, onSealTap, fontId, recipient }: EnvelopeSceneProps) {
  const [ready, setReady] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    void (async () => {
      // Her handwriting for the name on the envelope, but never wait long for it.
      await Promise.all([
        loadStage().catch(() => undefined),
        Promise.race([
          loadHandwritingFont(recipient.fontId ?? fontId).catch(() => undefined),
          new Promise((r) => setTimeout(r, 1500)),
        ]),
      ]);
      if (mounted.current) setReady(true);
    })();
    return () => {
      mounted.current = false;
    };
  }, [fontId, recipient.fontId]);

  if (!ready) return <GreetingScreen fontId={fontId} />;
  return (
    <Suspense fallback={<GreetingScreen fontId={fontId} />}>
      <EnvelopeStage
        fontId={fontId}
        onOpened={onOpened}
        onSealTap={onSealTap}
        recipient={recipient}
      />
    </Suspense>
  );
}
