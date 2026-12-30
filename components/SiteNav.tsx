import Link from 'next/link';
import styles from './SiteNav.module.css';

export function SiteNav() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          Yash Dhankhar
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#engine" className={styles.link}>
            Engine
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Resume
          </a>
          <a
            href="https://github.com/OnlineBunker"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
