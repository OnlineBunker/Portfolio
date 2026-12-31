import type { ExperienceData } from '../content/types';
import styles from './ExperienceSection.module.css';

export function ExperienceSection({ data }: { data: ExperienceData }) {
  return (
    <section
      id="experience"
      className={`container ${styles.section}`}
      aria-labelledby="experience-heading"
    >
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleCol}>
          <p className={styles.sectionEyebrow}>03 / WORK HISTORY &amp; EDUCATION</p>
          <h2 id="experience-heading" className={styles.sectionTitle}>
            Experience &amp; background.
          </h2>
        </div>
        <div className={styles.sectionAside}>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeLink}
          >
            <span>Resume PDF (23 Dec 2026)</span>
            <span className={styles.linkArrow} aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Roles */}
      <div className={styles.rolesList}>
        {data.roles.map((role) => (
          <article key={`${role.organization}-${role.period}`} className={styles.roleRow}>
            <div className={styles.roleMeta}>
              <p className={`tabular ${styles.rolePeriod}`}>{role.period}</p>
              <p className={styles.roleOrg}>{role.organization}</p>
              <p className={styles.roleLocation}>{role.location}</p>
            </div>
            <div className={styles.roleContent}>
              <h3 className={styles.roleTitle}>{role.role}</h3>
              <ul className={styles.bullets}>
                {role.bullets.map((bullet) => (
                  <li key={bullet} className={styles.bullet}>
                    {bullet}
                  </li>
                ))}
              </ul>
              <p className={styles.sourceLine}>Source: {role.source}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Education & Recognition */}
      <div className={styles.subGrid}>
        <div className={styles.subCol}>
          <p className={styles.colEyebrow}>EDUCATION</p>
          <h3 className={styles.subTitle}>{data.education.degree}</h3>
          <p className={styles.subBody}>{data.education.institution}</p>
          <p className={`tabular ${styles.subMeta}`}>
            {data.education.period} · {data.education.location}
          </p>
          <p className={styles.coursework}>
            Coursework: {data.education.coursework.join(' · ')}
          </p>
          <p className={styles.sourceLine}>Source: {data.education.source}</p>
        </div>

        <div className={styles.subCol}>
          <p className={styles.colEyebrow}>RECOGNITION</p>
          <ul className={styles.recList}>
            {data.recognition.map((item) => (
              <li key={item.title} className={styles.recItem}>
                <h3 className={styles.subTitle}>{item.title}</h3>
                <p className={styles.subBody}>{item.detail}</p>
                <p className={styles.sourceLine}>Source: {item.source}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
