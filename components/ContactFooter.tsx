import type { SiteContent } from '../content/types';
import styles from './ContactFooter.module.css';

export function ContactFooter({ site }: { site: SiteContent }) {
  return (
    <>
      <section
        id="contact"
        className={`container ${styles.section}`}
        aria-labelledby="contact-heading"
      >
        <div className={styles.grid}>
          <div className={styles.leadCol}>
            <p className={styles.eyebrow}>04 / LINKS</p>
            <h2 id="contact-heading" className={styles.title}>
              Contact.
            </h2>
            <p className={styles.lead}>{site.contactLead}</p>
          </div>

          <div className={styles.linksCol}>
            <ul className={styles.linkList}>
              {site.contactLinks.map((link) => {
                const isExternal = link.href.startsWith('http') || link.href.endsWith('.pdf');
                const arrow = link.href.startsWith('mailto:') ? '→' : '↗';
                return (
                  <li key={link.href} className={styles.linkItem}>
                    <a
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className={styles.linkRow}
                    >
                      <span className={styles.linkText}>
                        <span className={styles.linkLabel}>{link.label}</span>
                        {link.note && <span className={styles.linkNote}>{link.note}</span>}
                      </span>
                      <span className={styles.linkArrow} aria-hidden="true">
                        {arrow}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <p className={styles.footerMeta}>
            {site.name} · {site.location}
          </p>
          <a href="#top" className={styles.backToTop}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
