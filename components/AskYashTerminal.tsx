'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  DEFAULT_TERMINAL_CHIPS,
  INITIAL_TERMINAL_HISTORY,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './AskYashTerminal.module.css';

interface ChatTurn {
  readonly id: string;
  readonly role: 'assistant' | 'user' | 'system';
  readonly text: string;
}

export function AskYashTerminal() {
  const {
    personaMode,
    togglePersonaMode,
    crtTint,
    cycleCrtTint,
    clearNonce,
    requestTerminalClear,
    queuedPrompt,
    mountedProjectId,
    openResume,
    openProjectDrawer,
    jumpToSection,
  } = useHardware();

  const [turns, setTurns] = useState<ChatTurn[]>(() => [...INITIAL_TERMINAL_HISTORY]);
  const [input, setInput] = useState<string>('');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);

  const screenRef = useRef<HTMLDivElement>(null);
  const lastMountedRef = useRef<string | null>(null);
  const lastQueuedIdRef = useRef<number | null>(null);
  const lastClearRef = useRef<number>(0);

  const scrollScreenToBottom = useCallback(() => {
    const el = screenRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  const didMountRef = useRef<boolean>(false);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    scrollScreenToBottom();
  }, [turns, scrollScreenToBottom]);

  useEffect(() => {
    if (clearNonce !== lastClearRef.current) {
      lastClearRef.current = clearNonce;
      setTurns([
        {
          id: `clr-${Date.now()}`,
          role: 'assistant',
          text: 'Terminal cleared. Ask me anything about my projects, 40 OSS PRs, internships, or life outside code.',
        },
      ]);
    }
  }, [clearNonce]);

  useEffect(() => {
    if (mountedProjectId && mountedProjectId !== lastMountedRef.current) {
      lastMountedRef.current = mountedProjectId;
      const cart = CARTRIDGES.find((c) => c.id === mountedProjectId);
      if (cart) {
        setTurns((prev) => [
          ...prev,
          {
            id: `mount-${Date.now()}`,
            role: 'system',
            text: cart.mountLine,
          },
        ]);
      }
    } else if (!mountedProjectId && lastMountedRef.current) {
      lastMountedRef.current = null;
    }
  }, [mountedProjectId]);

  const submitQuestion = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isStreaming) return;

      soundEngine.playKeycap(205);
      const cmd = trimmed.toLowerCase();

      if (cmd === 'clear' || cmd === '/clear') {
        setInput('');
        requestTerminalClear();
        return;
      }

      const userTurn: ChatTurn = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };

      if (cmd === 'resume' || cmd === '/resume' || cmd === 'download resume') {
        setInput('');
        setTurns((prev) => [
          ...prev,
          userTurn,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: 'Pulling open my inline resume dossier right over the console for you.',
          },
        ]);
        openResume();
        return;
      }

      if (cmd === 'exit' || cmd === 'quit') {
        setInput('');
        setTurns((prev) => [
          ...prev,
          userTurn,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: "Nice try — there's no exit from YashOS. Flip the SKIN knob if you want a new vibe though.",
          },
        ]);
        return;
      }

      if (cmd === 'help' || cmd === '/help') {
        setInput('');
        setTurns((prev) => [
          ...prev,
          userTurn,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            text: 'Shortcuts: type "resume" to open my CV inline, "clear" to wipe screen, flip any cartridge switch on the left to mount a project, twist MODE for Casual vs Deep Tech, or ask me anything in plain English!',
          },
        ]);
        return;
      }

      if (cmd === 'open llm engine links') {
        setInput('');
        openProjectDrawer('llm-inference-engine');
        return;
      }

      if (cmd === 'open lumi live app') {
        setInput('');
        openProjectDrawer('lumi');
        return;
      }

      if (cmd === 'jump to full 40-pr matrix') {
        setInput('');
        jumpToSection('oss');
        return;
      }

      const assistantId = `a-${Date.now() + 1}`;
      const nextHistory = [...turns, userTurn];
      setInput('');
      setIsStreaming(true);
      setTurns([...nextHistory, { id: assistantId, role: 'assistant', text: '' }]);

      try {
        const apiMessages = nextHistory
          .filter((t) => t.role === 'user' || t.role === 'assistant')
          .slice(-8)
          .map((t) => ({
            role: t.role as 'user' | 'assistant',
            content: t.text,
          }));

        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: apiMessages,
            mode: personaMode,
            mountedProjectId,
          }),
        });

        if (!res.ok || !res.body) {
          throw new Error(`HTTP ${res.status}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          const snapshot = acc;
          setTurns((prev) =>
            prev.map((t) => (t.id === assistantId ? { ...t, text: snapshot } : t))
          );
        }

        soundEngine.playChime();
      } catch {
        setTurns((prev) =>
          prev.map((t) =>
            t.id === assistantId
              ? {
                  ...t,
                  text: "I'm Yash — ask me about LLM Engine (47.03x Triton), Agent Forge, Lumi, my 40 merged OSS PRs, or reach me at yash.dhankhar06@gmail.com.",
                }
              : t
          )
        );
      } finally {
        setIsStreaming(false);
      }
    },
    [
      isStreaming,
      turns,
      personaMode,
      mountedProjectId,
      requestTerminalClear,
      openResume,
      openProjectDrawer,
      jumpToSection,
    ]
  );

  useEffect(() => {
    if (queuedPrompt && queuedPrompt.id !== lastQueuedIdRef.current) {
      lastQueuedIdRef.current = queuedPrompt.id;
      void submitQuestion(queuedPrompt.text);
    }
  }, [queuedPrompt, submitQuestion]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  const mountedCartridge = mountedProjectId
    ? CARTRIDGES.find((c) => c.id === mountedProjectId)
    : undefined;

  const activeChips = mountedCartridge
    ? mountedCartridge.promptChips
    : DEFAULT_TERMINAL_CHIPS;

  return (
    <div className={styles.rightColumn}>
      <div className={styles.terminalHousing}>
        <span className={styles.housingScrewTL} aria-hidden="true" />
        <span className={styles.housingScrewTR} aria-hidden="true" />
        <span className={styles.housingScrewBL} aria-hidden="true" />
        <span className={styles.housingScrewBR} aria-hidden="true" />

        {/* Top Nameplate */}
        <div className={styles.nameplate}>
          <span className={styles.nameplateText}>
            <span className={styles.nameplateFull}>{CONTACT_INFO.terminalHeader}</span>
            <span className={styles.nameplateShort}>ASK YASH // v1.0</span>
          </span>
          <span className={styles.modeReadout} data-testid="terminal-mode-readout">
            {mountedCartridge ? `[${mountedCartridge.cardTitle.toUpperCase()}] · ` : ''}
            {personaMode === 'tech' ? 'TECH' : 'CASUAL'}
          </span>
        </div>

        {/* Recessed Curved Dark CRT Screen */}
        <div className={styles.crtBezel}>
          <div
            ref={screenRef}
            className={styles.crtGlass}
            data-tint={crtTint}
            data-testid="crt-screen"
            aria-live="polite"
          >
            <div className={styles.turnsList}>
              {turns.map((turn) => {
                if (turn.role === 'system') {
                  return (
                    <div key={turn.id} className={styles.systemBanner}>
                      ▸ {turn.text}
                    </div>
                  );
                }
                return (
                  <div key={turn.id} className={styles.turnBlock}>
                    <span
                      className={
                        turn.role === 'assistant' ? styles.speakerYash : styles.speakerUser
                      }
                    >
                      {turn.role === 'assistant' ? 'Yash:' : 'User:'}
                    </span>
                    <p className={styles.turnText}>
                      {turn.text}
                      {isStreaming && turn.role === 'assistant' && turn.text.length === 0 ? (
                        <span className={styles.cursorBlock}>▋</span>
                      ) : null}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick-Tap Prompt Chips along bottom of CRT */}
            <div className={styles.chipsBar}>
              {activeChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className={styles.chipBtn}
                  disabled={isStreaming}
                  onClick={() => void submitQuestion(chip)}
                  data-cursor="ASK"
                  data-testid={`crt-chip-${chip.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Control Deck: MODE Knob | Input Well | TINT Knob + CLR | Orange SEND Keycap */}
        <form className={styles.inputDeck} onSubmit={handleFormSubmit}>
          <div className={styles.miniKnobGroup}>
            <span className={styles.miniLabel}>MODE</span>
            <button
              type="button"
              className={styles.miniKnob}
              onClick={togglePersonaMode}
              aria-label={`Toggle Yash voice mode, active mode ${personaMode}`}
              title="Switch between Casual and Deep Tech Yash"
              data-cursor="TURN"
              data-testid="terminal-mode-knob"
            >
              <span
                className={styles.miniRotor}
                style={{ transform: `rotate(${personaMode === 'casual' ? -28 : 28}deg)` }}
              >
                <span className={styles.miniNotch} />
              </span>
            </button>
            <div className={styles.knobDots} aria-hidden="true">
              <span className={styles.dotBlue} data-on={personaMode === 'casual' ? 'true' : 'false'} />
              <span className={styles.dotAmber} data-on={personaMode === 'tech' ? 'true' : 'false'} />
            </div>
          </div>

          <div className={styles.inputWellWrap}>
            <label htmlFor="ask-yash-input" className="sr-only">
              Type a question for Yash
            </label>
            <input
              id="ask-yash-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Yash..."
              autoComplete="off"
              className={styles.inputWell}
              data-testid="terminal-input"
            />
          </div>

          <div className={styles.miniKnobGroup}>
            <button
              type="button"
              className={styles.clearMicroBtn}
              onClick={requestTerminalClear}
              aria-label="Clear terminal conversation"
              title="Clear screen"
              data-cursor="CLR"
              data-testid="terminal-clear-btn"
            >
              CLR
            </button>
            <button
              type="button"
              className={styles.miniKnob}
              onClick={cycleCrtTint}
              aria-label={`Cycle CRT phosphor tint, active tint ${crtTint}`}
              title="Cycle CRT phosphor tint (Amber / Green / Ice)"
              data-cursor="TINT"
              data-testid="terminal-tint-knob"
            >
              <span
                className={styles.miniRotor}
                style={{
                  transform: `rotate(${crtTint === 'amber' ? -28 : crtTint === 'green' ? 0 : 28}deg)`,
                }}
              >
                <span className={styles.miniNotch} />
              </span>
            </button>
            <div className={styles.knobDots} aria-hidden="true">
              <span className={styles.dotGreen} data-on={crtTint === 'green' ? 'true' : 'false'} />
              <span className={styles.dotRed} data-on={crtTint !== 'green' ? 'true' : 'false'} />
            </div>
          </div>

          <div className={styles.sendKeyWrap}>
            <span
              className={styles.txLed}
              data-busy={isStreaming ? 'true' : 'false'}
              aria-hidden="true"
            />
            <button
              type="submit"
              disabled={isStreaming}
              className={styles.sendKeycap}
              data-cursor="SEND"
              data-testid="terminal-send-btn"
            >
              SEND
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
