'use client';

import { useMemo, useState } from 'react';
import type { OpenSourceData, PrLanguage, StateCopy } from '../content/types';
import styles from './OpenSourceSection.module.css';

type LanguageFilter = 'All' | PrLanguage;

export function OpenSourceSection({
  data,
  copy,
}: {
  data: OpenSourceData;
  copy: StateCopy;
}) {
  const [language, setLanguage] = useState<LanguageFilter>('All');
  const [repoFilter, setRepoFilter] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.repoGroups
      .filter((group) => (language === 'All' ? true : group.language === language))
      .filter((group) => (repoFilter === 'All' ? true : group.repo === repoFilter))
      .map((group) => {
        if (!q) return group;
        const matchedPrs = group.prs.filter(
          (pr) =>
            pr.title.toLowerCase().includes(q) ||
            String(pr.number).includes(q) ||
            `#${pr.number}`.includes(q) ||
            group.repo.toLowerCase().includes(q) ||
            group.summary.toLowerCase().includes(q)
        );
        return { ...group, prs: matchedPrs };
      })
      .filter((group) => group.prs.length > 0);
  }, [data.repoGroups, language, repoFilter, query]);

  const filteredPrCount = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.prs.length, 0),
    [filteredGroups]
  );

  const resetFilters = () => {
    setLanguage('All');
    setRepoFilter('All');
    setQuery('');
  };

  return (
    <section
      id="open-source"
      className={`container ${styles.section}`}
      aria-labelledby="open-source-heading"
    >
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleCol}>
          <p className={styles.sectionEyebrow}>
            02 / EXTERNAL VALIDATION · MEASURED {data.verifiedDate}
          </p>
          <h2 id="open-source-heading" className={styles.sectionTitle}>
            Open source.
          </h2>
        </div>
        <div className={styles.sectionAside}>
          <p className={styles.sectionIntro}>{data.heading}.</p>
          <p className={styles.scopeText}>{data.scopeNote}</p>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.langToggle} role="group" aria-label="Filter pull requests by language">
          {(['All', 'Python', 'JavaScript'] as const).map((lang) => {
            const count =
              lang === 'All'
                ? data.totalMergedThirdParty
                : lang === 'Python'
                  ? data.pythonPrCount
                  : data.javascriptPrCount;
            return (
              <button
                key={lang}
                type="button"
                className={`tabular ${styles.langBtn}`}
                aria-pressed={language === lang}
                onClick={() => {
                  setLanguage(lang);
                  setRepoFilter('All');
                }}
              >
                {lang} ({count})
              </button>
            );
          })}
        </div>

        <div className={styles.filterInputs}>
          <label htmlFor="oss-repo-filter" className="sr-only">
            Filter by repository
          </label>
          <select
            id="oss-repo-filter"
            className={styles.select}
            value={repoFilter}
            onChange={(e) => setRepoFilter(e.target.value)}
          >
            <option value="All">All {data.totalRepositories} repositories</option>
            {data.repoGroups.map((group) => (
              <option key={group.repo} value={group.repo}>
                {group.repo} ({group.prCount})
              </option>
            ))}
          </select>

          <label htmlFor="oss-search-input" className="sr-only">
            Filter pull requests
          </label>
          <input
            id="oss-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by repo, PR #, or title"
            className={styles.searchInput}
          />
        </div>

        <p className={`tabular ${styles.statusLine}`} aria-live="polite">
          Showing {filteredPrCount} of {data.totalMergedThirdParty} pull requests across{' '}
          {filteredGroups.length} {filteredGroups.length === 1 ? 'repository' : 'repositories'}.
        </p>
      </div>

      {/* Ledger or designed empty state */}
      {filteredGroups.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <h3 className={styles.emptyTitle}>{copy.openSourceEmptyTitle}</h3>
          <p className={styles.emptyBody}>{copy.openSourceEmptyBody}</p>
          <button
            type="button"
            className={styles.resetBtn}
            data-testid="oss-reset-btn"
            onClick={resetFilters}
          >
            {copy.openSourceEmptyResetLabel}
          </button>
        </div>
      ) : (
        <div className={styles.repoList}>
          {filteredGroups.map((group) => (
            <article key={group.repo} className={styles.repoGroup}>
              <div className={styles.repoHeader}>
                <div className={styles.repoIdentity}>
                  <a
                    href={group.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.repoLink}
                  >
                    {group.repo} <span aria-hidden="true">↗</span>
                  </a>
                  <p className={styles.repoSummary}>{group.summary}</p>
                </div>
                <div className={`tabular ${styles.repoMeta}`}>
                  <span>{group.language}</span>
                  <span className={styles.metaSep} aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {group.prs.length} {group.prs.length === 1 ? 'PR' : 'PRs'}
                  </span>
                </div>
              </div>

              <ul className={styles.prList}>
                {group.prs.map((pr) => (
                  <li key={pr.url} className={styles.prItem}>
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.prLink}
                      data-testid="oss-pr-link"
                    >
                      <span className={`tabular ${styles.prNum}`}>#{pr.number}</span>
                      <span className={styles.prTitle}>{pr.title}</span>
                      <span className={`tabular ${styles.prDate}`}>{pr.mergedDate}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      <div className={styles.sourceFooter}>
        <p className={styles.sourceLine}>
          Query: <code>{data.sourceQuery}</code> (measured {data.verifiedDate}).
        </p>
        <p className={styles.sourceLine}>{data.excludedNote}</p>
      </div>
    </section>
  );
}
