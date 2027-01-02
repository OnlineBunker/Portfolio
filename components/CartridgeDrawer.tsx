'use client';

import { useEffect } from 'react';
import { CARTRIDGES } from '../lib/portfolioData';
import { useHardware } from './HardwareProvider';
import styles from './CartridgeDrawer.module.css';

export function CartridgeDrawer() {
  const {
    activeDrawerProjectId,
    closeProjectDrawer,
    mountedProjectId,
    toggleMountProject,
    jumpToSection,
  } = useHardware();

  useEffect(() => {
    if (!activeDrawerProjectId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProjectDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDrawerProjectId, closeProjectDrawer]);

  if (!activeDrawerProjectId) return null;
  const cart = CARTRIDGES.find((c) => c.id === activeDrawerProjectId);
  if (!cart) return null;

  const isMounted = mountedProjectId === cart.id;

  return (
    <div
      className={styles.backdrop}
      onClick={closeProjectDrawer}
      role="presentation"
      data-testid="cartridge-drawer-backdrop"
    >
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        onClick={(e) => e.stopPropagation()}
        data-testid="cartridge-drawer"
      >
        <div className={styles.header} data-slot={cart.colorSlot}>
          <div className={styles.headerTop}>
            <span className={styles.slotBadge}>
              CARTRIDGE 0{cart.slotIndex} · {cart.badgeText}
            </span>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeProjectDrawer}
              aria-label="Close cartridge drawer"
              data-testid="drawer-close-btn"
            >
              ✕
            </button>
          </div>
          <h2 id="drawer-project-title" className={styles.title}>
            {cart.fullTitle}
          </h2>
          <p className={styles.tagline}>{cart.tagline}</p>
        </div>

        <div className={styles.body}>
          <p className={styles.summary}>{cart.summary}</p>

          <div className={styles.metricsGrid}>
            {cart.metrics.map((m) => (
              <div key={m.label} className={styles.metricCard}>
                <span className={styles.metricLabel}>{m.label}</span>
                <strong className={styles.metricValue}>{m.value}</strong>
                <span className={styles.metricContext}>{m.context}</span>
              </div>
            ))}
          </div>

          <div className={styles.scorecard}>
            <span className={styles.sectionLabel}>{cart.scorecardTitle}</span>
            <div className={styles.barsList}>
              {cart.scorecardBars.map((bar) => (
                <div key={bar.label} className={styles.barItem}>
                  <div className={styles.barMeta}>
                    <span>{bar.label}</span>
                    <strong>{bar.valueText}</strong>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      data-slot={cart.colorSlot}
                      style={{ width: `${bar.fillPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.notesBlock}>
            <span className={styles.sectionLabel}>ENGINEERING DECISIONS</span>
            <ul className={styles.notesList}>
              {cart.engineeringWins.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>

          <div className={styles.notesBlock}>
            <span className={styles.sectionLabel}>REAL LIMITS &amp; TRADEOFFS</span>
            <ul className={styles.notesList}>
              {cart.hardLimits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>

          <div className={styles.stackRow}>
            {cart.stack.map((tech) => (
              <span key={tech} className={styles.stackChip}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.mountActionBtn}
            onClick={() => {
              if (!isMounted) toggleMountProject(cart.id);
              closeProjectDrawer();
            }}
            data-testid="drawer-mount-btn"
          >
            {isMounted ? 'Mounted in ASK YASH ✓' : 'Ask Yash About This →'}
          </button>

          {cart.id === 'oss-36' ? (
            <button
              type="button"
              className={styles.primaryLinkBtn}
              onClick={() => {
                closeProjectDrawer();
                jumpToSection('oss');
              }}
            >
              Browse All 40 PRs ↓
            </button>
          ) : null}

          {cart.liveUrl ? (
            <a
              href={cart.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryLinkBtn}
            >
              {cart.liveLabel ?? 'Live App'} ↗
            </a>
          ) : null}

          <a
            href={cart.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryLinkBtn}
          >
            GitHub ↗
          </a>
        </div>
      </aside>
    </div>
  );
}
