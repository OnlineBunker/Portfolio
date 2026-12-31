'use client';

import { SITE_CONTENT } from '../content/site';
import '../styles/tokens.css';
import './globals.css';
import styles from './states.module.css';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main id="main-content">
          <section className={`container ${styles.wrapper}`}>
            <div className={styles.panel} role="alert">
              <p className={styles.eyebrow}>Error</p>
              <h1 className={styles.title}>{SITE_CONTENT.states.errorTitle}</h1>
              <p className={styles.body}>{SITE_CONTENT.states.errorBody}</p>
              <div className={styles.actions}>
                <button type="button" onClick={reset} className={styles.button}>
                  {SITE_CONTENT.states.errorRetryLabel}
                </button>
                <a
                  href={SITE_CONTENT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryLink}
                >
                  GitHub
                </a>
                <a href={`mailto:${SITE_CONTENT.email}`} className={styles.secondaryLink}>
                  Email
                </a>
              </div>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
