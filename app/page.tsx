import { CaseStudiesSection } from '../components/CaseStudiesSection';
import { ContactFooter } from '../components/ContactFooter';
import { ExperienceSection } from '../components/ExperienceSection';
import { HeroBatchingFigure } from '../components/HeroBatchingFigure';
import { OpenSourceSection } from '../components/OpenSourceSection';
import { CASE_STUDIES } from '../content/case-studies';
import { EXPERIENCE_DATA } from '../content/experience';
import { HERO_TRACE } from '../content/hero-trace';
import { OPEN_SOURCE_DATA } from '../content/open-source';
import { SITE_CONTENT } from '../content/site';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div id="top" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
        <div className={`${styles.heroGrid} reveal`}>
          <div className={styles.headlineCol}>
            <h1 id="hero-heading" className={styles.headline}>
              {SITE_CONTENT.headline}
            </h1>
          </div>
          <div className={styles.metaCol}>
            <p className={styles.eyebrow}>{SITE_CONTENT.eyebrow}</p>
            <p className={styles.lead}>{SITE_CONTENT.lead}</p>
            <div className={styles.metaLinks}>
              <a
                href={SITE_CONTENT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.metaLink}
              >
                github.com/OnlineBunker
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.metaLink}
              >
                Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="engine" className={styles.engineSection} aria-labelledby="engine-figure-heading">
        <h2 id="engine-figure-heading" className="sr-only">
          PagedAttention and continuous batching timeline
        </h2>
        <HeroBatchingFigure trace={HERO_TRACE} copy={SITE_CONTENT.states} />
      </section>

      <div className={styles.sectionsFlow}>
        <CaseStudiesSection studies={CASE_STUDIES} />
        <OpenSourceSection data={OPEN_SOURCE_DATA} copy={SITE_CONTENT.states} />
        <ExperienceSection data={EXPERIENCE_DATA} />
        <ContactFooter site={SITE_CONTENT} />
      </div>
    </div>
  );
}