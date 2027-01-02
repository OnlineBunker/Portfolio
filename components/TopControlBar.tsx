'use client';

import { useEffect, useState } from 'react';
import { CONTACT_INFO, SKIN_OPTIONS } from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware, type SectionId } from './HardwareProvider';
import styles from './TopControlBar.module.css';

const NAV_PILLS: readonly { id: SectionId; label: string }[] = [
  { id: 'work', label: 'WORK' },
  { id: 'oss', label: 'OSS' },
  { id: 'exp', label: 'EXP' },
  { id: 'ping', label: 'PING' },
];

export function TopControlBar() {
  const {
    skin,
    setSkin,
    cycleSkin,
    volume,
    setVolume,
    resumeOpen,
    openResume,
    activeSection,
    jumpToSection,
    mountedProjectId,
  } = useHardware();

  const [istTime, setIstTime] = useState<string>('IST');
  const [scrollBars, setScrollBars] = useState<number[]>([25, 40, 55, 70, 85, 100]);
  const [waveBars, setWaveBars] = useState<number[]>(() => Array.from({ length: 12 }, () => 0.18));
  const [lastVolumeBeforeMute, setLastVolumeBeforeMute] = useState<number>(0.4);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`DEL ${formatted}`);
      } catch {
        setIstTime('DEL IST');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateScrollMeter = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const activeCols = Math.max(1, Math.round(ratio * 5) + 1);
      setScrollBars(
        [24, 38, 54, 70, 86, 100].map((height, idx) =>
          idx < activeCols ? height : 16
        )
      );
    };
    updateScrollMeter();
    window.addEventListener('scroll', updateScrollMeter, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollMeter);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWaveBars(soundEngine.sampleBars(12));
    }, 90);
    return () => window.clearInterval(id);
  }, []);

  const currentSkinMeta = SKIN_OPTIONS.find((s) => s.id === skin) ?? SKIN_OPTIONS[0];

  const handleToggleMute = () => {
    if (volume > 0.01) {
      setLastVolumeBeforeMute(volume);
      setVolume(0);
    } else {
      const restored = lastVolumeBeforeMute > 0.05 ? lastVolumeBeforeMute : 0.4;
      setVolume(restored);
      soundEngine.playDetent();
    }
  };

  return (
    <header className={styles.wrapper} data-testid="top-control-bar">
      <div className={styles.bar}>
        {/* Bay 1: Identity & Online Telemetry */}
        <div className={styles.identityBay}>
          <button
            type="button"
            className={styles.osBrandBtn}
            onClick={() => jumpToSection('console')}
            data-cursor="TOP"
            data-testid="brand-top-btn"
          >
            {CONTACT_INFO.osHeader}
          </button>
          <div className={styles.statusRow}>
            <span className={styles.statusItem}>
              <span className={styles.ledOnline} aria-hidden="true" />
              STATUS: ONLINE
            </span>
            <span className={styles.statusItem}>
              <span
                className={styles.ledSys}
                data-mounted={mountedProjectId ? 'true' : 'false'}
                aria-hidden="true"
              />
              SYS: 100% · {istTime}
            </span>
          </div>
        </div>

        {/* Bay 2: Full Website Color-Index SKIN Rotary Knob */}
        <div className={styles.skinBay}>
          <span className={styles.bayLabel}>SKIN</span>
          <button
            type="button"
            className={styles.rotaryKnob}
            onClick={() => cycleSkin(1)}
            aria-label={`Rotate website skin, active skin ${currentSkinMeta.label}`}
            data-cursor="TURN"
            data-testid="skin-knob"
          >
            <span
              className={styles.knobRotor}
              style={{ transform: `rotate(${currentSkinMeta.angleDeg}deg)` }}
            >
              <span className={styles.knobNotch} />
            </span>
          </button>
          <div className={styles.skinLegend} role="radiogroup" aria-label="Color-index skin">
            {SKIN_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={skin === opt.id}
                className={styles.skinOptionBtn}
                data-active={skin === opt.id ? 'true' : 'false'}
                onClick={() => setSkin(opt.id)}
                data-cursor="SKIN"
                data-testid={`skin-btn-${opt.id}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bay 3: Spring-Hinged Mechanical RESUME Clip */}
        <div className={styles.resumeBay}>
          <div className={styles.springHousing}>
            <span className={styles.springCoil} aria-hidden="true" />
            <button
              type="button"
              className={styles.resumeLatchBtn}
              data-open={resumeOpen ? 'true' : 'false'}
              aria-expanded={resumeOpen}
              aria-haspopup="dialog"
              onClick={openResume}
              data-cursor="PULL"
              data-testid="resume-clip-btn"
            >
              <span className={styles.brassStudLeft} aria-hidden="true" />
              <span className={styles.resumeStamp}>RESUME</span>
              <span className={styles.brassStudRight} aria-hidden="true" />
              <span className={styles.latchRibs} aria-hidden="true" />
            </button>
            <span className={styles.springCoil} aria-hidden="true" />
          </div>
        </div>

        {/* Bay 4: Labeled Navigation Pills + Live Telemetry & Audio OLEDs */}
        <div className={styles.utilityBay}>
          <nav className={styles.navGrid} aria-label="Hardware rack jump controls">
            {NAV_PILLS.map((pill) => {
              const isActive = activeSection === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  className={styles.navPillBtn}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={() => jumpToSection(pill.id)}
                  data-cursor="JUMP"
                  data-testid={`nav-pill-${pill.id}`}
                >
                  <span className={styles.pillSilkscreen}>{pill.label}</span>
                  <span className={styles.pillCap}>
                    <span className={styles.pillLed} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </nav>

          <div className={styles.metersCluster}>
            <div className={styles.oledRow}>
              <div
                className={styles.oledWindow}
                title="Page scroll depth telemetry"
                aria-label="Scroll depth meter"
                data-testid="oled-telemetry"
              >
                <div className={styles.barGraph}>
                  {scrollBars.map((h, i) => (
                    <span
                      key={i}
                      className={styles.barCol}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <div
                className={styles.oledWindow}
                title="Live mechanical sound waveform"
                aria-label="Audio waveform meter"
                data-testid="oled-waveform"
              >
                <div className={styles.waveGraph}>
                  {waveBars.map((amp, i) => (
                    <span
                      key={i}
                      className={styles.waveCol}
                      style={{ height: `${Math.round(amp * 100)}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.volumeRow}>
              <button
                type="button"
                className={styles.muteBtn}
                onClick={handleToggleMute}
                aria-label={volume > 0.01 ? 'Mute mechanical sound effects' : 'Unmute mechanical sound effects'}
                data-cursor="MUTE"
                data-testid="sfx-mute-btn"
              >
                {volume > 0.01 ? '🔊' : '🔇'}
              </button>
              <label htmlFor="sfx-volume-slider" className="sr-only">
                Mechanical sound effects volume
              </label>
              <input
                id="sfx-volume-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(volume * 100)}
                onChange={(e) => {
                  const next = Number(e.target.value) / 100;
                  setVolume(next);
                  soundEngine.playDetent();
                }}
                className={styles.volumeSlider}
                data-testid="sfx-slider"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
