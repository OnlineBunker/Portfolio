'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  EDUCATION_DATA,
  EXPERIENCE_ROLES,
  OSS_REPO_GROUPS,
  RECOGNITION_BADGES,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './ScrollRacks.module.css';

interface SpecHeroMeta {
  readonly figure: string;
  readonly unit: string;
  readonly shortTitle: string;
  readonly oneLiner: string;
  readonly proofLine: string;
}

const SPEC_HERO_BY_ID: Record<string, SpecHeroMeta> = {
  'llm-inference-engine': {
    figure: '47.03×',
    unit: 'TRITON PAGEDATTN · L4',
    shortTitle: 'LLM Inference Engine',
    oneLiner: 'From-scratch Qwen2.5 runtime in PyTorch & Triton with paged KV-cache.',
    proofLine: '12.75× decode · -65.6% KV RAM · 0.000e+00 parity',
  },
  'agent-forge': {
    figure: '1st',
    unit: 'CODESPIRE · 20+ TEAMS',
    shortTitle: 'Agent Forge Compiler',
    oneLiner: 'Visual IR compiler targeting LangGraph, CrewAI, OpenAI Agents & Google ADK.',
    proofLine: '4 SDKs · 0%→100% AST isomorphism · 68.42 ms sandbox',
  },
  lumi: {
    figure: '95.0%',
    unit: '0 / 60 HALLUCINATIONS',
    shortTitle: 'Lumi PDF RAG Agent',
    oneLiner: 'Citation-grounded PDF Q&A benchmarked across 60 auto-graded questions.',
    proofLine: '57/60 correct · 93.3% exact page citations · 4.39 s p50',
  },
};

