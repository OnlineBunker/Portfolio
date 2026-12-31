'use client';

import { useEffect, useState } from 'react';
import styles from './SiteNav.module.css';

interface NavDestination {
  readonly label: string;
  readonly href: string;
  readonly id?: string;
  readonly external?: boolean;
}

const DESKTOP_LINKS: readonly NavDestination[] = [
  { label: 'Engine', href: '/#engine', id: 'engine' },
  { label: 'Case Studies', href: '/#case-studies', id: 'case-studies' },
  { label: 'Open Source', href: '/#open-source', id: 'open-source' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
  { label: 'Resume', href: '/resume.pdf', external: true },
];

const DRAWER_LINKS: readonly NavDestination[] = [
  { label: 'Engine', href: '/#engine', id: 'engine' },
  { label: 'Case Studies', href: '/#case-studies', id: 'case-studies' },
  { label: 'Open Source', href: '/#open-source', id: 'open-source' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
  { label: 'Resume (PDF)', href: '/resume.pdf', external: true },
];

const SECTION_IDS = ['engine', 'case-studies', 'open-source', 'experience', 'contact'] as const;

export function SiteNav() {
  const [activeId, setActiveId] = useState<string>('engine');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) {
      setActiveId('');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    for (const el of sections) io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
          Yash Dhankhar
        </a>

        {/* Tablet & Desktop: all 6 persistent links */}
        <nav className={styles.desktopNav} aria-label="Primary">
          {DESKTOP_LINKS.map((item) => {
            const isActive = item.id !== undefined && activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={styles.link}
                data-active={isActive ? 'true' : 'false'}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile (<768px): compact persistent links + Menu drawer toggle */}
        <nav className={styles.mobileNav} aria-label="Primary mobile">
          <a href="/#case-studies" className={styles.mobileLink}>
            Work
          </a>
          <a href="/#open-source" className={styles.mobileLink}>
            OSS
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mobileLink}
          >
            Resume
          </a>
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className={styles.drawer}
          role="dialog"
          aria-modal="false"
          aria-label="Full navigation"
        >
          <div className={styles.drawerInner}>
            {DRAWER_LINKS.map((item) => {
              const isActive = item.id !== undefined && activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={styles.drawerLink}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className={styles.drawerArrow} aria-hidden="true">
                    {item.external ? '↗' : '→'}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
