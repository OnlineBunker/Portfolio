import { SITE_CONTENT } from '../content/site';
import styles from './states.module.css';

export default function Loading() {
  return (
    <section className={`container ${styles.wrapper}`} aria-busy="true" aria-live="polite">
      <div className={styles.skeletonHero}>
        <div className={styles.skeletonLineLg} />
        <div className={styles.skeletonLineSm} />
      </div>
      <div className={styles.skeletonFigure}>
        <span className={styles.skeletonStatus}>{SITE_CONTENT.states.loadingTitle}</span>
        <span className={styles.skeletonStatus}>{SITE_CONTENT.states.loadingDetail}</span>
      </div>
    </section>
  );
}
