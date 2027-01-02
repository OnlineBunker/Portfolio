'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  EDUCATION_DATA,
  EXPERIENCE_ROLES,
  OSS_REPO_GROUPS,
  RECOGNITION_BADGES,
  SKILL_GROUPS,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './ScrollRacks.module.css';

export function ScrollRacks() {
  const {
    openProjectDrawer,
    toggleMountProject,
    mountedProjectId,
    openResume,
    jumpToSection,
  } = useHardware();

  const [ossLang, setOssLang] = useState<'All' | 'Python' | 'JavaScript'>('All');
  const [ossRepo, setOssRepo] = useState<string>('All');
  const [ossQuery, setOssQuery] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const plates = Array.from(root.querySelectorAll<HTMLElement>('[data-rack-plate]'));
    if (plates.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = 'true';
          }
        });
      },
      { threshold: 0.08 }
    );

    plates.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  const filteredOssGroups = useMemo(() => {
    const q = ossQuery.trim().toLowerCase();
    return OSS_REPO_GROUPS.filter((g) => (ossLang === 'All' ? true : g.language === ossLang))
      .filter((g) => (ossRepo === 'All' ? true : g.repo === ossRepo))
      .map((g) => {
        if (!q) return g;
        const prs = g.prs.filter(
          (pr) =>
            pr.title.toLowerCase().includes(q) ||
            String(pr.number).includes(q) ||
            g.repo.toLowerCase().includes(q)
        );
        return { ...g, prs };
      })
      .filter((g) => g.prs.length > 0);
  }, [ossLang, ossRepo, ossQuery]);

  const visiblePrCount = useMemo(
    () => filteredOssGroups.reduce((acc, g) => acc + g.prs.length, 0),
    [filteredOssGroups]
  );

  const handleCopyEmail = async () => {
    soundEngine.playKeycap(245);
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      // Fallback no-op in restricted clipboard contexts
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const projectCartridges = CARTRIDGES.slice(0, 3);

  return (
    <div ref={containerRef} className={styles.racksWrap}>
      {/* RACK 01: WORK — 3 Flagship System Modules */}
      <section
        id="work"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-work-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 01 // FLAGSHIP SYSTEMS</span>
            <h2 id="rack-work-heading" className={styles.rackTitle}>
              Built from raw weights, ASTs, and vectors up.
            </h2>
          </div>
          <span className={styles.rackBadge}>3 PRODUCTION BUILDS</span>
        </div>

        <div className={styles.projectsGrid}>
          {projectCartridges.map((proj) => {
            const isMounted = mountedProjectId === proj.id;
            return (
              <article
                key={proj.id}
                className={styles.projectModule}
                data-slot={proj.colorSlot}
              >
                <div className={styles.moduleColorStrip} data-slot={proj.colorSlot}>
                  <span>0{proj.slotIndex} · {proj.cardTitle.toUpperCase()}</span>
                  <span>{proj.badgeText}</span>
                </div>

                <div className={styles.moduleBody}>
                  <h3 className={styles.moduleTitle}>{proj.fullTitle}</h3>
                  <p className={styles.moduleTagline}>{proj.tagline}</p>

                  <div className={styles.moduleMetrics}>
                    {proj.metrics.map((m) => (
                      <div key={m.label} className={styles.miniMetric}>
                        <span className={styles.miniMetricLabel}>{m.label}</span>
                        <strong className={styles.miniMetricVal}>{m.value}</strong>
                        <span className={styles.miniMetricCtx}>{m.context}</span>
                      </div>
                    ))}
                  </div>

                  {/* Conclusive Static Hardware Scorecard Widget */}
                  <div className={styles.scorecardBox}>
                    <span className={styles.scorecardHeading}>{proj.scorecardTitle}</span>
                    {proj.scorecardBars.map((bar) => (
                      <div key={bar.label} className={styles.scoreRow}>
                        <div className={styles.scoreRowTop}>
                          <span>{bar.label}</span>
                          <strong>{bar.valueText}</strong>
                        </div>
                        <div className={styles.scoreBarBg}>
                          <div
                            className={styles.scoreBarFill}
                            data-slot={proj.colorSlot}
                            style={{ width: `${bar.fillPct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.stackChips}>
                    {proj.stack.map((s) => (
                      <span key={s} className={styles.stackTag}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.moduleFooter}>
                  <button
                    type="button"
                    className={styles.moduleInspectBtn}
                    onClick={() => openProjectDrawer(proj.id)}
                    data-cursor="OPEN"
                  >
                    Full Specs
                  </button>
                  <button
                    type="button"
                    className={styles.moduleMountBtn}
                    data-mounted={isMounted ? 'true' : 'false'}
                    onClick={() => {
                      toggleMountProject(proj.id);
                      jumpToSection('console');
                    }}
                    data-cursor="MOUNT"
                  >
                    {isMounted ? 'Mounted ✓' : 'Ask Yash'}
                  </button>
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.moduleExtBtn}
                    >
                      {proj.liveLabel ?? 'Live'} ↗
                    </a>
                  ) : null}
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.moduleExtBtn}
                  >
                    Code ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* RACK 02: OSS — 36 Merged Pull Requests Matrix */}
      <section
        id="oss"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-oss-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 02 // UPSTREAM OPEN SOURCE</span>
            <h2 id="rack-oss-heading" className={styles.rackTitle}>
              36 merged pull requests across 14 external repositories.
            </h2>
          </div>
          <span className={styles.rackBadge}>32 PYTHON · 4 JAVASCRIPT</span>
        </div>

        <div className={styles.ossToolbar}>
          <div className={styles.langBtns} role="group" aria-label="Filter PRs by language">
            {(
              [
                ['All', 36],
                ['Python', 32],
                ['JavaScript', 4],
              ] as const
            ).map(([lang, count]) => (
              <button
                key={lang}
                type="button"
                className={styles.filterBtn}
                data-active={ossLang === lang ? 'true' : 'false'}
                onClick={() => {
                  soundEngine.playDetent();
                  setOssLang(lang);
                  setOssRepo('All');
                }}
                data-testid={`oss-lang-${lang.toLowerCase()}`}
              >
                {lang} ({count})
              </button>
            ))}
          </div>

          <div className={styles.ossInputs}>
            <label htmlFor="oss-repo-select" className="sr-only">
              Filter pull requests by repository
            </label>
            <select
              id="oss-repo-select"
              value={ossRepo}
              onChange={(e) => {
                soundEngine.playDetent();
                setOssRepo(e.target.value);
              }}
              className={styles.repoSelect}
              data-testid="oss-repo-select"
            >
              <option value="All">All 14 repositories</option>
              {OSS_REPO_GROUPS.map((g) => (
                <option key={g.repo} value={g.repo}>
                  {g.repo} ({g.prCount})
                </option>
              ))}
            </select>

            <label htmlFor="oss-search-box" className="sr-only">
              Search pull requests
            </label>
            <input
              id="oss-search-box"
              type="search"
              value={ossQuery}
              onChange={(e) => setOssQuery(e.target.value)}
              placeholder="Search repo, #PR, or fix..."
              className={styles.searchBox}
              data-testid="oss-search-input"
            />
          </div>

          <span className={styles.ossCountStatus} aria-live="polite">
            Showing {visiblePrCount} / 36 merged PRs
          </span>
        </div>

        {filteredOssGroups.length === 0 ? (
          <div className={styles.emptyBox}>
            <p>No pull requests match that filter.</p>
            <button
              type="button"
              className={styles.resetFilterBtn}
              onClick={() => {
                soundEngine.playKeycap(215);
                setOssLang('All');
                setOssRepo('All');
                setOssQuery('');
              }}
              data-testid="oss-reset-btn"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className={styles.ossGroupsGrid}>
            {filteredOssGroups.map((group) => (
              <div key={group.repo} className={styles.ossRepoCard}>
                <div className={styles.ossRepoTop}>
                  <a
                    href={group.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ossRepoName}
                  >
                    {group.repo} ↗
                  </a>
                  <span className={styles.ossRepoLang}>
                    {group.language} · {group.prs.length}
                  </span>
                </div>
                <p className={styles.ossRepoDesc}>{group.summary}</p>
                <ul className={styles.prRows}>
                  {group.prs.map((pr) => (
                    <li key={pr.url}>
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.prAnchor}
                        data-testid="oss-pr-link"
                      >
                        <span className={styles.prNumber}>#{pr.number}</span>
                        <span className={styles.prTitle}>{pr.title}</span>
                        <span className={styles.prDate}>{pr.date}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RACK 03: EXP — Work History, Education & Athletics */}
      <section
        id="exp"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-exp-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 03 // EXPERIENCE &amp; BACKGROUND</span>
            <h2 id="rack-exp-heading" className={styles.rackTitle}>
              Internships, university, and national competition.
            </h2>
          </div>
          <button
            type="button"
            className={styles.inlineResumeTrigger}
            onClick={openResume}
            data-cursor="PULL"
          >
            Open Inline Resume
          </button>
        </div>

        <div className={styles.expColumns}>
          <div className={styles.rolesStack}>
            {EXPERIENCE_ROLES.map((role) => (
              <article key={role.company} className={styles.roleCard}>
                <div className={styles.roleCardTop}>
                  <div>
                    <h3 className={styles.roleTitle}>{role.role}</h3>
                    <p className={styles.roleCompany}>
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <span className={styles.rolePeriod}>{role.period}</span>
                </div>
                <ul className={styles.roleBullets}>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className={styles.stackChips}>
                  {role.stack.map((s) => (
                    <span key={s} className={styles.stackTag}>
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.sideCardsStack}>
            <div className={styles.roleCard}>
              <span className={styles.scorecardHeading}>EDUCATION</span>
              <h3 className={styles.roleTitle}>{EDUCATION_DATA.degree}</h3>
              <p className={styles.roleCompany}>{EDUCATION_DATA.school}</p>
              <span className={styles.rolePeriod}>
                {EDUCATION_DATA.period} · {EDUCATION_DATA.location}
              </span>
              <p className={styles.ossRepoDesc}>
                Coursework: {EDUCATION_DATA.coursework.join(' · ')}
              </p>
            </div>

            <div className={styles.roleCard}>
              <span className={styles.scorecardHeading}>RECOGNITION &amp; ATHLETICS</span>
              <div className={styles.badgesList}>
                {RECOGNITION_BADGES.map((b) => (
                  <div key={b.title} className={styles.badgeRow}>
                    <strong>{b.title}</strong>
                    <p>{b.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.roleCard}>
              <span className={styles.scorecardHeading}>CORE TOOLCHAIN</span>
              <div className={styles.badgesList}>
                {SKILL_GROUPS.map((g) => (
                  <p key={g.category} className={styles.skillLine}>
                    <strong>{g.category}:</strong> {g.items}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RACK 04: PING — Direct Comms & Quick Keycaps */}
      <section
        id="ping"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-ping-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 04 // DIRECT COMMS</span>
            <h2 id="rack-ping-heading" className={styles.rackTitle}>
              Let&apos;s build something real.
            </h2>
          </div>
          <button
            type="button"
            className={styles.backTopBtn}
            onClick={() => jumpToSection('console')}
            data-cursor="TOP"
          >
            Back to Console ↑
          </button>
        </div>

        <div className={styles.commsGrid}>
          <button
            type="button"
            className={styles.commsKeycapPrimary}
            onClick={() => void handleCopyEmail()}
            data-cursor="COPY"
            data-testid="copy-email-btn"
          >
            <span className={styles.commsKeyLabel}>
              {copiedEmail ? 'COPIED TO CLIPBOARD ✓' : '1-CLICK COPY EMAIL'}
            </span>
            <strong className={styles.commsKeyValue}>{CONTACT_INFO.email}</strong>
          </button>

          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.commsKeycap}
            data-cursor="OPEN"
          >
            <span className={styles.commsKeyLabel}>GITHUB</span>
            <strong className={styles.commsKeyValue}>{CONTACT_INFO.githubHandle} ↗</strong>
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.commsKeycap}
            data-cursor="OPEN"
          >
            <span className={styles.commsKeyLabel}>LINKEDIN</span>
            <strong className={styles.commsKeyValue}>{CONTACT_INFO.linkedinHandle} ↗</strong>
          </a>

          <button
            type="button"
            className={styles.commsKeycap}
            onClick={openResume}
            data-cursor="PULL"
          >
            <span className={styles.commsKeyLabel}>INLINE DOSSIER &amp; PDF</span>
            <strong className={styles.commsKeyValue}>Open Resume Sheet</strong>
          </button>
        </div>
      </section>
    </div>
  );
}