export function ScrollRacks() {
  const {
    openProjectDrawer,
    toggleMountProject,
    mountedProjectId,
    openResume,
    jumpToSection,
  } = useHardware();

  const [ledgerOpen, setLedgerOpen] = useState<boolean>(false);
  const [ossLang, setOssLang] = useState<'All' | 'Python' | 'JavaScript'>('All');
  const [ossRepo, setOssRepo] = useState<string>('All');
  const [ossQuery, setOssQuery] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [drumValue, setDrumValue] = useState<number>(36);
  const [isRolling, setIsRolling] = useState<boolean>(false);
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

  const allPrDots = useMemo(() => {
    return OSS_REPO_GROUPS.flatMap((group) =>
      group.prs.map((pr) => ({
        repo: group.repo,
        language: group.language,
        number: pr.number,
        title: pr.title,
        url: pr.url,
      }))
    );
  }, []);

  const topRepoBadges = useMemo(() => OSS_REPO_GROUPS.slice(0, 5), []);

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

  const handleReplayDrum = () => {
    if (isRolling) return;
    setIsRolling(true);
    soundEngine.playDetent();
    let current = 0;
    const timer = window.setInterval(() => {
      current += 3;
      if (current >= 36) {
        current = 36;
        window.clearInterval(timer);
        setIsRolling(false);
        soundEngine.playKeycap(240);
      } else if (current % 9 === 0) {
        soundEngine.playDetent();
      }
      setDrumValue(current);
    }, 28);
  };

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
  const drumDigits = String(drumValue).padStart(3, '0').split('');

  return (
    <div ref={containerRef} className={styles.racksWrap}>
      {/* RACK 01: WORK — 3 Clean Hardware Spec Plates */}
      <section
        id="work"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-work-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>01 // SELECTED SYSTEMS</span>
            <h2 id="rack-work-heading" className={styles.rackTitle}>
              Three builds. One undeniable number each.
            </h2>
          </div>
          <span className={styles.rackBadge}>CLICK ANY PLATE FOR FULL SPECS</span>
        </div>

        <div className={styles.projectsGrid}>
          {projectCartridges.map((proj) => {
            const isMounted = mountedProjectId === proj.id;
            const meta = SPEC_HERO_BY_ID[proj.id];
            return (
              <article
                key={proj.id}
                className={styles.specPlate}
                data-slot={proj.colorSlot}
              >
                <div className={styles.moduleColorStrip} data-slot={proj.colorSlot}>
                  <span>0{proj.slotIndex} · {proj.cardTitle.toUpperCase()}</span>
                  <span>{proj.badgeText}</span>
                </div>

                <div className={styles.specBody}>
                  <div className={styles.heroFigureBlock}>
                    <strong className={styles.heroFigure} data-slot={proj.colorSlot}>
                      {meta?.figure ?? proj.metrics[0]?.value}
                    </strong>
                    <span className={styles.heroUnit}>
                      {meta?.unit ?? proj.metrics[0]?.label}
                    </span>
                  </div>

                  <div>
                    <h3 className={styles.moduleTitle}>{meta?.shortTitle ?? proj.fullTitle}</h3>
                    <p className={styles.moduleTagline}>{meta?.oneLiner ?? proj.tagline}</p>
                  </div>

                  <p className={styles.proofStrip}>{meta?.proofLine ?? proj.badgeText}</p>
                </div>

                <div className={styles.moduleFooter}>
                  <button
                    type="button"
                    className={styles.moduleInspectBtn}
                    onClick={() => openProjectDrawer(proj.id)}
                    data-cursor="OPEN"
                  >
                    Full Specs →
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
                      Live ↗
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* RACK 02: OSS — Oversized Mechanical Trophy Counter */}
      <section
        id="oss"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-oss-heading"
      >
        <div className={styles.ossTrophyLayout}>
          <div className={styles.ossTrophyLeft}>
            <span className={styles.rackEyebrow}>02 // OPEN SOURCE IMPACT</span>
            <div className={styles.drumRow}>
              <button
                type="button"
                className={styles.drumCluster}
                onClick={handleReplayDrum}
                aria-label="36 merged pull requests. Click to replay mechanical counter."
                title="Click to roll mechanical odometer"
                data-cursor="ROLL"
                data-testid="oss-drum-counter"
              >
                {drumDigits.map((digit, idx) => (
                  <span
                    key={idx}
                    className={idx === 2 ? styles.drumDigitAccent : styles.drumDigit}
                  >
                    {digit}
                  </span>
                ))}
              </button>

              <div className={styles.ossHeadlineWrap}>
                <h2 id="rack-oss-heading" className={styles.ossHeadline}>
                  Merged Pull Requests
                </h2>
                <p className={styles.ossSubline}>
                  <strong>14</strong> external repositories · <strong>32</strong> Python ·{' '}
                  <strong>4</strong> JavaScript
                </p>
              </div>
            </div>

            <p className={styles.ossCaption}>
              Upstream bug fixes, AST auto-remediation rules, OAuth edge cases, and calibration
              pipelines shipped across active open-source projects.
            </p>
          </div>

          <div className={styles.ossTrophyRight}>
            <div
              className={styles.ledMatrix}
              aria-label="36 merged pull requests hardware LED matrix"
            >
              {allPrDots.map((dot, idx) => (
                <a
                  key={dot.url}
                  href={dot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    dot.language === 'JavaScript' ? styles.ledDotJs : styles.ledDotPy
                  }
                  style={{ opacity: 0.55 + ((idx * 7) % 5) * 0.11 }}
                  title={`#${dot.number} · ${dot.repo} — ${dot.title}`}
                  aria-label={`PR #${dot.number} in ${dot.repo}: ${dot.title}`}
                />
              ))}
            </div>

            <div className={styles.ossBadgesRow}>
              <div className={styles.repoPills}>
                {topRepoBadges.map((g) => (
                  <a
                    key={g.repo}
                    href={g.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.repoPill}
                  >
                    <span>{g.repo.split('/')[1] ?? g.repo}</span>
                    <strong>{g.prCount}</strong>
                  </a>
                ))}
                <span className={styles.repoPillMore}>+9 repos</span>
              </div>

              <button
                type="button"
                className={styles.ledgerToggleBtn}
                onClick={() => {
                  soundEngine.playDetent();
                  setLedgerOpen((prev) => !prev);
                }}
                aria-expanded={ledgerOpen}
                data-testid="oss-ledger-toggle"
              >
                {ledgerOpen ? 'Hide PR Ledger ↑' : 'Inspect PR Ledger (36) ↓'}
              </button>
            </div>
          </div>
        </div>

        {/* Optional expandable full 36-PR verifiable ledger */}
        {ledgerOpen ? (
          <div className={styles.ledgerPanel} data-testid="oss-ledger-panel">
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
          </div>
        ) : null}
      </section>

      {/* RACK 03: EXP — 10-Second Editorial Living Resume */}
      <section
        id="exp"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-exp-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>03 // LIVING RESUME</span>
            <h2 id="rack-exp-heading" className={styles.rackTitle}>
              Experience, Education &amp; Honors.
            </h2>
          </div>
          <button
            type="button"
            className={styles.inlineResumeTrigger}
            onClick={openResume}
            data-cursor="PULL"
          >
            Open Full Dossier &amp; PDF ↗
          </button>
        </div>

        <div className={styles.resumeGrid}>
          {EXPERIENCE_ROLES.map((role) => (
            <article key={role.company} className={styles.resumeCard}>
              <span className={styles.resumePeriod}>{role.period}</span>
              <h3 className={styles.resumeRole}>{role.role}</h3>
              <p className={styles.resumeOrg}>
                {role.company} · {role.location}
              </p>
              <ul className={styles.resumeBullets}>
                {role.bullets.slice(0, 2).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className={styles.resumeCard}>
            <span className={styles.resumePeriod}>{EDUCATION_DATA.period}</span>
            <h3 className={styles.resumeRole}>{EDUCATION_DATA.degree}</h3>
            <p className={styles.resumeOrg}>
              {EDUCATION_DATA.school} · {EDUCATION_DATA.location}
            </p>
            <div className={styles.honorsList}>
              {RECOGNITION_BADGES.slice(0, 2).map((b) => (
                <div key={b.title} className={styles.honorChip}>
                  <strong>{b.title}</strong>
                  <span>{b.detail}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* RACK 04: PING — Direct Comms Keycaps */}
      <section
        id="ping"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-ping-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>04 // DIRECT COMMS</span>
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
