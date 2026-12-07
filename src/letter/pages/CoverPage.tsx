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

/** The lines under a name: parents, then the family home. */
function Family({
  person,
  className,
  style,
}: {
  person: Invitation['brideDetails'];
  className: string;
  style: CSSProperties | undefined;
}) {
  if (!person?.parents && !person?.home) return null;
  return (
    <span className={`${styles.family} ${className}`} style={style}>
      {person.parents && <span>{person.parents}</span>}
      {person.home && <span className={styles.home}>{person.home}</span>}
    </span>
  );
}

const START_MS = 900; // let the card finish fading in first
const GAP_MS = 350; // the pen lifts between the two names

/** The front of the invitation card: a verse, the intro line, the couple's names and the invitation. */
export function CoverPage({ invitation, write = false, onWritten }: CoverPageProps) {
  const [skipped, setSkipped] = useState(false);
  const [startedAt] = useState(() => performance.now());
  const innerRef = useRef<HTMLDivElement>(null);
  const brideRef = useRef<HTMLSpanElement>(null);
  const groomRef = useRef<HTMLSpanElement>(null);
  const animate = write && !skipped;

  const bride = invitation.brideDetails?.fullName ?? invitation.bride;
  const groom = `&\n${invitation.groomDetails?.fullName ?? invitation.groom}`;

  // Two blocks written one after the other: the bride's name, then "& groom".
  const plan = useMemo(() => {
    const brideChars = splitGraphemes(bride);
    const groomChars = splitGraphemes(groom);
    const brideSchedule = penSchedule(brideChars, { perCharMs: 150, maxTotalMs: 2400 });
    const groomSchedule = penSchedule(groomChars, { perCharMs: 150, maxTotalMs: 2400 });
    const groomStart = START_MS + brideSchedule.totalMs + GAP_MS;
    return {
      bride: { chars: brideChars, schedule: brideSchedule, startMs: START_MS },
      groom: { chars: groomChars, schedule: groomSchedule, startMs: groomStart },
      brideEndMs: START_MS + brideSchedule.totalMs,
      endMs: groomStart + groomSchedule.totalMs,
    };
  }, [bride, groom]);

  const penBlocks = useMemo(
    () => [
      { ref: brideRef, startMs: plan.bride.startMs, schedule: plan.bride.schedule },
      { ref: groomRef, startMs: plan.groom.startMs, schedule: plan.groom.schedule },
    ],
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

  // Lines that appear once the writing above them is done.
  const delay = (ms: number): CSSProperties | undefined =>
    animate ? { animationDelay: `${ms}ms` } : undefined;
  const fade = animate ? 'fade-in' : '';

  return (
    <div className={styles.page}>
      {/* Tapping the card while it is being written shows the finished names straight away. */}
      <div
        ref={innerRef}
        className={`${styles.inner} ${styles.cover}`}
        onPointerDown={animate ? () => setSkipped(true) : undefined}
      >
        {animate && <PenCursor containerRef={innerRef} blocks={penBlocks} startedAt={startedAt} />}
        <figure className={`${styles.verse} ${fade}`}>
          <blockquote>
            <p>“{invitation.cover.verse.text}”</p>
          </blockquote>
          <figcaption className={styles.label}>{invitation.cover.verse.reference}</figcaption>
        </figure>
        <p className={`${styles.label} ${fade}`}>{invitation.cover.intro}</p>
        <h1 className={styles.names}>
          <span ref={brideRef} className={`hand ${styles.name}`}>
            {animate ? <PenWriting {...plan.bride} /> : bride}
          </span>
          <Family
            person={invitation.brideDetails}
            className={fade}
            style={delay(plan.brideEndMs)}
          />
          <span ref={groomRef} className={`hand ${styles.name}`}>
            {animate ? <PenWriting {...plan.groom} /> : groom}
          </span>
          <Family person={invitation.groomDetails} className={fade} style={delay(plan.endMs)} />
        </h1>
        <Flourish className={`${styles.flourish} ${fade}`} />
        <p className={`${styles.invite} ${fade}`} style={delay(plan.endMs)}>
          {invitation.cover.invite}
        </p>
      </div>
    </div>
  );
}
