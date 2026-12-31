import Link from 'next/link';
import { SITE_CONTENT } from '../content/site';
import styles from './states.module.css';

export default function NotFound() {
  return (
    <section className={`container ${styles.wrapper}`}>
      <div className={styles.panel}>
        <p className={styles.eyebrow}>{SITE_CONTENT.states.notFoundCode}</p>
        <h1 className={styles.title}>{SITE_CONTENT.states.notFoundTitle}</h1>
        <p className={styles.body}>{SITE_CONTENT.states.notFoundBody}</p>
        <div className={styles.actions}>
          <Link href="/" className={styles.button}>
            {SITE_CONTENT.states.notFoundActionLabel}
          </Link>
          <Link href="/#case-studies" className={styles.secondaryLink}>
            Case studies
          </Link>
          <a
            href={SITE_CONTENT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryLink}
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
