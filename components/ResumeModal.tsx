'use client';

import { useEffect, useState } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  EDUCATION_DATA,
  EXPERIENCE_ROLES,
  RECOGNITION_BADGES,
  SKILL_GROUPS,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './ResumeModal.module.css';

export function ResumeModal() {
  const { resumeOpen, closeResume } = useHardware();
  const [tab, setTab] = useState<'dossier' | 'pdf'>('dossier');

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeResume();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resumeOpen, closeResume]);

  if (!resumeOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={closeResume}
      role="presentation"
      data-testid="resume-modal-backdrop"
    >
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onClick={(e) => e.stopPropagation()}
        data-testid="resume-modal"
      >
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Resume view format">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'dossier'}
              className={styles.tabBtn}
              data-active={tab === 'dossier' ? 'true' : 'false'}
              onClick={() => {
                soundEngine.playDetent();
                setTab('dossier');
              }}
              data-testid="resume-tab-dossier"
            >
              Interactive Dossier
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'pdf'}
              className={styles.tabBtn}
              data-active={tab === 'pdf' ? 'true' : 'false'}
              onClick={() => {
                soundEngine.playDetent();
                setTab('pdf');
              }}
              data-testid="resume-tab-pdf"
            >
              Dec 23 PDF Preview
            </button>
          </div>

          <div className={styles.actions}>
            <a
              href={CONTACT_INFO.resumePdfPath}
              download="Yash_Dhankhar_Resume.pdf"
              className={styles.downloadBtn}
              onClick={() => soundEngine.playKeycap(240)}
              data-testid="resume-download-btn"
            >
              Download PDF ↓
            </a>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeResume}
              aria-label="Close inline resume"
              data-testid="resume-close-btn"
            >
              ✕
            </button>
          </div>
        </div>

        {tab === 'pdf' ? (
          <div className={styles.pdfFrameWrap}>
            <iframe
              src={CONTACT_INFO.resumePdfPath}
              title="Yash Dhankhar Resume PDF"
              className={styles.pdfIframe}
            />
          </div>
        ) : (
          <div className={styles.paperBody}>
            <header className={styles.docHeader}>
              <div>
                <h2 id="resume-modal-title" className={styles.docName}>
                  {CONTACT_INFO.name}
                </h2>
                <p className={styles.docHeadline}>
                  AI Systems, LLM Inference &amp; Full-Stack Engineer · {CONTACT_INFO.location}
                </p>
              </div>
              <div className={styles.docLinks}>
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                <a href={CONTACT_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                  {CONTACT_INFO.githubHandle} ↗
                </a>
                <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  {CONTACT_INFO.linkedinHandle} ↗
                </a>
              </div>
            </header>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>EDUCATION</h3>
              <div className={styles.splitRow}>
                <strong>{EDUCATION_DATA.degree}</strong>
                <span>{EDUCATION_DATA.period}</span>
              </div>
              <p className={styles.docSub}>
                {EDUCATION_DATA.school} · {EDUCATION_DATA.location}
              </p>
              <p className={styles.docText}>
                Coursework: {EDUCATION_DATA.coursework.join(' · ')}
              </p>
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>EXPERIENCE</h3>
              {EXPERIENCE_ROLES.map((role) => (
                <div key={role.company} className={styles.entryBlock}>
                  <div className={styles.splitRow}>
                    <strong>
                      {role.role} — {role.company}
                    </strong>
                    <span>
                      {role.period} · {role.location}
                    </span>
                  </div>
                  <ul className={styles.bulletList}>
                    {role.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>FLAGSHIP SYSTEMS &amp; OPEN SOURCE</h3>
              {CARTRIDGES.map((c) => (
                <div key={c.id} className={styles.entryBlock}>
                  <div className={styles.splitRow}>
                    <strong>{c.fullTitle}</strong>
                    <a
                      href={c.liveUrl ?? c.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      {c.liveUrl ? 'Live / Repo ↗' : 'GitHub ↗'}
                    </a>
                  </div>
                  <p className={styles.docText}>{c.summary}</p>
                </div>
              ))}
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>TECHNICAL SKILLS</h3>
              <div className={styles.skillsGrid}>
                {SKILL_GROUPS.map((g) => (
                  <p key={g.category} className={styles.docText}>
                    <strong>{g.category}:</strong> {g.items}
                  </p>
                ))}
              </div>
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>ACHIEVEMENTS &amp; ATHLETICS</h3>
              <ul className={styles.bulletList}>
                {RECOGNITION_BADGES.map((r) => (
                  <li key={r.title}>
                    <strong>{r.title}:</strong> {r.detail}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
