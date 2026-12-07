import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { Invitation } from '../../lib/letterTypes';
import { Flourish } from '../Flourish';
import { PenCursor } from '../PenCursor';
import { PenWriting } from '../PenWriting';
import { penSchedule, splitGraphemes } from '../penTiming';
import styles from './pages.module.css';

type CoverPageProps = {
  invitation: Invitation;
  /** Write the couple's names out like a pen (first opening only). */
  write?: boolean;
  /** Called once the writing has finished (or was skipped by a tap). */
  onWritten?: () => void;
};

const START_MS = 900; // let the card finish fading in first

/** The front of the invitation card: the intro line, the couple's names and the invitation. */
export function CoverPage({ invitation, write = false, onWritten }: CoverPageProps) {
  const [skipped, setSkipped] = useState(false);
  const [startedAt] = useState(() => performance.now());
  const innerRef = useRef<HTMLDivElement>(null);
  const namesRef = useRef<HTMLHeadingElement>(null);
  const animate = write && !skipped;
  const names = `${invitation.bride}\n&\n${invitation.groom}`;

  const plan = useMemo(() => {
    const chars = splitGraphemes(names);
    const schedule = penSchedule(chars, { perCharMs: 150, maxTotalMs: 4500 });
    return { chars, schedule, endMs: START_MS + schedule.totalMs };
  }, [names]);

  const penBlocks = useMemo(
    () => [{ ref: namesRef, startMs: START_MS, schedule: plan.schedule }],
    [plan],
  );

  useEffect(() => {
    if (!write || !onWritten) return;
    if (skipped) {
      onWritten();
      return;
    }
    const id = setTimeout(onWritten, plan.endMs);
    return () => clearTimeout(id);
  }, [write, skipped, onWritten, plan]);

  // The invitation line appears once the names are written.
  const after: CSSProperties | undefined = animate
    ? { animationDelay: `${plan.endMs}ms` }
    : undefined;

  return (
    <div className={styles.page}>
      {/* Tapping the card while it is being written shows the finished names straight away. */}
      <div
        ref={innerRef}
        className={`${styles.inner} ${styles.cover}`}
        onPointerDown={animate ? () => setSkipped(true) : undefined}
      >
        {animate && <PenCursor containerRef={innerRef} blocks={penBlocks} startedAt={startedAt} />}
        <p className={`${styles.label} ${animate ? 'fade-in' : ''}`}>{invitation.cover.intro}</p>
        <h1 ref={namesRef} className={`hand ${styles.names}`}>
          {animate ? (
            <PenWriting chars={plan.chars} schedule={plan.schedule} startMs={START_MS} />
          ) : (
            names
          )}
        </h1>
        <Flourish className={`${styles.flourish} ${animate ? 'fade-in' : ''}`} />
        <p className={`${styles.invite} ${animate ? 'fade-in' : ''}`} style={after}>
          {invitation.cover.invite}
        </p>
      </div>
    </div>
  );
}
