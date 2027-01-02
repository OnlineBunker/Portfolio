'use client';

import { useEffect, useState } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  TITLE_KEYCAPS,
  type CartridgeId,
  type ProjectCartridge,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './LeftDeckBay.module.css';

const DOT_MATRIX_LIT = new Set([
  0, 1, 2, 3, 4, 5, 6, 8,
  10, 11, 12, 13, 14, 15, 17, 19,
  20, 21, 22, 24, 25, 26, 28,
  30, 31, 33, 35, 36, 37,
]);

function CartridgeGraphic({ id }: { id: CartridgeId }) {
  if (id === 'llm-inference-engine') {
    return (
      <svg viewBox="0 0 120 44" className={styles.schematicSvg} aria-hidden="true">
        <rect x="6" y="8" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <rect x="13" y="15" width="14" height="14" rx="2" fill="currentColor" opacity="0.3" />
        <path d="M12 2v6M20 2v6M28 2v6M12 36v6M20 36v6M28 36v6M0 15h6M0 22h6M0 29h6" stroke="currentColor" strokeWidth="2" />
        <path d="M34 22h18M68 13h14M68 31h14" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
        <rect x="52" y="7" width="16" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="52" y="25" width="16" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="82" y="7" width="22" height="12" rx="2" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="2" />
        <rect x="82" y="25" width="22" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'agent-forge') {
    return (
      <svg viewBox="0 0 120 44" className={styles.schematicSvg} aria-hidden="true">
        <circle cx="22" cy="22" r="9" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="22" cy="22" r="3.5" fill="currentColor" />
        <path d="M22 8v4M22 32v4M8 22h4M32 22h4M12 12l3 3M29 29l3 3M32 12l-3 3M15 29l-3 3" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="74" cy="10" r="4.5" fill="currentColor" />
        <path d="M74 15v8M60 23h28M60 23v6M88 23v6" stroke="currentColor" strokeWidth="2.2" />
        <rect x="53" y="29" width="14" height="9" rx="2" fill="currentColor" />
        <rect x="81" y="29" width="14" height="9" rx="2" fill="currentColor" />
      </svg>
    );
  }

  if (id === 'lumi') {
    return (
      <svg viewBox="0 0 120 44" className={styles.schematicSvg} aria-hidden="true">
        <path d="M8 14V8h6M36 8h6v6M42 30v6h-6M14 36H8v-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M11 22c4.5-6.5 9.5-9.5 14-9.5S34.5 15.5 39 22c-4.5 6.5-9.5 9.5-14 9.5S15.5 28.5 11 22Z" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="25" cy="22" r="4.2" fill="currentColor" />
      </svg>
    );
  }

  return (
    <div className={styles.ossMatrixRow} aria-hidden="true">
      <div className={styles.dotMatrix}>
        {Array.from({ length: 40 }, (_, idx) => (
          <span
            key={idx}
            className={styles.matrixDot}
            data-lit={DOT_MATRIX_LIT.has(idx) ? 'true' : 'false'}
          />
        ))}
      </div>
    </div>
  );
}

function CartridgeCard({
  cart,
  isMounted,
  prDigits,
  onOpen,
  onToggleMount,
}: {
  cart: ProjectCartridge;
  isMounted: boolean;
  prDigits: readonly [string, string, string];
  onOpen: () => void;
  onToggleMount: () => void;
}) {
  return (
    <div
      className={styles.cartridgeShell}
      data-slot={cart.colorSlot}
      data-mounted={isMounted ? 'true' : 'false'}
    >
      {/* Top-right sculpted 5-rib grip fin */}
      <div className={styles.gripFins} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Side grip notches */}
      <div className={styles.sideNotchesLeft} aria-hidden="true" />
      <div className={styles.sideNotchesRight} aria-hidden="true" />

      {/* Main pressable cartridge body -> opens full Project Detail Drawer */}
      <button
        type="button"
        className={styles.cartridgeBodyBtn}
        onClick={onOpen}
        aria-label={`Inspect ${cart.fullTitle} details and metrics`}
        data-cursor="OPEN"
        data-testid={`cartridge-card-${cart.id}`}
      >
        <div className={styles.cartTopRow}>
          <span className={styles.cartTitle}>{cart.cardTitle}</span>
          <span
            className={styles.cartLed}
            data-on={isMounted ? 'true' : 'false'}
            aria-hidden="true"
          />
        </div>

        <div className={styles.cartMiddleRow}>
          <CartridgeGraphic id={cart.id} />
          {cart.id === 'oss-36' ? (
            <div className={styles.drumCounter} aria-label="040 merged pull requests">
              <span className={styles.drumDigit}>{prDigits[0]}</span>
              <span className={styles.drumDigit}>{prDigits[1]}</span>
              <span className={styles.drumDigit}>{prDigits[2]}</span>
            </div>
          ) : (
            <div className={styles.ventSlots} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        <div className={styles.cartBottomRow}>
          <span className={styles.cartSublabel}>{cart.cardSublabel}</span>
        </div>
      </button>

      {/* Independent bottom-right mini toggle switch -> mounts cartridge into ASK YASH terminal */}
      <button
        type="button"
        role="switch"
        aria-checked={isMounted}
        aria-label={`Mount ${cart.cardTitle} in Ask Yash terminal`}
        title={isMounted ? `Unmount ${cart.cardTitle} from terminal` : `Mount ${cart.cardTitle} in terminal`}
        className={styles.mountSwitchHit}
        onClick={(e) => {
          e.stopPropagation();
          onToggleMount();
        }}
        data-cursor="MOUNT"
        data-testid={`cartridge-switch-${cart.id}`}
      >
        <span className={styles.switchTrack} data-on={isMounted ? 'true' : 'false'}>
          <span className={styles.switchKnob} />
        </span>
      </button>
    </div>
  );
}

export function LeftDeckBay() {
  const { mountedProjectId, toggleMountProject, openProjectDrawer } = useHardware();
  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const [counterValue, setCounterValue] = useState<number>(0);

  useEffect(() => {
    let frame = 0;
    const target = 40;
    const step = () => {
      frame += 3;
      if (frame >= target) {
        setCounterValue(target);
      } else {
        setCounterValue(frame);
        window.setTimeout(step, 32);
      }
    };
    const timer = window.setTimeout(step, 140);
    return () => window.clearTimeout(timer);
  }, []);

  const padded = String(counterValue).padStart(3, '0');
  const prDigits: readonly [string, string, string] = [
    padded[0] ?? '0',
    padded[1] ?? '3',
    padded[2] ?? '6',
  ];

  const row1 = TITLE_KEYCAPS.filter((k) => k.row === 1);
  const row2 = TITLE_KEYCAPS.filter((k) => k.row === 2);

  const handleKeycapPress = (id: string, index: number) => {
    setPressedKeyId(id);
    soundEngine.playKeycap(160 + index * 14);
    window.setTimeout(() => {
      setPressedKeyId((prev) => (prev === id ? null : prev));
    }, 150);
  };

  return (
    <div className={styles.leftColumn}>
      {/* Upper Plate: Extruded 3D YASH DHANKHAR Keycaps */}
      <div className={styles.titlePlate}>
        <span className={styles.cornerScrewTL} aria-hidden="true" />
        <span className={styles.cornerScrewTR} aria-hidden="true" />

        <h1 className="sr-only">{CONTACT_INFO.name} — {CONTACT_INFO.subtitle}</h1>

        <div className={styles.keycapTitle} aria-label="Yash Dhankhar interactive 3D keycaps">
          <div className={styles.keycapRow}>
            {row1.map((k, idx) => (
              <button
                key={k.id}
                type="button"
                className={styles.titleKeycap}
                data-tone={k.tone}
                data-pressed={pressedKeyId === k.id ? 'true' : 'false'}
                onClick={() => handleKeycapPress(k.id, idx)}
                aria-label={`Keycap ${k.char}`}
                data-cursor="PRESS"
                data-testid={`title-keycap-${k.id}`}
              >
                {k.char}
              </button>
            ))}
          </div>

          <div className={styles.keycapRow}>
            {row2.map((k, idx) => (
              <button
                key={k.id}
                type="button"
                className={styles.titleKeycap}
                data-tone={k.tone}
                data-pressed={pressedKeyId === k.id ? 'true' : 'false'}
                onClick={() => handleKeycapPress(k.id, idx + 4)}
                aria-label={`Keycap ${k.char}`}
                data-cursor="PRESS"
                data-testid={`title-keycap-${k.id}`}
              >
                {k.char}
              </button>
            ))}
          </div>
        </div>

        <p className={styles.subtitle} data-testid="hero-subtitle">
          {CONTACT_INFO.subtitle}
        </p>
      </div>

      {/* Lower Plate: 2x2 Sculpted 3D Project Cartridges */}
      <div className={styles.cartridgePlate}>
        <span className={styles.cornerScrewTL} aria-hidden="true" />
        <span className={styles.cornerScrewTR} aria-hidden="true" />
        <span className={styles.cornerScrewBL} aria-hidden="true" />
        <span className={styles.cornerScrewBR} aria-hidden="true" />

        <div className={styles.cartridgeGrid}>
          {CARTRIDGES.map((cart) => (
            <CartridgeCard
              key={cart.id}
              cart={cart}
              isMounted={mountedProjectId === cart.id}
              prDigits={prDigits}
              onOpen={() => openProjectDrawer(cart.id)}
              onToggleMount={() => toggleMountProject(cart.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
