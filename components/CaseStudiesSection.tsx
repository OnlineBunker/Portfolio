import type { CaseStudy } from '../content/types';
import styles from './CaseStudiesSection.module.css';

export function CaseStudiesSection({ studies }: { studies: readonly CaseStudy[] }) {
  return (
    <section
      id="case-studies"
      className={`container ${styles.section}`}
      aria-labelledby="case-studies-heading"
    >
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleCol}>
          <p className={styles.sectionEyebrow}>01 / THREE SYSTEMS</p>
          <h2 id="case-studies-heading" className={styles.sectionTitle}>
            Case studies.
          </h2>
        </div>
        <div className={styles.sectionAside}>
          <p className={styles.sectionIntro}>
            Three systems documented with the problem in one sentence, measured
            outcomes on the first screen, the two decisions that mattered, and
            what failed.
          </p>
        </div>
      </div>

      <div className={styles.studiesList}>
        {studies.map((study) => (
          <article
            key={study.id}
            id={study.id}
            className={styles.study}
            aria-labelledby={`study-title-${study.id}`}
          >
            {/* Header row: 7/5 desktop split */}
            <div className={styles.studyHeader}>
              <div className={styles.studyHeaderMain}>
                <p className={`tabular ${styles.studyIndex}`}>
                  {study.index} · {study.title.toUpperCase()}
                </p>
                <h3 id={`study-title-${study.id}`} className={styles.studyTitle}>
                  {study.subtitle}
                </h3>
                <p className={styles.studyProblem}>{study.problem}</p>
              </div>

              <div className={styles.studyHeaderMeta}>
                <div className={styles.linksRow}>
                  {study.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.studyLink}
                    >
                      <span>{link.label}</span>
                      <span className={styles.linkArrow} aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
                <p className={styles.stackLine}>{study.stack.join(' · ')}</p>
                {study.liveNote && (
                  <p className={styles.liveNote}>{study.liveNote}</p>
                )}
              </div>
            </div>

            {/* First-screen result ledger */}
            <dl className={styles.resultsLedger} aria-label={`${study.title} measured results`}>
              {study.firstScreenResults.map((metric) => (
                <div key={metric.label} className={styles.resultCell}>
                  <dt className={styles.resultLabel}>{metric.label}</dt>
                  <dd className={`tabular ${styles.resultValue}`}>{metric.value}</dd>
                  <dd className={styles.resultDenom}>{metric.denominator}</dd>
                  {metric.comparison && (
                    <dd className={styles.resultComp}>{metric.comparison}</dd>
                  )}
                  <dd className={styles.resultSource}>{metric.source}</dd>
                </div>
              ))}
            </dl>

            {/* Decisions & What Failed: 6 + 6 split */}
            <div className={styles.analysisGrid}>
              <div className={styles.analysisCol}>
                <p className={styles.colEyebrow}>DECISIONS THAT MATTERED</p>
                <div className={styles.itemsList}>
                  {study.decisions.map((decision, idx) => (
                    <div key={decision.title} className={styles.item}>
                      <p className={`tabular ${styles.itemIndex}`}>D{idx + 1}</p>
                      <h4 className={styles.itemTitle}>{decision.title}</h4>
                      <p className={styles.itemBody}>{decision.rationale}</p>
                      <p className={styles.itemEvidence}>{decision.evidence}</p>
                      <p className={styles.itemSource}>Source: {decision.source}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.analysisCol}>
                <p className={`${styles.colEyebrow} ${styles.colEyebrowFailure}`}>
                  WHAT FAILED
                </p>
                <div className={styles.itemsList}>
                  {study.failures.map((failure, idx) => (
                    <div key={failure.title} className={styles.item}>
                      <p className={`tabular ${styles.itemIndex}`}>F{idx + 1}</p>
                      <h4 className={styles.itemTitle}>{failure.title}</h4>
                      <p className={styles.itemBody}>{failure.detail}</p>
                      <p className={styles.itemEvidence}>{failure.impact}</p>
                      <p className={styles.itemSource}>Source: {failure.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
