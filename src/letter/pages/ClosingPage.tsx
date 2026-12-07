import { coupleNames, type Invitation } from '../../lib/letterTypes';
import { Flourish } from '../Flourish';
import styles from './pages.module.css';

/** The last page: a short note from the couple, signed in their handwriting. */
export function ClosingPage({ invitation }: { invitation: Invitation }) {
  return (
    <div className={styles.page}>
      <div className={`${styles.inner} ${styles.closing}`}>
        <Flourish className={styles.flourish} />
        <p className={styles.closingNote}>{invitation.closing.note}</p>
        <p className={styles.signoff}>
          <span>{invitation.closing.signoff}</span>
          <span className={`hand ${styles.signature}`}>{coupleNames(invitation)}</span>
        </p>
      </div>
    </div>
  );
}
