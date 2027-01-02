'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  SKIN_OPTIONS,
  type CartridgeId,
  type CrtTint,
  type PersonaMode,
  type SkinId,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';

export type SectionId = 'console' | 'work' | 'oss' | 'exp' | 'ping';

interface HardwareContextValue {
  readonly skin: SkinId;
  readonly setSkin: (next: SkinId) => void;
  readonly cycleSkin: (dir?: 1 | -1) => void;
  readonly volume: number;
  readonly setVolume: (next: number) => void;
  readonly personaMode: PersonaMode;
  readonly togglePersonaMode: () => void;
  readonly crtTint: CrtTint;
  readonly cycleCrtTint: () => void;
  readonly clearNonce: number;
  readonly requestTerminalClear: () => void;
  readonly queuedPrompt: { readonly id: number; readonly text: string } | null;
  readonly sendPromptToTerminal: (text: string) => void;
  readonly mountedProjectId: CartridgeId | null;
  readonly toggleMountProject: (id: CartridgeId) => void;
  readonly activeDrawerProjectId: CartridgeId | null;
  readonly openProjectDrawer: (id: CartridgeId) => void;
  readonly closeProjectDrawer: () => void;
  readonly resumeOpen: boolean;
  readonly openResume: () => void;
  readonly closeResume: () => void;
  readonly activeSection: SectionId;
  readonly jumpToSection: (id: SectionId) => void;
}

const HardwareContext = createContext<HardwareContextValue | null>(null);

const SKIN_STORAGE_KEY = 'yash_os_skin_v2';

const SKIN_THEME_COLORS: Record<SkinId, { bg: string; scheme: 'light' | 'dark' }> = {
  warm: { bg: '#D5CFC2', scheme: 'light' },
  dark: { bg: '#0D0F13', scheme: 'dark' },
  neon: { bg: '#080914', scheme: 'dark' },
  mono: { bg: '#CECECA', scheme: 'light' },
};

function applySkinChrome(next: SkinId) {
  if (typeof document === 'undefined') return;
  const meta = SKIN_THEME_COLORS[next];
  document.documentElement.dataset.skin = next;
  document.documentElement.style.colorScheme = meta.scheme;
  let tag = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = 'theme-color';
    document.head.appendChild(tag);
  }
  tag.content = meta.bg;
}

export function HardwareProvider({ children }: { children: ReactNode }) {
  const [skin, setSkinState] = useState<SkinId>('warm');
  const [volume, setVolumeState] = useState<number>(0.4);
  const [personaMode, setPersonaMode] = useState<PersonaMode>('casual');
  const [crtTint, setCrtTint] = useState<CrtTint>('amber');
  const [clearNonce, setClearNonce] = useState<number>(0);
  const [queuedPrompt, setQueuedPrompt] = useState<{ id: number; text: string } | null>(null);
  const [mountedProjectId, setMountedProjectId] = useState<CartridgeId | null>(null);
  const [activeDrawerProjectId, setActiveDrawerProjectId] = useState<CartridgeId | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<SectionId>('console');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SKIN_STORAGE_KEY) as SkinId | null;
      if (saved && SKIN_OPTIONS.some((s) => s.id === saved)) {
        setSkinState(saved);
        applySkinChrome(saved);
      } else {
        applySkinChrome('warm');
      }
    } catch {
      applySkinChrome('warm');
    }
    soundEngine.setVolume(0.4);
  }, []);

  useEffect(() => {
    const ids: SectionId[] = ['console', 'work', 'oss', 'exp', 'ping'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topId = visible[0]?.target.id as SectionId | undefined;
        if (topId) setActiveSection(topId);
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const setSkin = useCallback((next: SkinId) => {
    setSkinState(next);
    applySkinChrome(next);
    try {
      window.localStorage.setItem(SKIN_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    soundEngine.playDetent();
  }, []);

  const cycleSkin = useCallback(
    (dir: 1 | -1 = 1) => {
      const idx = SKIN_OPTIONS.findIndex((s) => s.id === skin);
      const nextIdx = (idx + dir + SKIN_OPTIONS.length) % SKIN_OPTIONS.length;
      setSkin(SKIN_OPTIONS[nextIdx].id);
    },
    [skin, setSkin]
  );

  const setVolume = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(1, next));
    setVolumeState(clamped);
    soundEngine.setVolume(clamped);
  }, []);

  const togglePersonaMode = useCallback(() => {
    soundEngine.playDetent();
    setPersonaMode((prev) => (prev === 'casual' ? 'tech' : 'casual'));
  }, []);

  const cycleCrtTint = useCallback(() => {
    soundEngine.playDetent();
    setCrtTint((prev) => (prev === 'amber' ? 'green' : prev === 'green' ? 'ice' : 'amber'));
  }, []);

  const requestTerminalClear = useCallback(() => {
    soundEngine.playSwitch(false);
    setClearNonce((n) => n + 1);
  }, []);

  const sendPromptToTerminal = useCallback((text: string) => {
    soundEngine.playKeycap(210);
    setQueuedPrompt({ id: Date.now(), text });
  }, []);

  const toggleMountProject = useCallback((id: CartridgeId) => {
    setMountedProjectId((prev) => {
      const next = prev === id ? null : id;
      soundEngine.playSwitch(next !== null);
      return next;
    });
  }, []);

  const openProjectDrawer = useCallback((id: CartridgeId) => {
    soundEngine.playKeycap(165);
    setActiveDrawerProjectId(id);
  }, []);

  const closeProjectDrawer = useCallback(() => {
    soundEngine.playSwitch(false);
    setActiveDrawerProjectId(null);
  }, []);

  const openResume = useCallback(() => {
    soundEngine.playSpringLatch();
    setResumeOpen(true);
  }, []);

  const closeResume = useCallback(() => {
    soundEngine.playSwitch(false);
    setResumeOpen(false);
  }, []);

  const jumpToSection = useCallback((id: SectionId) => {
    soundEngine.playKeycap(225);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const value = useMemo<HardwareContextValue>(
    () => ({
      skin,
      setSkin,
      cycleSkin,
      volume,
      setVolume,
      personaMode,
      togglePersonaMode,
      crtTint,
      cycleCrtTint,
      clearNonce,
      requestTerminalClear,
      queuedPrompt,
      sendPromptToTerminal,
      mountedProjectId,
      toggleMountProject,
      activeDrawerProjectId,
      openProjectDrawer,
      closeProjectDrawer,
      resumeOpen,
      openResume,
      closeResume,
      activeSection,
      jumpToSection,
    }),
    [
      skin,
      setSkin,
      cycleSkin,
      volume,
      setVolume,
      personaMode,
      togglePersonaMode,
      crtTint,
      cycleCrtTint,
      clearNonce,
      requestTerminalClear,
      queuedPrompt,
      sendPromptToTerminal,
      mountedProjectId,
      toggleMountProject,
      activeDrawerProjectId,
      openProjectDrawer,
      closeProjectDrawer,
      resumeOpen,
      openResume,
      closeResume,
      activeSection,
      jumpToSection,
    ]
  );

  return <HardwareContext.Provider value={value}>{children}</HardwareContext.Provider>;
}

export function useHardware(): HardwareContextValue {
  const ctx = useContext(HardwareContext);
  if (!ctx) {
    throw new Error('useHardware must be called within <HardwareProvider>');
  }
  return ctx;
}
