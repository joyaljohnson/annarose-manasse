import { chapterLabel, describeEventTime, formatEventDate } from '../../lib/format';
import type { Invitation, LetterChapter } from '../../lib/letterTypes';
import { ChapterIcon, DEFAULT_ICON_FOR_THEME } from '../ChapterIcon';
import styles from './pages.module.css';

function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Dates, times and venues. */
function EventList({ chapter }: { chapter: LetterChapter }) {
  const many = chapter.events.length > 1;
  return (
    <div className={styles.cardInner}>
      {chapter.events.map((e) => (
        <div key={`${e.date}-${e.venueName}`} className={styles.event}>
          {many && e.label && <span className={styles.eventLabel}>{e.label}</span>}
          <span className={styles.date}>{formatEventDate(e.date)}</span>
          <span>{describeEventTime(e.time, e.timeNote)}</span>
          <a
            className={styles.venueLink}
            href={e.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <PinIcon className={styles.pin} />
            <span className={styles.venueText}>{e.venueName}</span>
            <span className="sr-only"> (opens map in a new tab)</span>
          </a>
        </div>
      ))}
    </div>
  );
}

/** One event: its icon and name, then when and where. */
export function ChapterCard({ chapter }: { chapter: LetterChapter }) {
  return (
    <article
      className={styles.card}
      data-theme={chapter.theme}
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className={styles.cardHead}>
        <ChapterIcon name={chapter.icon ?? DEFAULT_ICON_FOR_THEME[chapter.theme]} open />
        <span>
          <span className={styles.label}>{chapterLabel(chapter.number)}</span>
          <h2 id={`${chapter.id}-title`} className={styles.cardTitle}>
            {chapter.title}
          </h2>
        </span>
      </div>
      <EventList chapter={chapter} />
    </article>
  );
}

export function Moodboard({ moodboard }: { moodboard: NonNullable<Invitation['moodboard']> }) {
  return (
    <section className={styles.moodboard} aria-labelledby="moodboard-title">
      <svg className={styles.moodIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M9 3h6l-1 6 3 3H7l3-3-1-6Zm3 9v8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h2 id="moodboard-title" className={styles.label}>
        Moodboard
      </h2>
      <a className={styles.moodLink} href={moodboard.url} target="_blank" rel="noopener noreferrer">
        {moodboard.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  );
}

export function ChaptersPage({
  chapters,
  moodboard,
}: {
  chapters: readonly LetterChapter[];
  moodboard?: Invitation['moodboard'];
}) {
  return (
    <div className={styles.page}>
      <div className={`${styles.inner} ${styles.cards}`}>
        {chapters.map((c) => (
          <ChapterCard key={c.id} chapter={c} />
        ))}
        {moodboard && <Moodboard moodboard={moodboard} />}
      </div>
    </div>
  );
}
