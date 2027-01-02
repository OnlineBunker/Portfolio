'use client';

import { AskYashTerminal } from '../components/AskYashTerminal';
import { CartridgeDrawer } from '../components/CartridgeDrawer';
import { HardwareProvider, useHardware } from '../components/HardwareProvider';
import { LeftDeckBay } from '../components/LeftDeckBay';
import { MagneticCursor } from '../components/MagneticCursor';
import { ResumeModal } from '../components/ResumeModal';
import { ScrollRacks } from '../components/ScrollRacks';
import { TopControlBar } from '../components/TopControlBar';
import styles from './page.module.css';

function ScrollHandle() {
  const { jumpToSection } = useHardware();
  return (
    <div className={styles.scrollCueWrap}>
      <button
        type="button"
        className={styles.scrollCueBtn}
        onClick={() => jumpToSection('work')}
        data-cursor="SCROLL"
        data-testid="scroll-racks-btn"
      >
        <span className={styles.cueDot} aria-hidden="true" />
        SCROLL FOR SYSTEM RACKS &amp; 40 MERGED PRS ↓
        <span className={styles.cueDot} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function PortfolioOSPage() {
  return (
    <HardwareProvider>
      <div className={styles.viewportShell}>
        <MagneticCursor />
        <TopControlBar />

        <main id="main-content">
          <section
            id="console"
            className={styles.consoleSection}
            aria-label="Yash Dhankhar Portfolio OS Hardware Console"
          >
            <div className={styles.consoleChassis} data-testid="hero-console-chassis">
              <LeftDeckBay />
              <AskYashTerminal />
            </div>
            <ScrollHandle />
          </section>

          <ScrollRacks />
        </main>

        <CartridgeDrawer />
        <ResumeModal />
      </div>
    </HardwareProvider>
  );
}
