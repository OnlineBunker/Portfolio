'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './MagneticCursor.module.css';

export function MagneticCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState<boolean>(false);
  const [tag, setTag] = useState<string>('');
  const [pressed, setPressed] = useState<boolean>(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.28;
      curY += (targetY - curY) * 0.28;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest?.('[data-cursor]') as HTMLElement | null;
      setTag(el?.dataset.cursor ?? '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      className={styles.cursorRoot}
      data-active={tag ? 'true' : 'false'}
      data-pressed={pressed ? 'true' : 'false'}
      aria-hidden="true"
    >
      <div className={styles.ring}>
        {tag ? <span className={styles.tag}>{tag}</span> : null}
      </div>
    </div>
  );
}
