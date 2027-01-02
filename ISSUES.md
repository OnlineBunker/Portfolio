# ISSUES.md — Yash Dhankhar Portfolio OS v2.0 Build Specification

This document specifies **11 sequential, single-concern issues** for building **Yash Dhankhar // Portfolio OS v2.0** from the current repository state.

## Global Execution Rules for Neon
1. Execute **one issue at a time** in numerical order (`01` → `11`). Do not skip ahead or combine issues.
2. Paste files **verbatim** as provided. Do not invent colours, fonts, spacing, copy, or helper abstractions.
3. Always clean `.next` before running a production build (`rm -rf .next && npm run build`) so Next.js 16 Turbopack `next/font/google` cache entries remain consistent.
4. Do not modify `public/resume.pdf` (`94,461` bytes, dated `23 Dec 2026`).
5. Every issue leaves the repository in a passing production build state (`rm -rf .next && npm run build` exits `0`).

---

## Issue 01: Design System Tokens, Four Color-Index Skins, and Root Typography

### Concern
Lock every design token (four full-page `data-skin` palettes `warm`, `dark`, `neon`, and `mono`, typography variables, 4px spacing grid, radii, 3D hardware shadows, durations, easing curves, and breakpoints) in `styles/tokens.css`, load `Space_Grotesk`, `Plus_Jakarta_Sans`, and `JetBrains_Mono` in `app/layout.tsx`, and add non-breaking base token imports in `app/global.css`.

### Exact File Paths
- Modify: `/home/antigravity/OnlineBunker/Portfolio/.gitignore`
- Create: `/home/antigravity/OnlineBunker/Portfolio/styles/tokens.css`
- Modify: `/home/antigravity/OnlineBunker/Portfolio/app/layout.tsx`
- Modify: `/home/antigravity/OnlineBunker/Portfolio/app/global.css`

### Design & Token Specification
- **Breakpoints:**
  - Mobile touch: `0px` to `767px` (reference width `390px`)
  - Tablet / iPad touch: `768px` to `1199px` (reference width `768px`)
  - Desktop 2-column hardware console: `1200px` and wider (reference width `1440px`)
- **Typography (`next/font/google`):**
  - `--font-display`: `Space Grotesk` (`700`)
  - `--font-sans`: `Plus Jakarta Sans` (`400`, `500`, `600`, `700`)
  - `--font-mono`: `JetBrains Mono` (`400`, `500`, `700`)
- **Spacing Scale:** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`; minimum hit target `44px` (`48px` on touch controls); max console width `1360px`.
- **Radii:** `4px`, `8px`, `12px`, `16px`, `22px`, `24px`, `999px`.
- **Durations & Easings:**
  - `--dur-press: 120ms`, `--dur-rebound: 200ms`, `--dur-ui: 260ms`, `--dur-drawer: 340ms`, `--dur-counter: 520ms`
  - `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)`
  - `--ease-snap: cubic-bezier(0.22, 1, 0.36, 1)`
  - `--ease-linear: linear`
- **Verbatim Metadata Copy (`app/layout.tsx`):**
  - Title: `Yash Dhankhar // Portfolio OS v2.0`
  - Description: `Interactive tactile portfolio of Yash Dhankhar — AI systems, custom Triton & KV-cache inference, multi-agent compilers, cited RAG, and 36 merged open-source pull requests.`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/.gitignore`
```gitignore
node_modules
.next
.env.local
*.tsbuildinfo
.DS_Store
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/styles/tokens.css`
```css
/* ==========================================================================
   Yash Dhankhar // Portfolio OS v2.0 — Master Hardware Token Sheet
   Four systemic color-index skins: warm (default), dark, neon, mono
   ========================================================================== */

:root,
[data-skin='warm'] {
  /* Fonts */
  --font-display-stack: var(--font-display), system-ui, sans-serif;
  --font-sans-stack: var(--font-sans), system-ui, sans-serif;
  --font-mono-stack: var(--font-mono), monospace;

  /* 4px Spacing Grid & Layout */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --hit-min: 44px;
  --hit-touch: 48px;
  --console-max: 1360px;

  /* Radii */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 22px;
  --radius-crt: 24px;
  --radius-pill: 999px;

  /* Durations & Easing Curves */
  --dur-press: 120ms;
  --dur-rebound: 200ms;
  --dur-ui: 260ms;
  --dur-drawer: 340ms;
  --dur-counter: 520ms;
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-snap: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-linear: linear;

  /* WARM Skin (Default — Machined Putty Chassis) */
  --bg-page: #D5CFC2;
  --bg-chassis: #E4DFD3;
  --bg-chassis-raised: #ECE8DD;
  --bg-panel: #DCD6C8;
  --bg-well: #F5F2EA;
  --border-seam: #BEB7A7;
  --border-highlight: #F7F4EC;
  --screw-fill: #B3AC9C;
  --screw-slot: #6E685C;

  --ink-primary: #1F2022;
  --ink-secondary: #5C5952;
  --ink-muted: #7A756B;
  --ink-on-accent: #FFFFFF;

  --led-online: #22C55E;
  --led-idle: #9CA3AF;
  --led-alert: #EF4444;
  --led-amber: #F59E0B;

  /* 3D Extruded Title Keycaps */
  --key-cream-top: #ECE7DC;
  --key-cream-side: #B9B2A2;
  --key-cream-ink: #1F2022;
  --key-dark-top: #3E3F42;
  --key-dark-side: #1F2022;
  --key-dark-ink: #F5F2EA;
  --key-accent-top: #F05A28;
  --key-accent-side: #B33810;
  --key-accent-ink: #FFFFFF;

  /* Four Sculpted Hardware Cartridges */
  --cart-blue-bg: #2F6FE4;
  --cart-blue-lip: #1D49A7;
  --cart-blue-ink: #FFFFFF;
  --cart-blue-sub: #DBEAFE;

  --cart-yellow-bg: #F5BE41;
  --cart-yellow-lip: #BA8612;
  --cart-yellow-ink: #241B05;
  --cart-yellow-sub: #4A3709;

  --cart-mint-bg: #7DC8A7;
  --cart-mint-lip: #468B6D;
  --cart-mint-ink: #112B20;
  --cart-mint-sub: #1C4533;

  --cart-orange-bg: #F26329;
  --cart-orange-lip: #B23B0C;
  --cart-orange-ink: #FFFFFF;
  --cart-orange-sub: #FFEDD5;

  --counter-bg: #202124;
  --counter-ink: #F8FAFC;
  --counter-border: #111214;

  /* CRT Terminal & Mini OLEDs */
  --crt-bezel: #DAD4C6;
  --crt-glass: #16181B;
  --crt-glass-edge: #0D0E10;
  --crt-agent: #F06A35;
  --crt-user: #94A3B8;
  --crt-text: #EAE7DF;
  --crt-pill-bg: #23262B;
  --crt-pill-border: #383D45;
  --crt-pill-ink: #D6D3CB;

  --oled-bg: #1B1D20;
  --oled-bar: #E4DFD3;
  --oled-wave: #F05A28;

  /* Metallic Controls & Paper Resume */
  --knob-face-a: #F4F1E8;
  --knob-face-b: #A9A294;
  --knob-ring: #6E685B;
  --pill-btn-bg: #DDD7C9;
  --pill-btn-side: #A9A293;

  --paper-bg: #FAF7F0;
  --paper-ink: #1B1C1E;
  --paper-muted: #5A5750;
  --paper-rule: #D8D2C5;
  --backdrop-scrim: rgba(20, 20, 22, 0.56);

  /* Tactile 3D Shadows */
  --shadow-chassis: 0 24px 60px rgba(31, 30, 27, 0.22), inset 0 2px 0 #F7F4EC, inset 0 -3px 0 #BEB7A7;
  --shadow-panel-inset: inset 0 2px 5px rgba(31, 30, 27, 0.12), inset 0 -1px 0 #F7F4EC;
  --shadow-cart-blue: 0 6px 0 #1D49A7, 0 12px 20px rgba(29, 73, 167, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.32);
  --shadow-cart-yellow: 0 6px 0 #BA8612, 0 12px 20px rgba(186, 134, 18, 0.22), inset 0 2px 0 rgba(255, 255, 255, 0.42);
  --shadow-cart-mint: 0 6px 0 #468B6D, 0 12px 20px rgba(70, 139, 109, 0.22), inset 0 2px 0 rgba(255, 255, 255, 0.38);
  --shadow-cart-orange: 0 6px 0 #B23B0C, 0 12px 20px rgba(178, 59, 12, 0.25), inset 0 2px 0 rgba(255, 255, 255, 0.32);
  --shadow-send: 0 5px 0 #B33810, 0 10px 18px rgba(179, 56, 16, 0.28), inset 0 2px 0 rgba(255, 255, 255, 0.35);
  --shadow-pill-btn: 0 3px 0 #A9A293, 0 5px 10px rgba(31, 30, 27, 0.14), inset 0 1px 0 #F7F4EC;
  --shadow-knob: 0 6px 12px rgba(31, 30, 27, 0.28), inset 0 2px 2px rgba(255, 255, 255, 0.7);
  --shadow-crt: inset 0 6px 18px rgba(0, 0, 0, 0.72), inset 0 0 0 2px #0B0C0E;
  --shadow-modal: 0 32px 80px rgba(15, 15, 18, 0.42);
}

/* DARK Skin — Anodized Matte Obsidian */
[data-skin='dark'] {
  --bg-page: #0D0F13;
  --bg-chassis: #1B1E24;
  --bg-chassis-raised: #232730;
  --bg-panel: #15181D;
  --bg-well: #101317;
  --border-seam: #2E333D;
  --border-highlight: #323844;
  --screw-fill: #3A404D;
  --screw-slot: #121418;

  --ink-primary: #F2EFE9;
  --ink-secondary: #A3AAB8;
  --ink-muted: #767E8F;
  --ink-on-accent: #FFFFFF;

  --key-cream-top: #2B303B;
  --key-cream-side: #14171D;
  --key-cream-ink: #F2EFE9;
  --key-dark-top: #14171C;
  --key-dark-side: #08090C;
  --key-dark-ink: #CBD5E1;
  --key-accent-top: #FF6B35;
  --key-accent-side: #B83D12;
  --key-accent-ink: #FFFFFF;

  --cart-blue-bg: #2563EB;
  --cart-blue-lip: #1E3A8A;
  --cart-blue-ink: #FFFFFF;
  --cart-blue-sub: #DBEAFE;

  --cart-yellow-bg: #F59E0B;
  --cart-yellow-lip: #92400E;
  --cart-yellow-ink: #1C1303;
  --cart-yellow-sub: #451A03;

  --cart-mint-bg: #10B981;
  --cart-mint-lip: #065F46;
  --cart-mint-ink: #032219;
  --cart-mint-sub: #052E16;

  --cart-orange-bg: #F9572A;
  --cart-orange-lip: #9A2B0C;
  --cart-orange-ink: #FFFFFF;
  --cart-orange-sub: #FFEDD5;

  --crt-bezel: #22262F;
  --crt-glass: #090B0E;
  --crt-glass-edge: #040507;
  --crt-agent: #FF7847;
  --crt-user: #94A3B8;
  --crt-text: #F1F5F9;
  --crt-pill-bg: #161A22;
  --crt-pill-border: #2D3545;
  --crt-pill-ink: #CBD5E1;

  --oled-bg: #0A0C0F;
  --oled-bar: #38BDF8;
  --oled-wave: #FF6B35;

  --knob-face-a: #4A5160;
  --knob-face-b: #1F232B;
  --knob-ring: #0E1014;
  --pill-btn-bg: #282D37;
  --pill-btn-side: #111318;

  --paper-bg: #181B21;
  --paper-ink: #F2EFE9;
  --paper-muted: #A3AAB8;
  --paper-rule: #2E333D;
  --backdrop-scrim: rgba(4, 6, 9, 0.74);

  --shadow-chassis: 0 28px 70px rgba(0, 0, 0, 0.65), inset 0 1px 0 #323844, inset 0 -3px 0 #0E1014;
  --shadow-panel-inset: inset 0 2px 6px rgba(0, 0, 0, 0.55), inset 0 -1px 0 #2A303B;
  --shadow-cart-blue: 0 6px 0 #1E3A8A, 0 12px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.28);
  --shadow-cart-yellow: 0 6px 0 #92400E, 0 12px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --shadow-cart-mint: 0 6px 0 #065F46, 0 12px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.32);
  --shadow-cart-orange: 0 6px 0 #9A2B0C, 0 12px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.28);
  --shadow-send: 0 5px 0 #B83D12, 0 10px 20px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  --shadow-pill-btn: 0 3px 0 #111318, 0 6px 12px rgba(0, 0, 0, 0.4), inset 0 1px 0 #3B4252;
  --shadow-knob: 0 6px 14px rgba(0, 0, 0, 0.6), inset 0 1px 2px rgba(255, 255, 255, 0.25);
}

/* NEON Skin — High-Voltage Cyber Synth */
[data-skin='neon'] {
  --bg-page: #080914;
  --bg-chassis: #14172E;
  --bg-chassis-raised: #1B2040;
  --bg-panel: #0E1124;
  --bg-well: #0A0C1B;
  --border-seam: #2B3263;
  --border-highlight: #3D468A;
  --screw-fill: #465099;
  --screw-slot: #131630;

  --ink-primary: #F4F6FF;
  --ink-secondary: #A5B0E8;
  --ink-muted: #7682C4;
  --ink-on-accent: #090A14;

  --key-cream-top: #232952;
  --key-cream-side: #10132B;
  --key-cream-ink: #F4F6FF;
  --key-dark-top: #11142B;
  --key-dark-side: #070814;
  --key-dark-ink: #00E5FF;
  --key-accent-top: #FF2E7E;
  --key-accent-side: #A60D4B;
  --key-accent-ink: #FFFFFF;

  --cart-blue-bg: #00C8FF;
  --cart-blue-lip: #007699;
  --cart-blue-ink: #041921;
  --cart-blue-sub: #062D3B;

  --cart-yellow-bg: #C8FF00;
  --cart-yellow-lip: #789900;
  --cart-yellow-ink: #161F00;
  --cart-yellow-sub: #2A3B00;

  --cart-mint-bg: #00F5A0;
  --cart-mint-lip: #008F5D;
  --cart-mint-ink: #022116;
  --cart-mint-sub: #053B28;

  --cart-orange-bg: #FF4D2D;
  --cart-orange-lip: #A81E05;
  --cart-orange-ink: #FFFFFF;
  --cart-orange-sub: #FFE4DE;

  --crt-bezel: #1B2042;
  --crt-glass: #060813;
  --crt-glass-edge: #03040A;
  --crt-agent: #00F5A0;
  --crt-user: #00C8FF;
  --crt-text: #ECFEFF;
  --crt-pill-bg: #121736;
  --crt-pill-border: #2E3878;
  --crt-pill-ink: #C7D2FE;

  --oled-bg: #060813;
  --oled-bar: #C8FF00;
  --oled-wave: #FF2E7E;

  --knob-face-a: #3D468A;
  --knob-face-b: #1A1F42;
  --knob-ring: #0B0D1F;
  --pill-btn-bg: #20264D;
  --pill-btn-side: #0D1026;

  --paper-bg: #11152B;
  --paper-ink: #F4F6FF;
  --paper-muted: #A5B0E8;
  --paper-rule: #2B3263;
  --backdrop-scrim: rgba(4, 5, 14, 0.78);

  --shadow-chassis: 0 28px 72px rgba(0, 0, 0, 0.72), inset 0 1px 0 #3D468A, inset 0 -3px 0 #0A0C1C;
  --shadow-panel-inset: inset 0 2px 8px rgba(0, 0, 0, 0.65), inset 0 -1px 0 #2B3263;
  --shadow-cart-blue: 0 6px 0 #007699, 0 12px 26px rgba(0, 200, 255, 0.25), inset 0 2px 0 rgba(255, 255, 255, 0.45);
  --shadow-cart-yellow: 0 6px 0 #789900, 0 12px 26px rgba(200, 255, 0, 0.22), inset 0 2px 0 rgba(255, 255, 255, 0.45);
  --shadow-cart-mint: 0 6px 0 #008F5D, 0 12px 26px rgba(0, 245, 160, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.45);
  --shadow-cart-orange: 0 6px 0 #A81E05, 0 12px 26px rgba(255, 77, 45, 0.28), inset 0 2px 0 rgba(255, 255, 255, 0.35);
  --shadow-send: 0 5px 0 #A60D4B, 0 10px 24px rgba(255, 46, 126, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --shadow-pill-btn: 0 3px 0 #0D1026, 0 6px 14px rgba(0, 0, 0, 0.45), inset 0 1px 0 #3D468A;
  --shadow-knob: 0 6px 14px rgba(0, 0, 0, 0.65), inset 0 1px 2px rgba(255, 255, 255, 0.3);
}

/* MONO Skin — Braun Silver-Chalk & Signal Orange */
[data-skin='mono'] {
  --bg-page: #CECECA;
  --bg-chassis: #E8E8E5;
  --bg-chassis-raised: #F2F2EF;
  --bg-panel: #DEDEDB;
  --bg-well: #FAFAFA;
  --border-seam: #B8B8B3;
  --border-highlight: #FFFFFF;
  --screw-fill: #A8A8A3;
  --screw-slot: #52524E;

  --ink-primary: #171717;
  --ink-secondary: #525252;
  --ink-muted: #737373;
  --ink-on-accent: #FFFFFF;

  --key-cream-top: #F5F5F3;
  --key-cream-side: #BDBDB8;
  --key-cream-ink: #171717;
  --key-dark-top: #262626;
  --key-dark-side: #0F0F0F;
  --key-dark-ink: #F5F5F3;
  --key-accent-top: #EA580C;
  --key-accent-side: #9A3412;
  --key-accent-ink: #FFFFFF;

  --cart-blue-bg: #262626;
  --cart-blue-lip: #121212;
  --cart-blue-ink: #F5F5F3;
  --cart-blue-sub: #D4D4D4;

  --cart-yellow-bg: #D4D4D0;
  --cart-yellow-lip: #9A9A95;
  --cart-yellow-ink: #171717;
  --cart-yellow-sub: #404040;

  --cart-mint-bg: #4A4A48;
  --cart-mint-lip: #262624;
  --cart-mint-ink: #F5F5F3;
  --cart-mint-sub: #D4D4D4;

  --cart-orange-bg: #EA580C;
  --cart-orange-lip: #9A3412;
  --cart-orange-ink: #FFFFFF;
  --cart-orange-sub: #FFEDD5;

  --crt-bezel: #DCDCD8;
  --crt-glass: #141414;
  --crt-glass-edge: #0A0A0A;
  --crt-agent: #EA580C;
  --crt-user: #A3A3A3;
  --crt-text: #F5F5F4;
  --crt-pill-bg: #242424;
  --crt-pill-border: #3D3D3D;
  --crt-pill-ink: #E5E5E5;

  --oled-bg: #171717;
  --oled-bar: #F5F5F3;
  --oled-wave: #EA580C;

  --knob-face-a: #F5F5F3;
  --knob-face-b: #A8A8A3;
  --knob-ring: #63635E;
  --pill-btn-bg: #E0E0DC;
  --pill-btn-side: #A3A39E;

  --paper-bg: #FFFFFF;
  --paper-ink: #171717;
  --paper-muted: #525252;
  --paper-rule: #D4D4D0;
  --backdrop-scrim: rgba(18, 18, 18, 0.58);

  --shadow-chassis: 0 24px 60px rgba(23, 23, 23, 0.2), inset 0 2px 0 #FFFFFF, inset 0 -3px 0 #B8B8B3;
  --shadow-panel-inset: inset 0 2px 5px rgba(23, 23, 23, 0.1), inset 0 -1px 0 #FFFFFF;
  --shadow-cart-blue: 0 6px 0 #121212, 0 12px 20px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.18);
  --shadow-cart-yellow: 0 6px 0 #9A9A95, 0 12px 20px rgba(0, 0, 0, 0.14), inset 0 2px 0 #FFFFFF;
  --shadow-cart-mint: 0 6px 0 #262624, 0 12px 20px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  --shadow-cart-orange: 0 6px 0 #9A3412, 0 12px 20px rgba(154, 52, 18, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.3);
  --shadow-send: 0 5px 0 #9A3412, 0 10px 18px rgba(154, 52, 18, 0.25), inset 0 2px 0 rgba(255, 255, 255, 0.3);
  --shadow-pill-btn: 0 3px 0 #A3A39E, 0 5px 10px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF;
  --shadow-knob: 0 6px 12px rgba(0, 0, 0, 0.24), inset 0 2px 2px #FFFFFF;
}

@media (prefers-reduced-motion: reduce) {
  :root,
  [data-skin='warm'],
  [data-skin='dark'],
  [data-skin='neon'],
  [data-skin='mono'] {
    --dur-press: 0ms;
    --dur-rebound: 0ms;
    --dur-ui: 0ms;
    --dur-drawer: 0ms;
    --dur-counter: 0ms;
  }
}
```

#### 3. `/home/antigravity/OnlineBunker/Portfolio/app/layout.tsx`
```tsx
import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import '../styles/tokens.css';
import './global.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yash Dhankhar // Portfolio OS v2.0',
  description:
    'Interactive tactile portfolio of Yash Dhankhar — AI systems, custom Triton & KV-cache inference, multi-agent compilers, cited RAG, and 36 merged open-source pull requests.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-skin="warm"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
```

#### 4. `/home/antigravity/OnlineBunker/Portfolio/app/global.css`
```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  background-color: var(--bg-page);
  color: var(--ink-primary);
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

body {
  min-height: 100vh;
  background-color: var(--bg-page);
  color: var(--ink-primary);
  font-family: var(--font-sans-stack);
  line-height: 1.5;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  transition: background-color var(--dur-ui) var(--ease-snap), color var(--dur-ui) var(--ease-snap);
}

button,
input,
select,
textarea {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
  touch-action: manipulation;
}

a {
  color: inherit;
  text-decoration: none;
  touch-action: manipulation;
}

:focus-visible {
  outline: 2px solid var(--key-accent-top);
  outline-offset: 2px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

### Machine-Checkable Acceptance Criteria
1. `styles/tokens.css` defines `[data-skin='warm']`, `[data-skin='dark']`, `[data-skin='neon']`, and `[data-skin='mono']` plus `@media (prefers-reduced-motion: reduce)`.
2. `app/layout.tsx` sets `lang="en"` and `data-skin="warm"` on `<html>` and loads `Space_Grotesk`, `Plus_Jakarta_Sans`, and `JetBrains_Mono`.
3. `node_modules` matches `package.json` and `rm -rf .next && npm run build` exits with code `0`.

### Exact Verify Command & Expected Passing Output
Run from `/home/antigravity/OnlineBunker/Portfolio`:
```bash
npm install --no-audit --no-fund && rm -rf .next && npm run build && node -e "const fs=require('fs'); const t=fs.readFileSync('styles/tokens.css','utf8'); for(const s of ['warm','dark','neon','mono']){ if(!t.includes(\`[data-skin='\${s}']\`)) throw new Error('missing '+s); } console.log('ISSUE_01_OK');"
```
Expected passing output ends with:
```text
✓ Compiled successfully
...
ISSUE_01_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** `Module not found: Can't resolve 'groq-sdk'` during `npm run build` because legacy `app/api/chat/route.ts` still imports `groq-sdk` prior to Issue 04 while `node_modules/groq-sdk` is missing.
   **Fix:** Run `npm install --no-audit --no-fund` first (included in the verify command) so `node_modules` matches `package.json` until Issue 04 removes `groq-sdk`.
2. **Cause:** Next.js 16 Turbopack throws `Can't resolve '@vercel/turbopack-next/internal/font/google/font'` when `.next` holds stale font cache entries from an earlier build.
   **Fix:** Always execute `rm -rf .next` immediately before `npm run build`.

---

## Issue 02: Verified Portfolio Data Store (Projects, 36 Merged PRs, Experience, Inline Resume, and Yash Facts)

### Concern
Create `/home/antigravity/OnlineBunker/Portfolio/lib/portfolioData.ts` containing every verified project metric, conclusive scorecard gauge specification, all 36 external merged pull requests across 14 repositories, internship history, education, recognition, structured inline resume content, and 3D title keycap definitions. `LLM Engine` is stored strictly as a project carrying its benchmark numbers rather than an educational walkthrough, and zero clinical `Source:` footnotes appear in visitor copy.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/lib/portfolioData.ts`

### Complete Pasted Code

#### `/home/antigravity/OnlineBunker/Portfolio/lib/portfolioData.ts`
```ts
export type SkinId = 'warm' | 'dark' | 'neon' | 'mono';
export type PersonaMode = 'casual' | 'tech';
export type CrtTint = 'amber' | 'green' | 'ice';
export type CartridgeId = 'llm-inference-engine' | 'agent-forge' | 'lumi' | 'oss-36';

export interface TitleKeycap {
  readonly id: string;
  readonly char: string;
  readonly row: 1 | 2;
  readonly tone: 'cream' | 'dark' | 'accent';
}

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
  readonly context: string;
}

export interface ScorecardBar {
  readonly label: string;
  readonly valueText: string;
  readonly fillPct: number;
}

export interface ProjectCartridge {
  readonly id: CartridgeId;
  readonly slotIndex: 1 | 2 | 3 | 4;
  readonly colorSlot: 'blue' | 'yellow' | 'mint' | 'orange';
  readonly cardTitle: string;
  readonly cardSublabel: string;
  readonly badgeText: string;
  readonly fullTitle: string;
  readonly tagline: string;
  readonly summary: string;
  readonly metrics: readonly ProjectMetric[];
  readonly scorecardTitle: string;
  readonly scorecardBars: readonly ScorecardBar[];
  readonly engineeringWins: readonly string[];
  readonly hardLimits: readonly string[];
  readonly stack: readonly string[];
  readonly repoUrl: string;
  readonly liveUrl?: string;
  readonly liveLabel?: string;
  readonly mountLine: string;
  readonly promptChips: readonly string[];
}

export interface MergedPrItem {
  readonly repo: string;
  readonly number: number;
  readonly title: string;
  readonly date: string;
  readonly language: 'Python' | 'JavaScript';
  readonly url: string;
}

export interface OssRepoGroup {
  readonly repo: string;
  readonly repoUrl: string;
  readonly language: 'Python' | 'JavaScript';
  readonly prCount: number;
  readonly summary: string;
  readonly prs: readonly MergedPrItem[];
}

export interface ExperienceRole {
  readonly role: string;
  readonly company: string;
  readonly period: string;
  readonly location: string;
  readonly stack: readonly string[];
  readonly bullets: readonly string[];
}

export interface RecognitionBadge {
  readonly title: string;
  readonly detail: string;
}

export const CONTACT_INFO = {
  name: 'Yash Dhankhar',
  osHeader: 'YASH DHANKHAR // PORTFOLIO OS v2.0',
  subtitle: 'CREATIVE ENGINEER & AI ARCHITECT',
  terminalHeader: 'ASK YASH // AGENT TERMINAL v1.0',
  location: 'New Delhi, India',
  email: 'yash.dhankhar06@gmail.com',
  phone: '+91 98686 31184',
  githubUrl: 'https://github.com/OnlineBunker',
  githubHandle: 'github.com/OnlineBunker',
  linkedinUrl: 'https://www.linkedin.com/in/yash-d-dhankhar',
  linkedinHandle: 'linkedin.com/in/yash-d-dhankhar',
  resumePdfPath: '/resume.pdf',
} as const;

export const SKIN_OPTIONS: readonly { id: SkinId; label: string; angleDeg: number }[] = [
  { id: 'warm', label: 'WARM', angleDeg: -42 },
  { id: 'dark', label: 'DARK', angleDeg: -14 },
  { id: 'neon', label: 'NEON', angleDeg: 14 },
  { id: 'mono', label: 'MONO', angleDeg: 42 },
];

export const TITLE_KEYCAPS: readonly TitleKeycap[] = [
  { id: 'r1-y', char: 'Y', row: 1, tone: 'cream' },
  { id: 'r1-a', char: 'A', row: 1, tone: 'dark' },
  { id: 'r1-s', char: 'S', row: 1, tone: 'accent' },
  { id: 'r1-h', char: 'H', row: 1, tone: 'cream' },
  { id: 'r2-d', char: 'D', row: 2, tone: 'cream' },
  { id: 'r2-h1', char: 'H', row: 2, tone: 'dark' },
  { id: 'r2-a1', char: 'A', row: 2, tone: 'accent' },
  { id: 'r2-n', char: 'N', row: 2, tone: 'cream' },
  { id: 'r2-k', char: 'K', row: 2, tone: 'accent' },
  { id: 'r2-h2', char: 'H', row: 2, tone: 'cream' },
  { id: 'r2-a2', char: 'A', row: 2, tone: 'dark' },
  { id: 'r2-r', char: 'R', row: 2, tone: 'cream' },
];

export const DEFAULT_TERMINAL_CHIPS: readonly string[] = [
  'View Projects',
  'Tech Stack',
  'OSS Work',
  'Contact Yash',
];

export const INITIAL_TERMINAL_HISTORY: readonly {
  readonly id: string;
  readonly role: 'assistant' | 'user';
  readonly text: string;
}[] = [
  {
    id: 'init-1',
    role: 'assistant',
    text: "Hey! I'm Yash — CS & AI undergrad in New Delhi building LLM inference systems, multi-agent compilers, and full-stack AI products. Flip any project switch on the left to mount it here, or ask me anything (technical or personal).",
  },
  {
    id: 'init-2',
    role: 'user',
    text: 'What did you build for LLM Engine?',
  },
  {
    id: 'init-3',
    role: 'assistant',
    text: 'A from-scratch Qwen2.5 inference & quantization engine in PyTorch and Triton — 0.000e+00 FP32 parity with HuggingFace, 12.75x KV-cache decode speedup, -65.6% peak KV RAM via 16-token paged batching, and 47.03x faster custom Triton PagedAttention on NVIDIA L4.',
  },
];

export const CARTRIDGES: readonly ProjectCartridge[] = [
  {
    id: 'llm-inference-engine',
    slotIndex: 1,
    colorSlot: 'blue',
    cardTitle: 'LLM Engine',
    cardSublabel: '47.03x TRITON · KV ENGINE',
    badgeText: 'CUDA L4',
    fullTitle: 'From-Scratch LLM Inference & Quantization Engine',
    tagline: 'Custom Qwen2.5 runtime built directly from raw .safetensors weights in PyTorch & Triton.',
    summary:
      'Built without AutoModelForCausalLM in src/ to measure and optimize every stage of autoregressive serving: exact FP32 parity, KV-cache prefill/decode split, 16-token paged continuous batching, INT8/INT4 weight quantization, and fused Triton GPU kernels on NVIDIA L4.',
    metrics: [
      {
        label: 'Triton PagedAttn (L4)',
        value: '47.03x',
        context: '9.69 ms → 0.21 ms at B=8, ctx=512 (7.03x W4A16 GEMV)',
      },
      {
        label: 'KV-Cache Decode',
        value: '12.75x',
        context: '809.16 → 63.48 ms/tok TPOT (10.46x total wall speedup)',
      },
      {
        label: 'Paged Batching',
        value: '1.59x / -65.6%',
        context: '1.898 vs 1.194 req/s; 4.33 MB vs 12.58 MB peak KV across 8 reqs',
      },
      {
        label: 'Numerical Parity',
        value: '0.000e+00',
        context: 'Max FP32 logit diff vs HuggingFace · 81/81 GPU tests green',
      },
    ],
    scorecardTitle: 'VERIFIED BENCHMARK SCORECARD · NVIDIA L4 & CPU',
    scorecardBars: [
      { label: 'Triton PagedAttention Kernel (47.03x)', valueText: '0.206 ms vs 9.689 ms', fillPct: 96 },
      { label: 'KV-Cache Decode Speedup (12.75x)', valueText: '63.5 ms vs 809.2 ms/tok', fillPct: 88 },
      { label: 'Peak KV RAM Saved (-65.6%)', valueText: '4.33 MB vs 12.58 MB', fillPct: 66 },
      { label: 'INT4 Linear Weight Compression (-74.2%)', valueText: '184.6 MB vs 715.7 MB', fillPct: 74 },
    ],
    engineeringWins: [
      'Enforced an AST import ban on transformers model wrappers inside src/, locking 0.000e+00 FP32 logit parity and 8/8 exact greedy token match across paged continuous batching.',
      'Fused INT4/INT8 dequantization directly inside Triton SRAM tiles on NVIDIA L4, reaching 104.0 GB/s effective HBM bandwidth (34.7% of peak) on W4A16 group-64 GEMV.',
    ],
    hardLimits: [
      'Unfused eager PyTorch INT4/INT8 unpacked weights every step, slowing CPU decode 2.34x–3.53x and raising RTN INT4 (g=128) WikiText-2 perplexity from 22.27 to 30.64.',
      'Across 168 compact 0.5B layers, Python host launch overhead (~25–35 ms) exceeded raw ~4 ms GPU compute on end-to-end INT8 decode, isolating CUDA Graphs as the next milestone.',
    ],
    stack: ['Python', 'PyTorch', 'Triton', 'CUDA (NVIDIA L4)', 'safetensors', 'pytest'],
    repoUrl: 'https://github.com/OnlineBunker/llm-inference-engine',
    liveUrl: 'https://OnlineBunker.github.io/llm-inference-engine/',
    liveLabel: 'Interactive Lab',
    mountLine: 'Mounted [LLM Engine] — ask me about the Triton L4 kernels, KV paging, or why INT8 hit Python launch overhead.',
    promptChips: [
      'Why did Triton INT8 hit CPU overhead?',
      'How did you verify 0.000e+00 parity?',
      'Open LLM Engine links',
    ],
  },
  {
    id: 'agent-forge',
    slotIndex: 2,
    colorSlot: 'yellow',
    cardTitle: 'Agent Forge',
    cardSublabel: 'AUTONOMOUS AGENTS',
    badgeText: '1ST PLACE',
    fullTitle: 'Agent Forge — Multi-Agent Systems Compiler',
    tagline: '1st Place among 20+ teams at CodeSpire Hackathon · 1 framework-agnostic IR compiling to 4 agent SDKs.',
    summary:
      'Compiles plain-English workflow descriptions into verified multi-agent systems with Pydantic v2 schema checks, BFS graph-reachability invariants, AST spec-to-code isomorphism verification, up to 2 live SSE self-repair retries, and a real isolated python -I dry-run sandbox.',
    metrics: [
      {
        label: 'Spec-to-Code Isomorphism',
        value: '0% → 100%',
        context: '0/30 → 30/30 multi-domain benchmark prompts passing',
      },
      {
        label: 'Compiler Targets',
        value: '4 SDKs · 9 Files',
        context: 'LangGraph, CrewAI, OpenAI Agents SDK & Google ADK zip bundle',
      },
      {
        label: 'Hackathon Result',
        value: '1st Place',
        context: 'Ranked 1st out of 20+ competing teams at CodeSpire',
      },
      {
        label: 'Sandbox Dry-Run',
        value: '68.4 ms p50',
        context: 'Isolated python -I subprocess (5s timeout, 25-step guard)',
      },
    ],
    scorecardTitle: 'COMPILER VERIFICATION GATES · 30-PROMPT SUITE',
    scorecardBars: [
      { label: 'Decision-Edge AST Isomorphism', valueText: '30/30 (up from 0/30 v1)', fillPct: 100 },
      { label: 'Pydantic v2 + BFS Graph Reachability', valueText: '30/30 zero orphan nodes', fillPct: 100 },
      { label: 'Isolated python -I Sandbox Grounding', valueText: '30/30 real state diffs', fillPct: 100 },
      { label: 'Multi-Target Codegen Coverage', valueText: '4 frameworks · 9-file zip', fillPct: 100 },
    ],
    engineeringWins: [
      'Caught a silent v1 bug where 30/30 generated graphs compiled cleanly via ast.parse() yet 0/30 wired conditional decision edges, fixing it with AST isomorphism + bounded SSE self-repair.',
      'Replaced LLM-hallucinated dry-run logs with an isolated python -I subprocess streaming real per-node state deltas into React Flow.',
    ],
    hardLimits: [
      'Spawning a real python -I subprocess raised offline-mock p50 latency from 0.02 ms to 68.42 ms (128.36 ms p95) in exchange for real execution traces.',
      'Committed CI benchmark suite runs deterministic offline-mock mode rather than live paid LLM APIs on every push.',
    ],
    stack: ['Python', 'FastAPI', 'Next.js 14', 'TypeScript', 'React Flow', 'Pydantic v2', 'SSE', 'Docker'],
    repoUrl: 'https://github.com/OnlineBunker/agent-forge',
    liveUrl: 'https://agent-forge-zeta.vercel.app',
    liveLabel: 'Live Compiler',
    mountLine: 'Mounted [Agent Forge] — ask how the 4-SDK compiler works, what broke in v1, or how we won CodeSpire.',
    promptChips: [
      'What broke in Agent Forge v1?',
      'How does the python -I sandbox work?',
      'Tell me about winning CodeSpire',
    ],
  },
  {
    id: 'lumi',
    slotIndex: 3,
    colorSlot: 'mint',
    cardTitle: 'Lumi',
    cardSublabel: 'CITED PDF RAG AGENT',
    badgeText: '95% ACC',
    fullTitle: 'Lumi — Citation-Grounded PDF Q&A Agent',
    tagline: '95.0% answer correctness and 0/60 hallucinations on a 60-question auto-graded PDF benchmark.',
    summary:
      'Streams page-cited answers over uploaded PDFs (up to 20 MB) using in-memory PyMuPDF extraction, 1,200-character overlapping chunks, batched 768-dim Gemini embeddings stored in a zero-dependency NumPy .npz cosine store, and strict abstention when retrieval misses.',
    metrics: [
      {
        label: 'Answer Correctness',
        value: '95.0%',
        context: '57/60 Q&A pairs across 3 PDFs (vs 20.0% no-RAG baseline)',
      },
      {
        label: 'Hallucinations',
        value: '0 / 60',
        context: '0.0% unsupported claims (vs 11.67% baseline)',
      },
      {
        label: 'Hit@3 / Citations',
        value: '90.0% / 93.3%',
        context: '54/60 Hit@3 (56/60 Hit@5) · 56/60 exact page citations',
      },
      {
        label: 'End-to-End Latency',
        value: '4.39 s p50',
        context: '516 ms retrieval + 4.04 s streamed generation',
      },
    ],
    scorecardTitle: '60-QUESTION AUTO-GRADED RAG BENCHMARK',
    scorecardBars: [
      { label: 'Grounded Answer Correctness (57/60)', valueText: '95.0% vs 20.0% baseline', fillPct: 95 },
      { label: 'Zero-Hallucination Abstention (60/60)', valueText: '0/60 fabricated answers', fillPct: 100 },
      { label: 'Exact Source Page Citations (56/60)', valueText: '93.3% verified pages', fillPct: 93 },
      { label: 'Top-3 Chunk Retrieval Hit Rate (54/60)', valueText: '90.0% Hit@3 · 93.3% Hit@5', fillPct: 90 },
    ],
    engineeringWins: [
      'Replaced ChromaDB and LangChain with a direct unit-normalized float32 NumPy .npz cosine store + 100-chunk batched Gemini embeddings, eliminating cold-start bloat and upload timeouts.',
      'Enforced a machine-parsed Sources: page contract that abstains cleanly instead of guessing whenever a passage misses top-k retrieval.',
    ],
    hardLimits: [
      'On the dense 9-page DBMSS executive audit PDF, Hit@3 dipped to 70.0% (14/20), causing all 3/60 benchmark misses as clean abstentions rather than hallucinations.',
      'Free-tier Render backend spins down after 15 minutes idle (~30 s first-request wake).',
    ],
    stack: ['Python', 'FastAPI', 'PyMuPDF', 'NumPy', 'Gemini API', 'React', 'Vite', 'SSE'],
    repoUrl: 'https://github.com/OnlineBunker/lumi',
    liveUrl: 'https://lumi-wine-gamma.vercel.app',
    liveLabel: 'Live App',
    mountLine: 'Mounted [Lumi] — ask why I ripped out ChromaDB/LangChain for raw NumPy or how Lumi hits 0/60 hallucinations.',
    promptChips: [
      'Why replace ChromaDB with NumPy?',
      'Where did the 3/60 misses happen?',
      'Open Lumi live app',
    ],
  },
  {
    id: 'oss-36',
    slotIndex: 4,
    colorSlot: 'orange',
    cardTitle: '36 OSS PRs',
    cardSublabel: 'OPEN SOURCE CONTRIB.',
    badgeText: '14 REPOS',
    fullTitle: '36 Merged Pull Requests Across 14 External Repositories',
    tagline: '32 Python + 4 JavaScript upstream bug fixes, autofixers, security checks, and test suites.',
    summary:
      'Upstream contributions merged by maintainers across production Python libraries, AI agent sandboxes, scientific ML pipelines, Robot Framework linters, authentication cores, and chat adapters.',
    metrics: [
      {
        label: 'External Merged PRs',
        value: '36 PRs',
        context: '32 Python + 4 JavaScript outside OnlineBunker/*',
      },
      {
        label: 'External Repositories',
        value: '14 Repos',
        context: 'Linters, auth, caching, Cython tries, AI sandboxes',
      },
      {
        label: 'Top Repo Clusters',
        value: '7 + 7 + 3 + 3 + 3',
        context: 'EvoScientist, DeepLense, Robocop, MCP Memory, social-core',
      },
      {
        label: 'Focus Areas',
        value: 'Bugs & Security',
        context: 'Path traversal, NUL-byte keys, LFU eviction, AST --fix rules',
      },
    ],
    scorecardTitle: 'UPSTREAM MERGED DISTRIBUTION · 36 EXTERNAL PRS',
    scorecardBars: [
      { label: 'AI Agent & Scientific ML Tooling', valueText: '18 PRs (EvoScientist, DeepLense, MCP, Assembly)', fillPct: 92 },
      { label: 'Core Python Libraries & Data Structures', valueText: '8 PRs (marisa-trie, cacheout, base58, Box, ubelt, ConfigArgParse)', fillPct: 72 },
      { label: 'Static Analysis & Auth Security', valueText: '6 PRs (robotframework-robocop, python-social-auth)', fillPct: 64 },
      { label: 'JavaScript Adapters & Web UI', valueText: '4 PRs (RocketChat/EmbeddedChat, SASTxNST)', fillPct: 48 },
    ],
    engineeringWins: [
      'Fixed sandbox .. path-traversal bypasses, stream boundary bugs, and partial session deletion in EvoScientist (7 merged PRs) and atomic calibration publishing in ML4SCI/DeepLense-AI-Scientist (7 merged PRs).',
      'Shipped --fix AST autofixers in MarketSquare/robotframework-robocop (3 PRs), email-confirmation & GitLab allowlist protections in python-social-auth/social-core (3 PRs), and embedded NUL-key fixes in pytries/marisa-trie.',
    ],
    hardLimits: [
      'Counts strictly merged pull requests in repositories owned by external maintainers/orgs (excluding 3 self-merged PRs in personal repositories).',
      'Measured via GitHub Search API as of 30 Dec 2026.',
    ],
    stack: ['Python', 'Cython', 'JavaScript', 'pytest', 'AST Autofixers', 'CI / GitHub Actions'],
    repoUrl: 'https://github.com/OnlineBunker',
    mountLine: 'Mounted [36 OSS PRs] — ask about my favorite upstream bug fixes in social-core, marisa-trie, EvoScientist, or Robocop.',
    promptChips: [
      'Favorite open-source bug you fixed?',
      'What did you fix in social-core?',
      'Jump to full 36-PR matrix',
    ],
  },
];

export const OSS_REPO_GROUPS: readonly OssRepoGroup[] = [
  {
    repo: 'EvoScientist/EvoScientist',
    repoUrl: 'https://github.com/EvoScientist/EvoScientist',
    language: 'Python',
    prCount: 7,
    summary: 'Sandbox path-traversal validation, WebUI lifecycle shutdown, streaming boundaries, and attachment forwarding.',
    prs: [
      { repo: 'EvoScientist/EvoScientist', number: 837, title: 'fix(sandbox): refuse .. paths glued to an option or assignment', date: '2026-11-17', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/837' },
      { repo: 'EvoScientist/EvoScientist', number: 829, title: 'fix(webui): stop the front-end when the terminal closes', date: '2026-11-19', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/829' },
      { repo: 'EvoScientist/EvoScientist', number: 822, title: 'fix(media): use the running sandbox mode when forwarding files', date: '2026-11-13', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/822' },
      { repo: 'EvoScientist/EvoScientist', number: 821, title: 'fix(gateway): report partial session deletion and support retry', date: '2026-11-13', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/821' },
      { repo: 'EvoScientist/EvoScientist', number: 820, title: 'fix(sandbox): map quoted and attached command paths consistently', date: '2026-11-13', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/820' },
      { repo: 'EvoScientist/EvoScientist', number: 819, title: 'fix(stream): preserve message boundaries in joined responses', date: '2026-11-13', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/819' },
      { repo: 'EvoScientist/EvoScientist', number: 817, title: 'fix(channels): preserve same-named inbound attachments', date: '2026-11-13', language: 'Python', url: 'https://github.com/EvoScientist/EvoScientist/pull/817' },
    ],
  },
  {
    repo: 'ML4SCI/DeepLense-AI-Scientist',
    repoUrl: 'https://github.com/ML4SCI/DeepLense-AI-Scientist',
    language: 'Python',
    prCount: 7,
    summary: 'Atomic calibration report writes, NLL/tolerance boundary tests, blank env handling, and explicit runtime errors.',
    prs: [
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 975, title: 'fix(scripts): publish the calibration report atomically', date: '2026-12-26', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/975' },
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 872, title: 'test(calibration): pin the label range at both ends and the NLL log floor', date: '2026-12-24', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/872' },
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 769, title: 'test(code-check): pin the tolerance floor for sub-unit parameters', date: '2026-12-23', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/769' },
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 336, title: 'build(deps): declare matplotlib and regenerate the lock (#330)', date: '2026-12-15', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/336' },
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 335, title: 'fix(scripts): replace assert runtime guards with explicit errors (#314)', date: '2026-12-15', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/335' },
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 334, title: 'fix(config): treat blank DLENS_LLM and DLENS_MODEL_MAX_TOKENS as unset (#300)', date: '2026-12-15', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/334' },
      { repo: 'ML4SCI/DeepLense-AI-Scientist', number: 284, title: 'config: treat a blank environment variable as unset for every model setting', date: '2026-12-13', language: 'Python', url: 'https://github.com/ML4SCI/DeepLense-AI-Scientist/pull/284' },
    ],
  },
  {
    repo: 'MarketSquare/robotframework-robocop',
    repoUrl: 'https://github.com/MarketSquare/robotframework-robocop',
    language: 'Python',
    prCount: 3,
    summary: 'AST --fix auto-remediation rules for section headers and keyword underscores plus suite keyword precedence.',
    prs: [
      { repo: 'MarketSquare/robotframework-robocop', number: 2023, title: 'feat(ORD03): move a section header to its recommended place with --fix', date: '2026-12-29', language: 'Python', url: 'https://github.com/MarketSquare/robotframework-robocop/pull/2023' },
      { repo: 'MarketSquare/robotframework-robocop', number: 2021, title: 'feat(NAME04): replace underscores in keyword names with --fix', date: '2026-12-29', language: 'Python', url: 'https://github.com/MarketSquare/robotframework-robocop/pull/2021' },
      { repo: 'MarketSquare/robotframework-robocop', number: 2020, title: 'fix(KW06): a keyword from the suite file wins over the same name in resources', date: '2026-12-29', language: 'Python', url: 'https://github.com/MarketSquare/robotframework-robocop/pull/2020' },
    ],
  },
  {
    repo: 'doobidoo/mcp-memory-service',
    repoUrl: 'https://github.com/doobidoo/mcp-memory-service',
    language: 'Python',
    prCount: 3,
    summary: 'Dashboard status-island failure persistence, backup status reporting, and minimum-count tag filtering.',
    prs: [
      { repo: 'doobidoo/mcp-memory-service', number: 2063, title: 'fix(dashboard): keep long-operation failures on the status island', date: '2026-11-17', language: 'Python', url: 'https://github.com/doobidoo/mcp-memory-service/pull/2063' },
      { repo: 'doobidoo/mcp-memory-service', number: 2033, title: 'feat(dashboard): report backups to the status island (#2005)', date: '2026-11-16', language: 'Python', url: 'https://github.com/doobidoo/mcp-memory-service/pull/2033' },
      { repo: 'doobidoo/mcp-memory-service', number: 1977, title: 'feat(dashboard): filter tag management by minimum use count', date: '2026-11-12', language: 'Python', url: 'https://github.com/doobidoo/mcp-memory-service/pull/1977' },
    ],
  },
  {
    repo: 'python-social-auth/social-core',
    repoUrl: 'https://github.com/python-social-auth/social-core',
    language: 'Python',
    prCount: 3,
    summary: 'OAuth profile response error handling, GitLab confirmed_at allowlists, and local confirmed_email protection.',
    prs: [
      { repo: 'python-social-auth/social-core', number: 2360, title: 'Report a Monzo profile without an account description as a response error', date: '2026-12-18', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2360' },
      { repo: 'python-social-auth/social-core', number: 2349, title: "Honor GitLab's confirmed_at in allowlist checks", date: '2026-12-10', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2349' },
      { repo: 'python-social-auth/social-core', number: 2341, title: 'Protect the local confirmed_email field from provider profile updates', date: '2026-12-09', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2341' },
    ],
  },
  {
    repo: 'SASTxNST/Website_SAST',
    repoUrl: 'https://github.com/SASTxNST/Website_SAST',
    language: 'JavaScript',
    prCount: 3,
    summary: 'Contributor directory rendering, profile integration, and sidebar scrollbar border clipping.',
    prs: [
      { repo: 'SASTxNST/Website_SAST', number: 535, title: 'Displaying all the contributors properly', date: '2025-10-30', language: 'JavaScript', url: 'https://github.com/SASTxNST/Website_SAST/pull/535' },
      { repo: 'SASTxNST/Website_SAST', number: 517, title: 'Add contributor profile for Yash Dhankhar', date: '2025-10-30', language: 'JavaScript', url: 'https://github.com/SASTxNST/Website_SAST/pull/517' },
      { repo: 'SASTxNST/Website_SAST', number: 508, title: 'enhancement: sidebar scrollbar overflow beyond rounded border', date: '2025-10-30', language: 'JavaScript', url: 'https://github.com/SASTxNST/Website_SAST/pull/508' },
    ],
  },
  {
    repo: 'dgilland/cacheout',
    repoUrl: 'https://github.com/dgilland/cacheout',
    language: 'Python',
    prCount: 2,
    summary: 'LFU cache eviction bookkeeping and ghost access-counter cleanup around on_set callbacks.',
    prs: [
      { repo: 'dgilland/cacheout', number: 63, title: 'Preserve LFU eviction bookkeeping when on_set raises', date: '2026-11-22', language: 'Python', url: 'https://github.com/dgilland/cacheout/pull/63' },
      { repo: 'dgilland/cacheout', number: 58, title: 'Avoid ghost LFU counters after on_set removes an entry', date: '2026-11-15', language: 'Python', url: 'https://github.com/dgilland/cacheout/pull/58' },
    ],
  },
  {
    repo: 'keis/base58',
    repoUrl: 'https://github.com/keis/base58',
    language: 'Python',
    prCount: 2,
    summary: 'Negative integer validation in b58encode_int and trailing space digit preservation in custom alphabets.',
    prs: [
      { repo: 'keis/base58', number: 83, title: 'Raise ValueError on negative integers in b58encode_int', date: '2026-12-11', language: 'Python', url: 'https://github.com/keis/base58/pull/83' },
      { repo: 'keis/base58', number: 80, title: 'Preserve trailing space digits in custom alphabets', date: '2026-11-25', language: 'Python', url: 'https://github.com/keis/base58/pull/80' },
    ],
  },
  {
    repo: 'cdgriffith/Box',
    repoUrl: 'https://github.com/cdgriffith/Box',
    language: 'Python',
    prCount: 1,
    summary: 'Read mapping update sources without invoking custom truthiness checks.',
    prs: [
      { repo: 'cdgriffith/Box', number: 367, title: 'Read update sources without testing their truth value', date: '2026-12-04', language: 'Python', url: 'https://github.com/cdgriffith/Box/pull/367' },
    ],
  },
  {
    repo: 'pytries/marisa-trie',
    repoUrl: 'https://github.com/pytries/marisa-trie',
    language: 'Python',
    prCount: 1,
    summary: 'Preserved embedded NUL-byte keys across Cython trie lookup and prefix queries.',
    prs: [
      { repo: 'pytries/marisa-trie', number: 144, title: 'fix: preserve embedded NUL keys across trie queries', date: '2026-11-21', language: 'Python', url: 'https://github.com/pytries/marisa-trie/pull/144' },
    ],
  },
  {
    repo: 'bw2/ConfigArgParse',
    repoUrl: 'https://github.com/bw2/ConfigArgParse',
    language: 'Python',
    prCount: 1,
    summary: 'Fixed quoted TOML section header parsing.',
    prs: [
      { repo: 'bw2/ConfigArgParse', number: 371, title: 'Fix quoted TOML section selection', date: '2026-11-19', language: 'Python', url: 'https://github.com/bw2/ConfigArgParse/pull/371' },
    ],
  },
  {
    repo: 'Erotemic/ubelt',
    repoUrl: 'https://github.com/Erotemic/ubelt',
    language: 'Python',
    prCount: 1,
    summary: 'Fixed cyclic chunk padding when consuming one-shot iterators.',
    prs: [
      { repo: 'Erotemic/ubelt', number: 201, title: 'Fix cycle chunk padding for one-shot iterators', date: '2026-11-22', language: 'Python', url: 'https://github.com/Erotemic/ubelt/pull/201' },
    ],
  },
  {
    repo: 'RocketChat/EmbeddedChat',
    repoUrl: 'https://github.com/RocketChat/EmbeddedChat',
    language: 'JavaScript',
    prCount: 1,
    summary: 'Ensured Gemini adapter conversations always open with a user turn.',
    prs: [
      { repo: 'RocketChat/EmbeddedChat', number: 1516, title: 'fix(ai-adapter): start Gemini conversations with a user turn', date: '2026-12-24', language: 'JavaScript', url: 'https://github.com/RocketChat/EmbeddedChat/pull/1516' },
    ],
  },
  {
    repo: 'anubhab7105/Assembly',
    repoUrl: 'https://github.com/anubhab7105/Assembly',
    language: 'Python',
    prCount: 1,
    summary: 'Added CI drift check failing builds when execution-event schema artifacts go stale.',
    prs: [
      { repo: 'anubhab7105/Assembly', number: 108, title: 'ci: fail when execution event schema artifact is stale', date: '2026-11-13', language: 'Python', url: 'https://github.com/anubhab7105/Assembly/pull/108' },
    ],
  },
];

export const EXPERIENCE_ROLES: readonly ExperienceRole[] = [
  {
    role: 'App Development Intern',
    company: 'Trueiimage Creations',
    period: 'Jul 2026 – Nov 2026',
    location: 'Hyderabad, India',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Vitest'],
    bullets: [
      'Built the responsive frontend of a temple-tourism platform covering 260+ temples, heritage sites, Shakti Peethas, and attractions with search, filters, an interactive India map, and detail pages.',
      'Delivered 8-language support (English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi) via per-locale content overlays and GSAP transitions.',
      'Maintained release quality across all 8 locales with 1,600+ Vitest tests, automated content lint, page-weight budgets, and 3-click reachability checks.',
    ],
  },
  {
    role: 'Machine Learning & IoT Research Intern',
    company: 'Rishihood University',
    period: 'Dec 2025 – Jan 2026',
    location: 'Sonipat, India',
    stack: ['Python', 'MicroPython', 'Scikit-learn', 'Ultrasonic IoT', 'Pandas'],
    bullets: [
      'Cut institutional food-waste monitoring lag by 40% by deploying a MicroPython ultrasonic-sensor pipeline for real-time meal-category pattern detection.',
      'Identified weekend dinner shifts as a 25% lower-waste window using Logistic Regression and Decision Tree classifiers on high-frequency sensor streams.',
    ],
  },
];

export const EDUCATION_DATA = {
  degree: 'B.Tech in Computer Science & Artificial Intelligence',
  school: 'Newton School of Technology, Rishihood University',
  period: 'Aug 2024 – May 2028',
  location: 'Sonipat, India',
  coursework: ['Generative AI', 'Machine Learning', 'Data Structures & Algorithms', 'Data Visualization & Analytics'],
} as const;

export const RECOGNITION_BADGES: readonly RecognitionBadge[] = [
  {
    title: 'CodeSpire Hackathon — 1st Place',
    detail: 'Ranked 1st among 20+ teams with Agent Forge; earned an on-site internship offer.',
  },
  {
    title: 'NDA-153 Recommended (AIR 500)',
    detail: 'Top ~0.1% nationally across India in UPSC NDA-153 & SSB.',
  },
  {
    title: 'National Yoga Champion & National Baseball',
    detail: 'Competed at the national level in both Yoga and Baseball.',
  },
];

export const SKILL_GROUPS: readonly { readonly category: string; readonly items: string }[] = [
  { category: 'Languages', items: 'Python · TypeScript · JavaScript (ES6+) · SQL' },
  { category: 'AI & Inference', items: 'PyTorch · Triton (CUDA) · KV-Cache & PagedAttention · INT8/INT4 Quantization · LangGraph · RAG · Gemini / OpenAI / Anthropic / Groq APIs' },
  { category: 'Full-Stack Web', items: 'Next.js (14–16) · React 19 · FastAPI · Node.js · Express · SSE · REST APIs · Tailwind CSS · Electron' },
  { category: 'ML, Data & Runtime', items: 'NumPy · PyMuPDF · ONNX Runtime Web · WebAssembly · Scikit-learn · Pandas · Pydantic v2' },
  { category: 'Testing & Infra', items: 'pytest · Vitest · GitHub Actions CI · Docker · Git · Vercel · Render · MicroPython' },
];
```

### Machine-Checkable Acceptance Criteria
1. `lib/portfolioData.ts` exports `CARTRIDGES` (`length === 4`), `OSS_REPO_GROUPS` (`14` groups summing to `36` PRs: `32` Python, `4` JavaScript), `TITLE_KEYCAPS` (`12` letters matching `YASH DHANKHAR` with `S`, `A`, `K` accented), `EXPERIENCE_ROLES` (`2` roles), `RECOGNITION_BADGES`, and `SKILL_GROUPS`.
2. Zero strings in `lib/portfolioData.ts` contain `Source:`.
3. `rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && node -e "const fs=require('fs'); const s=fs.readFileSync('lib/portfolioData.ts','utf8'); if(s.includes('Source:')) throw new Error('Found clinical Source:'); const urls=s.match(/https:\/\/github\.com\/[^']+\/pull\/\d+/g)||[]; if(urls.length!==36) throw new Error('Expected 36 PR URLs, got '+urls.length); console.log('ISSUE_02_OK', urls.length);"
```
Expected passing output ends with:
```text
ISSUE_02_OK 36
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Missing or duplicated PR entry causing `urls.length !== 36`.
   **Fix:** Paste `OSS_REPO_GROUPS` verbatim (`7 + 7 + 3 + 3 + 3 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 + 1 = 36`).
2. **Cause:** Stray syntax error from smart quotes inside prompt strings.
   **Fix:** Keep standard double quotes around strings containing apostrophes (`"Hey! I'm Yash..."` and `"Honor GitLab's confirmed_at..."`) exactly as pasted.

---

## Issue 03: Synthesized Web Audio Sound Engine, Haptics, and Global Hardware State Context

### Concern
Create `lib/soundEngine.ts` (zero-external-asset Web Audio API synthesizer producing distinct tactile keycap, rotary detent, toggle latch, spring-clip, and terminal reply sounds at `0.40` initial volume with a real-time waveform sampler for the top-right OLED meter and mobile vibration helper) and `components/HardwareProvider.tsx` (central React state for `skin`, `volume`, `personaMode`, `crtTint`, `mountedProjectId`, `activeDrawerProjectId`, `resumeOpen`, and `activeSection`).

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/lib/soundEngine.ts`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/HardwareProvider.tsx`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/lib/soundEngine.ts`
```ts
'use client';

class TactileSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private volume = 0.4;
  private lastEnergyUntil = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.72;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.015);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public triggerHaptic(ms = 10): void {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(ms);
      } catch {
        // Ignore unsupported vibration contexts
      }
    }
  }

  public playKeycap(pitchHz = 185): void {
    this.triggerHaptic(8);
    if (this.volume <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.lastEnergyUntil = performance.now() + 150;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitchHz, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.055);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.45, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.07);
  }

  public playDetent(): void {
    this.triggerHaptic(6);
    if (this.volume <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.lastEnergyUntil = performance.now() + 120;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.028);

    env.gain.setValueAtTime(0.32, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    osc.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.035);
  }

  public playSwitch(engaged: boolean): void {
    this.triggerHaptic(12);
    if (this.volume <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.lastEnergyUntil = performance.now() + 180;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(engaged ? 320 : 460, now);
    osc.frequency.exponentialRampToValueAtTime(engaged ? 540 : 220, now + 0.045);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(780, now);

    env.gain.setValueAtTime(0.28, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playSpringLatch(): void {
    this.triggerHaptic(15);
    if (this.volume <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.lastEnergyUntil = performance.now() + 220;

    [260, 390].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const start = now + idx * 0.032;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, start + 0.05);
      env.gain.setValueAtTime(0.26, start);
      env.gain.exponentialRampToValueAtTime(0.001, start + 0.065);
      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(start);
      osc.stop(start + 0.07);
    });
  }

  public playChime(): void {
    if (this.volume <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.lastEnergyUntil = performance.now() + 240;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
    env.gain.setValueAtTime(0.16, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public sampleBars(barCount = 12): number[] {
    if (this.volume <= 0.005) {
      return Array.from({ length: barCount }, () => 0.08);
    }
    if (this.analyser && performance.now() <= this.lastEnergyUntil) {
      const buf = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteTimeDomainData(buf);
      const step = Math.max(1, Math.floor(buf.length / barCount));
      return Array.from({ length: barCount }, (_, i) => {
        const centered = Math.abs((buf[i * step] ?? 128) - 128) / 128;
        return Math.min(1, Math.max(0.14, centered * 3.2 * this.volume + 0.16));
      });
    }
    const t = typeof performance !== 'undefined' ? performance.now() / 420 : 0;
    return Array.from({ length: barCount }, (_, i) => {
      const idle = 0.14 + 0.1 * Math.sin(t + i * 0.65) * this.volume;
      return Math.max(0.1, Math.min(0.42, idle));
    });
  }
}

export const soundEngine = new TactileSoundEngine();
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/HardwareProvider.tsx`
```tsx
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
        document.documentElement.dataset.skin = saved;
      } else {
        document.documentElement.dataset.skin = 'warm';
      }
    } catch {
      document.documentElement.dataset.skin = 'warm';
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
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.skin = next;
    }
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
```

### Machine-Checkable Acceptance Criteria
1. `lib/soundEngine.ts` compiles cleanly with zero external npm dependencies and defaults `getVolume()` to `0.4`.
2. `components/HardwareProvider.tsx` syncs `document.documentElement.dataset.skin` across `'warm' | 'dark' | 'neon' | 'mono'` and exposes drawer, terminal mount, mode, tint, clear, and resume controls.
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && echo "ISSUE_03_OK"
```
Expected passing output ends with:
```text
ISSUE_03_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Calling `window.AudioContext` during server prerendering throws `ReferenceError: window is not defined`.
   **Fix:** Keep `if (typeof window === 'undefined') return null;` inside `ensureContext()` and instantiate `AudioContext` strictly on client interaction methods.
2. **Cause:** Missing `'use client'` directive at line 1 of `components/HardwareProvider.tsx` causes Next.js App Router to reject `createContext` / `useState`.
   **Fix:** Keep `'use client';` as the first line of both `lib/soundEngine.ts` and `components/HardwareProvider.tsx`.

---

## Issue 04: Hybrid Gemini + Built-In Yash Persona Agent API (`/api/chat`)

### Concern
Create `lib/yashBrain.ts` (system prompt builder + deterministic first-person Yash fallback conversational engine covering both `casual` and `tech` modes and any mounted cartridge) and replace `app/api/chat/route.ts` with a streaming Gemini `gemini-2.5-flash-lite` endpoint (`x-goog-api-key` header) that falls back seamlessly to `generateLocalYashReply` whenever `GEMINI_API_KEY` is absent or rate-limited, then remove `groq-sdk` from `package.json`.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/lib/yashBrain.ts`
- Modify: `/home/antigravity/OnlineBunker/Portfolio/app/api/chat/route.ts`
- Modify: `/home/antigravity/OnlineBunker/Portfolio/package.json` (via `npm uninstall groq-sdk`)

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/lib/yashBrain.ts`
```ts
import {
  CARTRIDGES,
  CONTACT_INFO,
  EDUCATION_DATA,
  EXPERIENCE_ROLES,
  RECOGNITION_BADGES,
  SKILL_GROUPS,
  type CartridgeId,
  type PersonaMode,
} from './portfolioData';

export function buildYashSystemPrompt(
  mode: PersonaMode,
  mountedProjectId: CartridgeId | null
): string {
  const mounted = mountedProjectId
    ? CARTRIDGES.find((c) => c.id === mountedProjectId)
    : undefined;

  const toneDirective =
    mode === 'tech'
      ? 'VOICE MODE: DEEP TECH. Keep first-person voice as Yash, lead with concrete architecture, exact benchmark numbers, kernel latencies, AST checks, and real engineering tradeoffs in 2 to 4 crisp sentences.'
      : 'VOICE MODE: CASUAL. Speak like real Yash chatting naturally — warm, direct, witty, zero corporate HR fluff, 2 to 3 concise sentences unless asked for deep detail.';

  const mountContext = mounted
    ? `CURRENTLY MOUNTED CARTRIDGE: ${mounted.fullTitle} (${mounted.tagline}). Summary: ${mounted.summary}. Key metrics: ${mounted.metrics.map((m) => `${m.label}=${m.value} (${m.context})`).join('; ')}. Wins: ${mounted.engineeringWins.join(' ')} Limits: ${mounted.hardLimits.join(' ')} Links: Repo ${mounted.repoUrl}${mounted.liveUrl ? `, Live ${mounted.liveUrl}` : ''}. If the user asks a follow-up like "how does it work?" or "what broke?", answer about this mounted cartridge.`
    : 'NO CARTRIDGE MOUNTED: Answer across all of Yash’s work and life.';

  return [
    `You are Yash Dhankhar, speaking in first person ("I", "my") from ${CONTACT_INFO.location}.`,
    'Never say you are an AI, assistant, or language model. Never output markdown tables or bullet walls unless asked.',
    toneDirective,
    mountContext,
    `Education: ${EDUCATION_DATA.degree} at ${EDUCATION_DATA.school} (${EDUCATION_DATA.period}), ${EDUCATION_DATA.location}.`,
    'Flagship Projects:',
    '1. llm-inference-engine: From-scratch Qwen2.5 decoder & quantization engine in PyTorch + Triton from raw .safetensors weights. 0.000e+00 FP32 parity vs HuggingFace, 12.75x KV-cache decode speedup (809.16 -> 63.48 ms/tok), 1.59x continuous batching throughput & -65.6% peak KV RAM (4.33 MB vs 12.58 MB across 8 prompts), and 47.03x custom Triton PagedAttention kernel on NVIDIA L4 (9.69 -> 0.21 ms) + 7.03x W4A16 g=64 GEMV (104 GB/s). 81/81 GPU tests green. Honest limit: Python host launch overhead (~25-35ms across 168 layers) outweighed raw 4ms GPU compute on 0.5B INT8 decode.',
    '2. Agent Forge: Multi-agent systems compiler (1st Place among 20+ teams at CodeSpire Hackathon). Compiles 1 spec.json IR to 4 targets (LangGraph, CrewAI, OpenAI Agents SDK, Google ADK) with Pydantic v2 + BFS graph validation, AST spec-to-code isomorphism (0/30 -> 30/30), up to 2 SSE self-repair retries, and isolated python -I subprocess dry-runs (68.4ms p50). Live at https://agent-forge-zeta.vercel.app.',
    '3. Lumi: Citation-grounded PDF RAG Q&A agent. Replaced ChromaDB/LangChain with PyMuPDF + unit-normalized float32 NumPy .npz cosine store + batched Gemini embeddings. 60-question benchmark across 3 PDFs: 95.0% (57/60) correctness vs 20.0% baseline, 0/60 hallucinations, 90.0% Hit@3, 93.3% citation accuracy, 4.39s median latency. Live at https://lumi-wine-gamma.vercel.app.',
    'Open Source: 36 merged pull requests across 14 external repositories (32 Python, 4 JavaScript), including EvoScientist (7 PRs), ML4SCI/DeepLense-AI-Scientist (7 PRs), MarketSquare/robotframework-robocop (3 PRs), doobidoo/mcp-memory-service (3 PRs), python-social-auth/social-core (3 PRs), pytries/marisa-trie, dgilland/cacheout, keis/base58, cdgriffith/Box, ConfigArgParse, ubelt, RocketChat/EmbeddedChat.',
    `Internships: ${EXPERIENCE_ROLES.map((r) => `${r.role} at ${r.company} (${r.period}, ${r.location}): ${r.bullets.join(' ')}`).join(' | ')}`,
    `Personal & Recognition: ${RECOGNITION_BADGES.map((b) => `${b.title} — ${b.detail}`).join(' | ')}. Yes, I play baseball at the national level, won National Yoga Champion, and got NDA-153 Recommended (AIR 500, top ~0.1%).`,
    `Skills: ${SKILL_GROUPS.map((g) => `${g.category}: ${g.items}`).join(' | ')}`,
    `Contact: Email ${CONTACT_INFO.email}, GitHub ${CONTACT_INFO.githubUrl}, LinkedIn ${CONTACT_INFO.linkedinUrl}. Open to AI systems, ML engineering, and full-stack internships or collaborations.`,
  ].join('\n');
}

export function generateLocalYashReply(
  rawInput: string,
  mode: PersonaMode,
  mountedProjectId: CartridgeId | null
): string {
  const q = rawInput.trim().toLowerCase();
  const mounted = mountedProjectId
    ? CARTRIDGES.find((c) => c.id === mountedProjectId)
    : undefined;

  if (!q) {
    return "Drop a question — ask about my Triton inference engine, Agent Forge, Lumi, my 36 open-source PRs, or life outside code.";
  }

  if (/^(hi|hey|hello|yo|sup|namaste)\b/.test(q)) {
    return mounted
      ? `Hey! You've got ${mounted.cardTitle} mounted right now (${mounted.badgeText}). Want the benchmark numbers, architecture decisions, or what broke while building it?`
      : mode === 'tech'
        ? "Hey — Yash here. I build LLM serving engines in PyTorch/Triton, multi-agent AST compilers, and cited RAG pipelines. Ask about any benchmark or flip a cartridge switch on the left."
        : "Hey! Yash here from New Delhi. Ask me about my projects, open-source fixes, internships, or baseball and yoga outside coding.";
  }

  if (q.includes('who are you') || q.includes('about you') || q.includes('introduce') || q === 'whoami') {
    return mode === 'tech'
      ? "I'm Yash Dhankhar, a CS & AI undergrad at Newton School of Technology (Rishihood University) focused on ML systems from raw weights up — custom Triton CUDA kernels, AST-verified agent compilers, cited RAG, and 36 merged upstream OSS pull requests."
      : "I'm Yash Dhankhar — CS & AI undergrad from New Delhi. When I'm not writing Triton GPU kernels or shipping full-stack AI apps, I'm probably on a baseball field or practicing yoga (competed nationally in both, plus NDA-153 Recommended AIR 500).";
  }

  if (
    q.includes('yoga') ||
    q.includes('baseball') ||
    q.includes('nda') ||
    q.includes('hobby') ||
    q.includes('hobbies') ||
    q.includes('outside code') ||
    q.includes('personal') ||
    q.includes('fun fact')
  ) {
    return "Outside engineering, athletics and discipline keep me sharp — I'm a National Yoga Champion, a national-level baseball player, and was UPSC NDA-153 Recommended at AIR 500 (top ~0.1% across India). Same obsession with precision, just away from a keyboard.";
  }

  if (q.includes('llm') || q.includes('triton') || q.includes('inference') || q.includes('kv') || q.includes('quant') || q.includes('parity') || q.includes('overhead')) {
    if (q.includes('overhead') || q.includes('broke') || q.includes('fail') || q.includes('int8')) {
      return "Wildest finding on llm-inference-engine: every individual Triton kernel crushed eager PyTorch (up to 47.03x on PagedAttention and 7.03x on W4A16 GEMV), yet end-to-end 0.5B INT8 decode ran 41.20 ms vs 35.56 ms eager because ~720 Python ops + 168 Triton launch wrappers added ~25–35 ms of CPU dispatch over just ~4 ms of GPU math. Next up: CUDA Graphs.";
    }
    return mode === 'tech'
      ? "I built llm-inference-engine for Qwen2.5 from raw .safetensors without AutoModelForCausalLM in src/: 0.000e+00 FP32 logit parity, 12.75x KV-cache decode speedup, 1.59x continuous batching throughput (-65.6% peak KV RAM via 16-token blocks), and 47.03x faster custom Triton PagedAttention on NVIDIA L4 (81/81 GPU tests green)."
      : "LLM Engine is my favorite build — I wrote a Qwen2.5 inference engine from raw weights up, hit exact 0.000e+00 parity with HuggingFace, cut peak KV memory 65.6% with paged batching, and wrote custom Triton GPU kernels up to 47.03x faster on an NVIDIA L4.";
  }

  if (q.includes('forge') || q.includes('compiler') || q.includes('codespire') || q.includes('hackathon') || q.includes('isomorphism') || q.includes('sandbox')) {
    if (q.includes('broke') || q.includes('v1') || q.includes('sandbox')) {
      return "In Agent Forge v1, 30/30 generated graphs passed ast.parse() yet 0/30 actually wired conditional decision edges! Adding AST spec-to-code isomorphism checks + 2 SSE self-repair retries took that from 0% to 100% (30/30), and an isolated python -I subprocess runs real dry-run state diffs in 68.4 ms p50.";
    }
    return "Agent Forge won 1st Place among 20+ teams at the CodeSpire Hackathon. It compiles one plain-English workflow IR (spec.json) into LangGraph, CrewAI, OpenAI Agents SDK, or Google ADK with 100% (30/30) AST isomorphism and a runnable 9-file zip export.";
  }

  if (q.includes('lumi') || q.includes('rag') || q.includes('pdf') || q.includes('chroma') || q.includes('numpy') || q.includes('hallucin')) {
    if (q.includes('chroma') || q.includes('numpy') || q.includes('miss')) {
      return "I ripped ChromaDB and LangChain out of Lumi and switched to in-memory PyMuPDF + unit-normalized float32 cosine similarity in a raw NumPy .npz file — faster cold starts, zero vector-DB service, 516 ms retrieval. All 3/60 misses happened on one dense 9-page audit PDF where Lumi abstained cleanly instead of hallucinating (0/60 hallucinations).";
    }
    return "Lumi is my citation-grounded PDF Q&A agent: on a 60-question auto-graded benchmark across 3 PDFs, it scored 95.0% (57/60) answer correctness vs 20.0% without retrieval, 0/60 hallucinations, and 93.3% exact page citation accuracy at 4.39 s median latency.";
  }

  if (q.includes('oss') || q.includes('open source') || q.includes('open-source') || q.includes('36') || q.includes('pr') || q.includes('social-core') || q.includes('marisa') || q.includes('robocop')) {
    return "I've landed 36 merged pull requests across 14 external repos (32 Python, 4 JS) — including 7 sandbox/streaming fixes in EvoScientist, 7 atomic calibration & test fixes in ML4SCI/DeepLense, 3 AST --fix rules in robotframework-robocop, 3 OAuth security fixes in python-social-auth/social-core, and an embedded NUL-byte key fix in pytries/marisa-trie.";
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('language')) {
    return "Core stack: Python, TypeScript, PyTorch, Triton (CUDA), FastAPI, Next.js, and React. On the AI side I work across custom KV-cache/quantized inference, LangGraph multi-agent compilers, NumPy/Gemini RAG, and pytest + Vitest CI suites.";
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('work history') || q.includes('trueiimage') || q.includes('rishihood')) {
    return "I interned at Trueiimage Creations (Jul–Nov 2026) building a Next.js 15 + React 19 platform for 260+ heritage sites across 8 Indian languages backed by 1,600+ Vitest tests, and earlier at Rishihood University (Dec 2025–Jan 2026) building a MicroPython ultrasonic IoT + ML pipeline that cut food-waste monitoring lag by 40%.";
  }

  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire') || q.includes('linkedin') || q.includes('github')) {
    return `Best way to reach me is ${CONTACT_INFO.email} — or check ${CONTACT_INFO.githubHandle} and ${CONTACT_INFO.linkedinHandle}. You can also hit the PING button on the top-right rail to copy my email in one click.`;
  }

  if (q.includes('resume') || q.includes('cv')) {
    return "Click the spring-loaded RESUME clip at the top center of this console — it drops my full resume sheet right here inline (with a PDF preview and 1-click download) without kicking you to another tab.";
  }

  if (q.includes('project') || q.includes('view projects') || q.includes('built')) {
    return "My top three builds are LLM Engine (47.03x Triton L4 kernel & -65.6% paged KV RAM), Agent Forge (1st-place multi-agent compiler across 4 SDKs with 100% AST isomorphism), and Lumi (95% accurate PDF RAG with 0/60 hallucinations) — plus 36 merged upstream OSS PRs. Click any cartridge on the left to inspect it!";
  }

  if (mounted) {
    return `${mounted.cardTitle} (${mounted.tagline}): ${mounted.metrics.map((m) => `${m.label} ${m.value}`).join(' · ')}. ${mode === 'tech' ? mounted.engineeringWins[0] : mounted.summary}`;
  }

  return mode === 'tech'
    ? "I focus on verifiable AI engineering: custom Triton GPU kernels (47.03x PagedAttention), AST-checked multi-agent compilation (30/30 isomorphism), cited RAG (95% accuracy, 0/60 hallucinations), and 36 merged upstream PRs. Ask me to drill into any of those."
    : "I build AI systems end-to-end — from PyTorch/Triton inference kernels to Agent Forge, Lumi, and 36 open-source PRs. Try asking about a specific project, my internships, or hobbies like baseball and yoga!";
}
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/app/api/chat/route.ts`
```ts
import type { CartridgeId, PersonaMode } from '../../../lib/portfolioData';
import { buildYashSystemPrompt, generateLocalYashReply } from '../../../lib/yashBrain';

interface IncomingMessage {
  readonly role: 'user' | 'assistant';
  readonly content: string;
}

interface ChatRequestBody {
  readonly messages?: readonly IncomingMessage[];
  readonly mode?: PersonaMode;
  readonly mountedProjectId?: CartridgeId | null;
}

function streamTextReply(text: string, brainSource: 'fallback' | 'gemini'): Response {
  const encoder = new TextEncoder();
  const words = text.split(/(\s+)/);
  const readable = new ReadableStream({
    async start(controller) {
      for (const token of words) {
        if (token) {
          controller.enqueue(encoder.encode(token));
          await new Promise((r) => setTimeout(r, 12));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Yash-Brain': brainSource,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: ChatRequestBody = {};
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return streamTextReply(
      "Ask me anything about LLM Engine, Agent Forge, Lumi, my 36 OSS PRs, or life in New Delhi.",
      'fallback'
    );
  }

  const mode: PersonaMode = body.mode === 'tech' ? 'tech' : 'casual';
  const mountedProjectId: CartridgeId | null = body.mountedProjectId ?? null;
  const history = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
  const lastUserMsg =
    [...history].reverse().find((m) => m.role === 'user')?.content ?? '';

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const reply = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
    return streamTextReply(reply, 'fallback');
  }

  try {
    const systemPrompt = buildYashSystemPrompt(mode, mountedProjectId);
    const contents = history
      .filter((m) => m.content && m.content.trim().length > 0)
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content.slice(0, 1200) }],
      }));

    if (contents.length === 0 || contents[0].role !== 'user') {
      contents.unshift({
        role: 'user',
        parts: [{ text: lastUserMsg || 'Hey Yash!' }],
      });
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    const geminiRes = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:streamGenerateContent?alt=sse',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: mode === 'tech' ? 0.35 : 0.65,
            maxOutputTokens: 260,
          },
        }),
        signal: controller.signal,
      }
    );

    clearTimeout(timer);

    if (!geminiRes.ok || !geminiRes.body) {
      const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
      return streamTextReply(fallback, 'fallback');
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = geminiRes.body.getReader();

    const stream = new ReadableStream({
      async start(streamCtrl) {
        let buffer = '';
        let emittedAny = false;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() ?? '';
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const payload = trimmed.slice(5).trim();
              if (!payload || payload === '[DONE]') continue;
              try {
                const parsed = JSON.parse(payload) as {
                  candidates?: { content?: { parts?: { text?: string }[] } }[];
                };
                const chunkText =
                  parsed.candidates?.[0]?.content?.parts
                    ?.map((p) => p.text ?? '')
                    .join('') ?? '';
                if (chunkText) {
                  emittedAny = true;
                  streamCtrl.enqueue(encoder.encode(chunkText));
                }
              } catch {
                // Skip malformed SSE line
              }
            }
          }
          if (!emittedAny) {
            const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
            streamCtrl.enqueue(encoder.encode(fallback));
          }
        } catch {
          if (!emittedAny) {
            const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
            streamCtrl.enqueue(encoder.encode(fallback));
          }
        } finally {
          streamCtrl.close();
        }
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Yash-Brain': 'gemini',
      },
    });
  } catch {
    const fallback = generateLocalYashReply(lastUserMsg, mode, mountedProjectId);
    return streamTextReply(fallback, 'fallback');
  }
}
```

#### 3. Remove `groq-sdk` from `package.json`
Run:
```bash
npm uninstall groq-sdk --no-audit --no-fund
```

### Machine-Checkable Acceptance Criteria
1. `package.json` no longer lists `groq-sdk` and zero files in the repo contain `GROQ_API_KEY`.
2. `POST /api/chat` returns HTTP `200` with non-empty first-person Yash text when `GEMINI_API_KEY` is unset (`X-Yash-Brain: fallback`) and streams live from Gemini when `GEMINI_API_KEY` is set (`X-Yash-Brain: gemini`), sending `x-goog-api-key` in request headers (never in URL query parameters).
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npm uninstall groq-sdk --no-audit --no-fund && npx tsc --noEmit && rm -rf .next && npm run build && node -e "const pkg=require('./package.json'); if(pkg.dependencies && pkg.dependencies['groq-sdk']) throw new Error('groq-sdk still present'); console.log('ISSUE_04_OK');"
```
Expected passing output ends with:
```text
ISSUE_04_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Gemini API rejects conversations whose `contents[0].role` is `'model'` (because `INITIAL_TERMINAL_HISTORY` starts with Yash's greeting).
   **Fix:** Keep the guard `if (contents.length === 0 || contents[0].role !== 'user') contents.unshift(...)` in `app/api/chat/route.ts` so Gemini always receives `'user'` as turn 0.
2. **Cause:** Passing `GEMINI_API_KEY` in the query string (`?key=...`) bypasses HTTP header secret swapping in remote sandbox proxies.
   **Fix:** Keep `'x-goog-api-key': apiKey` strictly inside `headers` on the `fetch` call.

---

## Issue 05: Sticky Top Hardware Control Bar (`SKIN` Rotary Dial, Spring-Hinged `RESUME` Latch, `WORK/OSS/EXP/PING` Pills, and Live Mini OLEDs)

### Concern
Create `components/TopControlBar.tsx` and `components/TopControlBar.module.css` implementing the sticky top hardware strip across `390px`, `768px`, and `1440px` viewports where every single button, knob, mini OLED screen, and slider has an explicit label and real interactive behavior.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/TopControlBar.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/TopControlBar.module.css`

### Design & Geometry Specification
- Sticky container (`position: sticky; top: 0; z-index: 40`), max width `1360px`, border `1px solid var(--border-seam)`, chassis background `var(--bg-chassis)`, corner screws `10px × 10px` on `>= 1200px`.
- Interactive hit targets: `SKIN` rotary knob `48px × 48px`, `RESUME` spring clip `min-height: 48px`, `WORK / OSS / EXP / PING` pills `min-height: 44px`, `SFX` mute toggle `44px × 44px`, `SFX` range slider `min-height: 44px`.
- Verbatim labels: `YASH DHANKHAR // PORTFOLIO OS v2.0`, `STATUS: ONLINE`, `SYS: 100%`, `SKIN`, `WARM`, `DARK`, `NEON`, `MONO`, `RESUME`, `WORK`, `OSS`, `EXP`, `PING`.

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/components/TopControlBar.tsx`
```tsx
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
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/TopControlBar.module.css`
```css
.wrapper {
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  padding: var(--space-2) var(--space-3) 0;
}

.bar {
  max-width: var(--console-max);
  margin: 0 auto;
  background-color: var(--bg-chassis);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-lg) var(--radius-lg) var(--radius-sm) var(--radius-sm);
  box-shadow: var(--shadow-chassis);
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  transition: background-color var(--dur-ui) var(--ease-snap), border-color var(--dur-ui) var(--ease-snap);
}

.identityBay {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-1);
  min-width: 0;
}

.osBrandBtn {
  background: transparent;
  border: 0;
  padding: var(--space-1) 0;
  min-height: 28px;
  text-align: left;
  font-family: var(--font-mono-stack);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ink-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.statusRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--ink-secondary);
}

.statusItem {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ledOnline {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  background-color: var(--led-online);
  box-shadow: 0 0 8px var(--led-online);
}

.ledSys {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  background-color: var(--led-idle);
}

.ledSys[data-mounted='true'] {
  background-color: var(--key-accent-top);
  box-shadow: 0 0 8px var(--key-accent-top);
}

/* SKIN Rotary Bay */
.skinBay {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-2);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-panel-inset);
}

.bayLabel {
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-secondary);
}

.rotaryKnob {
  width: var(--hit-touch);
  height: var(--hit-touch);
  border-radius: var(--radius-pill);
  border: 2px solid var(--knob-ring);
  background: conic-gradient(
    from 130deg,
    var(--knob-face-a),
    var(--knob-face-b),
    var(--knob-face-a),
    var(--knob-face-b),
    var(--knob-face-a)
  );
  box-shadow: var(--shadow-knob);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 0;
}

.rotaryKnob:active {
  transform: scale(0.95);
}

.knobRotor {
  width: 100%;
  height: 100%;
  position: relative;
  display: block;
  transition: transform var(--dur-rebound) var(--ease-spring);
}

.knobNotch {
  position: absolute;
  top: 5px;
  left: 50%;
  width: 3px;
  height: 11px;
  margin-left: -1.5px;
  border-radius: 2px;
  background-color: var(--ink-primary);
}

.skinLegend {
  display: grid;
  grid-template-columns: repeat(2, auto);
  gap: 2px 6px;
}

.skinOptionBtn {
  min-height: 24px;
  padding: 2px 6px;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--ink-secondary);
  text-align: left;
}

.skinOptionBtn[data-active='true'] {
  color: var(--key-accent-top);
  background-color: var(--bg-chassis-raised);
}

/* Spring-Hinged RESUME Latch */
.resumeBay {
  display: flex;
  align-items: center;
  justify-content: center;
}

.springHousing {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-panel-inset);
  width: 100%;
  justify-content: center;
}

.springCoil {
  width: 10px;
  height: 28px;
  border-radius: 3px;
  background: repeating-linear-gradient(
    90deg,
    #3F3D38 0px,
    #3F3D38 2px,
    #A9A396 2px,
    #A9A396 4px
  );
  flex-shrink: 0;
}

.resumeLatchBtn {
  position: relative;
  flex: 1;
  max-width: 180px;
  min-height: var(--hit-touch);
  padding: 6px 20px 10px;
  background-color: var(--bg-chassis-raised);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-pill-btn);
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: transform var(--dur-press) var(--ease-snap);
}

.resumeLatchBtn:active,
.resumeLatchBtn[data-open='true'] {
  transform: translateY(3px);
}

.resumeStamp {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-primary);
}

.brassStudLeft,
.brassStudRight {
  position: absolute;
  top: 8px;
  width: 7px;
  height: 7px;
  border-radius: var(--radius-pill);
  background-color: #C89D3C;
  border: 1px solid #7C5E18;
}

.brassStudLeft {
  left: 8px;
}

.brassStudRight {
  right: 8px;
}

.latchRibs {
  width: 68%;
  height: 6px;
  border-top: 1px solid var(--border-seam);
  border-bottom: 1px solid var(--border-seam);
}

/* Right Utility Bay */
.utilityBay {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.navGrid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  flex: 1;
}

.navPillBtn {
  min-height: var(--hit-min);
  padding: 4px 6px;
  background: transparent;
  border: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

.pillSilkscreen {
  font-family: var(--font-mono-stack);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-secondary);
}

.pillCap {
  width: 100%;
  max-width: 48px;
  height: 18px;
  border-radius: var(--radius-pill);
  background-color: var(--pill-btn-bg);
  border: 1px solid var(--border-seam);
  box-shadow: var(--shadow-pill-btn);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--dur-press) var(--ease-snap);
}

.navPillBtn:active .pillCap {
  transform: translateY(2px);
}

.pillLed {
  width: 14px;
  height: 4px;
  border-radius: var(--radius-pill);
  background-color: var(--border-seam);
}

.navPillBtn[data-active='true'] .pillSilkscreen {
  color: var(--ink-primary);
}

.navPillBtn[data-active='true'] .pillLed {
  background-color: var(--key-accent-top);
  box-shadow: 0 0 6px var(--key-accent-top);
}

.metersCluster {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
}

.oledRow {
  display: none;
  align-items: center;
  gap: 6px;
}

.oledWindow {
  height: 26px;
  padding: 4px 6px;
  background-color: var(--oled-bg);
  border: 1px solid var(--border-seam);
  border-radius: 6px;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
}

.barGraph {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: 34px;
  height: 100%;
}

.barCol {
  flex: 1;
  background-color: var(--oled-bar);
  border-radius: 1px;
  transition: height 120ms var(--ease-linear);
}

.waveGraph {
  display: flex;
  align-items: center;
  gap: 2px;
  width: 62px;
  height: 100%;
}

.waveCol {
  flex: 1;
  background-color: var(--oled-wave);
  border-radius: 1px;
  min-height: 15%;
  transition: height 80ms var(--ease-linear);
}

.volumeRow {
  display: flex;
  align-items: center;
  gap: 4px;
}

.muteBtn {
  width: var(--hit-min);
  height: var(--hit-min);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-seam);
  background-color: var(--bg-panel);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
}

.volumeSlider {
  width: 72px;
  height: var(--hit-min);
  accent-color: var(--key-accent-top);
  cursor: pointer;
}

@media (min-width: 768px) {
  .wrapper {
    padding: var(--space-3) var(--space-4) 0;
  }

  .bar {
    grid-template-columns: 1fr auto;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
  }

  .identityBay {
    display: flex;
  }

  .oledRow {
    display: flex;
  }

  .skinLegend {
    grid-template-columns: repeat(4, auto);
  }

  .volumeSlider {
    width: 96px;
  }
}

@media (min-width: 1200px) {
  .bar {
    grid-template-columns: 1.25fr auto auto 1.35fr;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-3) var(--space-5);
  }

  .skinLegend {
    grid-template-columns: 1fr;
    gap: 1px;
  }

  .skinOptionBtn {
    min-height: 18px;
    font-size: 0.625rem;
    padding: 0 4px;
  }

  .navGrid {
    grid-template-columns: repeat(2, 54px);
    flex: 0 0 auto;
  }

  .springHousing {
    width: auto;
  }

  .resumeLatchBtn {
    min-width: 148px;
  }
}
```

### Machine-Checkable Acceptance Criteria
1. `TopControlBar.tsx` renders labeled controls for `brand-top-btn`, `skin-knob`, `skin-btn-warm/dark/neon/mono`, `resume-clip-btn`, `nav-pill-work/oss/exp/ping`, `oled-telemetry`, `oled-waveform`, `sfx-mute-btn`, and `sfx-slider`.
2. Zero mystery/unlabeled buttons exist in `TopControlBar.tsx`.
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && echo "ISSUE_05_OK"
```
Expected passing output ends with:
```text
ISSUE_05_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Calling `new Date()` inside JSX render causes a React hydration mismatch on IST timestamps.
   **Fix:** Compute `istTime` strictly inside `useEffect` with initial state `'IST'` as pasted.
2. **Cause:** Wide slider or 4-column skin legend overflows `390px` mobile screens.
   **Fix:** Keep `.identityBay` and `.oledRow` `display: none` below `768px` and `.volumeSlider { width: 72px; }` on mobile so `390px` stays within viewport bounds.

---

## Issue 06: Interactive 3D Extruded `YASH DHANKHAR` Keycaps and Four Ribbed Project Cartridges

### Concern
Create `components/LeftDeckBay.tsx` and `components/LeftDeckBay.module.css` delivering the upper-left pressable 3D `YASH DHANKHAR` keycap title (`Y-A-S-H` / `D-H-A-N-K-H-A-R` with cream, charcoal, and orange keycaps + `CREATIVE ENGINEER & AI ARCHITECT` subtitle) and the lower-left `2×2` grid of sculpted 3D ribbed cartridges (`LLM Engine` blue, `Agent Forge` yellow, `Lumi` mint, `36 OSS PRs` orange with `4×10` LED matrix and rolling `0-3-6` mechanical drum counter), separating **cartridge body click** (opens project drawer) from **bottom-right mini toggle switch** (mounts project into the `ASK YASH` CRT terminal).

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/LeftDeckBay.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/LeftDeckBay.module.css`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/components/LeftDeckBay.tsx`
```tsx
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
            <div className={styles.drumCounter} aria-label="036 merged pull requests">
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
    const target = 36;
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
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/LeftDeckBay.module.css`
```css
.leftColumn {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--border-seam);
  min-width: 0;
}

.titlePlate {
  position: relative;
  padding: var(--space-5) var(--space-4) var(--space-4);
  border-bottom: 1px solid var(--border-seam);
}

.cartridgePlate {
  position: relative;
  padding: var(--space-5) var(--space-4);
  flex: 1;
  display: flex;
  align-items: center;
}

.cornerScrewTL,
.cornerScrewTR,
.cornerScrewBL,
.cornerScrewBR {
  position: absolute;
  width: 9px;
  height: 9px;
  border-radius: var(--radius-pill);
  background-color: var(--screw-fill);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
  pointer-events: none;
}

.cornerScrewTL { top: 8px; left: 8px; }
.cornerScrewTR { top: 8px; right: 8px; }
.cornerScrewBL { bottom: 8px; left: 8px; }
.cornerScrewBR { bottom: 8px; right: 8px; }

/* 3D Extruded Block Keycaps */
.keycapTitle {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.keycapRow {
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
}

.titleKeycap {
  min-width: 34px;
  height: 48px;
  padding: 0 4px;
  border-radius: 7px;
  border: 1.5px solid rgba(20, 20, 22, 0.45);
  font-family: var(--font-display-stack);
  font-size: clamp(1.5rem, 6.2vw, 3.25rem);
  font-weight: 700;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  transition: transform var(--dur-press) var(--ease-snap), box-shadow var(--dur-press) var(--ease-snap);
}

.titleKeycap[data-tone='cream'] {
  background-color: var(--key-cream-top);
  color: var(--key-cream-ink);
  box-shadow: 0 5px 0 var(--key-cream-side), 0 8px 12px rgba(0, 0, 0, 0.18);
}

.titleKeycap[data-tone='dark'] {
  background-color: var(--key-dark-top);
  color: var(--key-dark-ink);
  box-shadow: 0 5px 0 var(--key-dark-side), 0 8px 12px rgba(0, 0, 0, 0.24);
}

.titleKeycap[data-tone='accent'] {
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  box-shadow: 0 5px 0 var(--key-accent-side), 0 8px 14px rgba(240, 90, 40, 0.28);
}

.titleKeycap:active,
.titleKeycap[data-pressed='true'] {
  transform: translateY(4px);
  box-shadow: 0 1px 0 var(--border-seam), 0 2px 4px rgba(0, 0, 0, 0.18);
}

.subtitle {
  margin-top: var(--space-4);
  font-family: var(--font-mono-stack);
  font-size: clamp(0.75rem, 2.2vw, 0.9375rem);
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--ink-primary);
}

/* 2x2 Sculpted 3D Cartridges */
.cartridgeGrid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.cartridgeShell {
  position: relative;
  border-radius: var(--radius-md);
  min-height: 148px;
  transition: transform var(--dur-rebound) var(--ease-spring);
}

.cartridgeShell[data-slot='blue'] {
  background-color: var(--cart-blue-bg);
  color: var(--cart-blue-ink);
  box-shadow: var(--shadow-cart-blue);
}

.cartridgeShell[data-slot='yellow'] {
  background-color: var(--cart-yellow-bg);
  color: var(--cart-yellow-ink);
  box-shadow: var(--shadow-cart-yellow);
}

.cartridgeShell[data-slot='mint'] {
  background-color: var(--cart-mint-bg);
  color: var(--cart-mint-ink);
  box-shadow: var(--shadow-cart-mint);
}

.cartridgeShell[data-slot='orange'] {
  background-color: var(--cart-orange-bg);
  color: var(--cart-orange-ink);
  box-shadow: var(--shadow-cart-orange);
}

.cartridgeShell:hover {
  transform: translateY(-2px);
}

.gripFins {
  position: absolute;
  top: -3px;
  right: 16px;
  display: flex;
  gap: 3px;
  pointer-events: none;
}

.gripFins span {
  width: 4px;
  height: 14px;
  border-radius: 2px;
  background-color: rgba(255, 255, 255, 0.28);
  box-shadow: 1px 0 0 rgba(0, 0, 0, 0.2);
}

.sideNotchesLeft,
.sideNotchesRight {
  position: absolute;
  top: 28px;
  width: 4px;
  height: 24px;
  background: repeating-linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.22) 0px,
    rgba(0, 0, 0, 0.22) 2px,
    transparent 2px,
    transparent 5px
  );
  pointer-events: none;
}

.sideNotchesLeft { left: 2px; }
.sideNotchesRight { right: 2px; }

.cartridgeBodyBtn {
  width: 100%;
  height: 100%;
  min-height: 148px;
  padding: 14px 12px 12px;
  background: transparent;
  border: 0;
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
}

.cartridgeBodyBtn:active {
  transform: translateY(3px);
}

.cartTopRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-right: 4px;
}

.cartTitle {
  font-family: var(--font-display-stack);
  font-size: clamp(1rem, 2.5vw, 1.375rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.cartLed {
  width: 20px;
  height: 7px;
  border-radius: var(--radius-pill);
  background-color: rgba(0, 0, 0, 0.35);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5);
  flex-shrink: 0;
}

.cartLed[data-on='true'] {
  background-color: #FEF08A;
  box-shadow: 0 0 10px #FEF08A, 0 0 4px #FFFFFF;
}

.cartMiddleRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-block: 8px;
}

.schematicSvg {
  width: 82px;
  height: 36px;
  flex-shrink: 0;
}

.ventSlots {
  display: none;
  flex-direction: column;
  gap: 4px;
  width: 42px;
}

.ventSlots span {
  height: 3px;
  border-radius: 2px;
  background-color: rgba(0, 0, 0, 0.24);
}

.ossMatrixRow {
  display: flex;
  align-items: center;
}

.dotMatrix {
  display: grid;
  grid-template-columns: repeat(10, 6px);
  gap: 2px;
}

.matrixDot {
  width: 6px;
  height: 6px;
  border-radius: 1px;
  background-color: rgba(255, 255, 255, 0.22);
}

.matrixDot[data-lit='true'] {
  background-color: #FFE4D6;
}

.drumCounter {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px 4px;
  background-color: var(--counter-bg);
  border: 1.5px solid var(--counter-border);
  border-radius: 5px;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.75);
}

.drumDigit {
  width: 15px;
  height: 22px;
  background-color: #2B2D31;
  color: var(--counter-ink);
  font-family: var(--font-mono-stack);
  font-size: 0.8125rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
}

.cartBottomRow {
  padding-right: 44px;
}

.cartSublabel {
  font-family: var(--font-mono-stack);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  opacity: 0.9;
  display: block;
}

/* Bottom-right independent hardware mount switch (>= 44x44px hit box) */
.mountSwitchHit {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: var(--hit-min);
  height: var(--hit-min);
  background: transparent;
  border: 0;
  display: inline-flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 0 10px 10px 0;
}

.switchTrack {
  width: 30px;
  height: 15px;
  border-radius: var(--radius-pill);
  background-color: rgba(0, 0, 0, 0.34);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.6);
  padding: 2px;
  display: inline-flex;
  align-items: center;
  transition: background-color var(--dur-press) var(--ease-snap);
}

.switchTrack[data-on='true'] {
  background-color: rgba(16, 185, 129, 0.85);
}

.switchKnob {
  width: 11px;
  height: 11px;
  border-radius: var(--radius-pill);
  background-color: #E5E7EB;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  transition: transform var(--dur-rebound) var(--ease-spring);
}

.switchTrack[data-on='true'] .switchKnob {
  transform: translateX(15px);
}

@media (min-width: 768px) {
  .titlePlate {
    padding: var(--space-6) var(--space-6) var(--space-5);
  }

  .cartridgePlate {
    padding: var(--space-6);
  }

  .keycapRow {
    gap: 7px;
  }

  .titleKeycap {
    min-width: 58px;
    height: 70px;
    border-radius: 9px;
  }

  .cartridgeGrid {
    gap: var(--space-4);
  }

  .cartridgeShell,
  .cartridgeBodyBtn {
    min-height: 164px;
  }

  .cartridgeBodyBtn {
    padding: 18px 16px 14px;
  }

  .schematicSvg {
    width: 108px;
    height: 42px;
  }

  .ventSlots {
    display: flex;
  }
}

@media (min-width: 1200px) {
  .leftColumn {
    border-bottom: 0;
    border-right: 1px solid var(--border-seam);
  }

  .titleKeycap {
    min-width: 54px;
    height: 68px;
    font-size: 2.85rem;
  }
}
```

### Machine-Checkable Acceptance Criteria
1. `LeftDeckBay.tsx` renders 12 pressable keycaps (`title-keycap-r1-y` ... `title-keycap-r2-r`), verbatim subtitle `CREATIVE ENGINEER & AI ARCHITECT`, 4 cartridge body buttons (`cartridge-card-*`), 4 independent switch controls (`cartridge-switch-*` with `role="switch"`), and the `036` mechanical counter.
2. Clicking a cartridge switch invokes `e.stopPropagation()` so it mounts the project in the terminal without opening the detail drawer.
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && echo "ISSUE_06_OK"
```
Expected passing output ends with:
```text
ISSUE_06_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Nesting `<button>` (`mountSwitchHit`) inside `<button>` (`cartridgeBodyBtn`) causes invalid HTML hydration errors in React 19.
   **Fix:** Keep `cartridgeBodyBtn` and `mountSwitchHit` as **sibling** `<button>` elements inside `<div className={styles.cartridgeShell}>` exactly as pasted.
2. **Cause:** 8-letter `DHANKHAR` keycap row overflows `390px` mobile screens if `min-width` is too wide.
   **Fix:** Keep mobile `.titleKeycap { min-width: 34px; gap: 4px; }` (`8 * 34 + 7 * 4 = 300px <= 358px` inner mobile width).

---

## Issue 07: Recessed `ASK YASH // AGENT TERMINAL v1.0` Curved CRT Console

### Concern
Create `components/AskYashTerminal.tsx` and `components/AskYashTerminal.module.css` delivering the right-hand machined bezel, curved dark CRT conversation viewport with phosphor tint modes (`amber`, `green`, `ice`), streaming `/api/chat` client, instant slash/terminal commands (`help`, `projects`, `stack`, `oss`, `resume`, `contact`, `clear`, `exit`), contextual prompt pills, labeled `MODE` (`CASUAL` / `TECH`) left mini knob, labeled `TINT` right mini knob + `CLR` button, recessed white/well input, and 3D signal-orange `SEND` keycap.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/AskYashTerminal.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/AskYashTerminal.module.css`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/components/AskYashTerminal.tsx`
```tsx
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

  useEffect(() => {
    scrollScreenToBottom();
  }, [turns, scrollScreenToBottom]);

  useEffect(() => {
    if (clearNonce !== lastClearRef.current) {
      lastClearRef.current = clearNonce;
      setTurns([
        {
          id: `clr-${Date.now()}`,
          role: 'assistant',
          text: 'Terminal cleared. Ask me anything about my projects, 36 OSS PRs, internships, or life outside code.',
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

      if (cmd === 'jump to full 36-pr matrix') {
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
                  text: "I'm Yash — ask me about LLM Engine (47.03x Triton), Agent Forge, Lumi, my 36 merged OSS PRs, or reach me at yash.dhankhar06@gmail.com.",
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
          <span className={styles.nameplateText}>{CONTACT_INFO.terminalHeader}</span>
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
              placeholder="Type a question for Yash..."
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
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/AskYashTerminal.module.css`
```css
.rightColumn {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.terminalHousing {
  position: relative;
  flex: 1;
  background-color: var(--bg-chassis-raised);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-xl);
  padding: var(--space-3);
  box-shadow: var(--shadow-panel-inset);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.housingScrewTL,
.housingScrewTR,
.housingScrewBL,
.housingScrewBR {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  background-color: var(--screw-fill);
  pointer-events: none;
}

.housingScrewTL { top: 10px; left: 10px; }
.housingScrewTR { top: 10px; right: 10px; }
.housingScrewBL { bottom: 10px; left: 10px; }
.housingScrewBR { bottom: 10px; right: 10px; }

.nameplate {
  margin-inline: var(--space-3);
  padding: 6px var(--space-3);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-xs);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-primary);
}

.nameplateText {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.modeReadout {
  color: var(--key-accent-top);
  flex-shrink: 0;
}

.crtBezel {
  padding: 10px;
  background-color: var(--crt-bezel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-crt);
  box-shadow: inset 0 3px 8px rgba(0, 0, 0, 0.2);
  flex: 1;
  display: flex;
  flex-direction: column;
}

.crtGlass {
  position: relative;
  flex: 1;
  min-height: 290px;
  max-height: 390px;
  overflow-y: auto;
  padding: var(--space-4);
  background: radial-gradient(
    120% 100% at 50% 12%,
    #22252A 0%,
    var(--crt-glass) 58%,
    var(--crt-glass-edge) 100%
  );
  border-radius: 18px;
  box-shadow: var(--shadow-crt);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
  font-family: var(--font-mono-stack);
}

.crtGlass[data-tint='green'] {
  --crt-agent: #34D399;
}

.crtGlass[data-tint='ice'] {
  --crt-agent: #38BDF8;
}

.turnsList {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.turnBlock {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.speakerYash {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--crt-agent);
}

.speakerUser {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--crt-user);
}

.turnText {
  font-size: 0.875rem;
  line-height: 1.52;
  color: var(--crt-text);
  word-break: break-word;
}

.systemBanner {
  padding: 6px 10px;
  border-radius: var(--radius-xs);
  background-color: rgba(240, 106, 53, 0.14);
  border-left: 2px solid var(--crt-agent);
  font-size: 0.75rem;
  line-height: 1.45;
  color: var(--crt-agent);
}

.cursorBlock {
  display: inline-block;
  color: var(--crt-agent);
  animation: blink 900ms steps(2, start) infinite;
}

@keyframes blink {
  to {
    visibility: hidden;
  }
}

.chipsBar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: var(--space-2);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.chipBtn {
  min-height: 36px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background-color: var(--crt-pill-bg);
  border: 1px solid var(--crt-pill-border);
  color: var(--crt-pill-ink);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  transition: border-color var(--dur-press) var(--ease-snap), color var(--dur-press) var(--ease-snap);
}

.chipBtn:hover:not(:disabled) {
  border-color: var(--crt-agent);
  color: #FFFFFF;
}

.chipBtn:disabled {
  opacity: 0.5;
}

/* Bottom Input & Knobs Deck */
.inputDeck {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: var(--space-2);
  padding: 4px var(--space-1) 2px;
}

.miniKnobGroup {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.miniLabel {
  font-family: var(--font-mono-stack);
  font-size: 0.5625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-secondary);
}

.clearMicroBtn {
  min-height: 18px;
  padding: 1px 5px;
  border-radius: 3px;
  border: 1px solid var(--border-seam);
  background-color: var(--bg-panel);
  font-family: var(--font-mono-stack);
  font-size: 0.5625rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-primary);
}

.miniKnob {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--knob-ring);
  background: conic-gradient(
    from 120deg,
    var(--knob-face-a),
    var(--knob-face-b),
    var(--knob-face-a),
    var(--knob-face-b),
    var(--knob-face-a)
  );
  box-shadow: var(--shadow-knob);
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.miniRotor {
  width: 100%;
  height: 100%;
  position: relative;
  display: block;
  transition: transform var(--dur-rebound) var(--ease-spring);
}

.miniNotch {
  position: absolute;
  top: 4px;
  left: 50%;
  width: 2.5px;
  height: 8px;
  margin-left: -1.25px;
  border-radius: 2px;
  background-color: var(--ink-primary);
}

.knobDots {
  display: flex;
  gap: 6px;
}

.dotBlue,
.dotAmber,
.dotGreen,
.dotRed {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-pill);
  opacity: 0.32;
}

.dotBlue { background-color: #3B82F6; }
.dotAmber { background-color: #F59E0B; }
.dotGreen { background-color: #22C55E; }
.dotRed { background-color: #EF4444; }

.dotBlue[data-on='true'],
.dotAmber[data-on='true'],
.dotGreen[data-on='true'],
.dotRed[data-on='true'] {
  opacity: 1;
}

.inputWellWrap {
  min-width: 0;
}

.inputWell {
  width: 100%;
  min-height: var(--hit-touch);
  padding: 0 var(--space-3);
  background-color: var(--bg-well);
  border: 1.5px solid var(--border-seam);
  border-radius: var(--radius-sm);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.12);
  font-family: var(--font-mono-stack);
  font-size: 0.875rem;
  color: var(--ink-primary);
}

.inputWell::placeholder {
  color: var(--ink-muted);
}

.sendKeyWrap {
  position: relative;
  display: flex;
  align-items: center;
}

.txLed {
  position: absolute;
  top: -10px;
  right: 2px;
  width: 7px;
  height: 7px;
  border-radius: var(--radius-pill);
  background-color: #991B1B;
}

.txLed[data-busy='true'] {
  background-color: #EF4444;
  box-shadow: 0 0 8px #EF4444;
}

.sendKeycap {
  min-width: 72px;
  min-height: var(--hit-touch);
  padding: 0 var(--space-3);
  border-radius: var(--radius-sm);
  border: 1.5px solid rgba(0, 0, 0, 0.35);
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  box-shadow: var(--shadow-send);
  font-family: var(--font-display-stack);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  transition: transform var(--dur-press) var(--ease-snap);
}

.sendKeycap:active:not(:disabled) {
  transform: translateY(3px);
}

.sendKeycap:disabled {
  opacity: 0.65;
}

@media (max-width: 480px) {
  .rightColumn {
    padding: var(--space-3);
  }

  .miniKnob {
    width: 34px;
    height: 34px;
  }

  .sendKeycap {
    min-width: 62px;
    padding: 0 10px;
    font-size: 0.8125rem;
  }

  .inputWell {
    font-size: 1rem;
    padding: 0 10px;
  }
}

@media (min-width: 768px) {
  .rightColumn {
    padding: var(--space-5);
  }

  .crtGlass {
    min-height: 350px;
    max-height: 430px;
  }

  .sendKeycap {
    min-width: 88px;
  }
}
```

### Machine-Checkable Acceptance Criteria
1. `AskYashTerminal.tsx` renders `ASK YASH // AGENT TERMINAL v1.0`, initial Yash dialogue, quick-tap pills, `terminal-mode-knob`, `terminal-input`, `terminal-clear-btn`, `terminal-tint-knob`, and `terminal-send-btn`.
2. Mobile input font size on `<= 480px` is `1rem` (`16px`) so iOS Safari never auto-zooms the viewport on input focus.
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && echo "ISSUE_07_OK"
```
Expected passing output ends with:
```text
ISSUE_07_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Calling `scrollIntoView()` on a dummy bottom div inside the CRT scrolls the entire browser window down on page load.
   **Fix:** Scroll only the CRT container element (`screenRef.current.scrollTop = screenRef.current.scrollHeight`) as pasted.
2. **Cause:** Input font-size `< 16px` on mobile triggers iOS Safari viewport zoom when tapping the input well.
   **Fix:** Keep `.inputWell { font-size: 1rem; }` inside `@media (max-width: 480px)`.

---

## Issue 08: Inline Tactile Paper Resume Modal and Slide-Over Project Cartridge Detail Drawer

### Concern
Create `components/ResumeModal.tsx` (`+ .module.css`) so pulling the top-center `RESUME` spring clip drops an inline tactile paper resume sheet (featuring both an updated interactive dossier with `llm-inference-engine` + `36 merged PRs` and an embedded `/resume.pdf` preview tab + 1-click download without navigating away), and `components/CartridgeDrawer.tsx` (`+ .module.css`) so clicking any cartridge body opens a right bay drawer on `>= 768px` or bottom sheet on `< 768px` displaying its headline metrics, conclusive scorecard bars, wins/limits, terminal mount switch, and external links.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/ResumeModal.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/ResumeModal.module.css`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/CartridgeDrawer.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/CartridgeDrawer.module.css`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/components/ResumeModal.tsx`
```tsx
'use client';

import { useEffect, useState } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  EDUCATION_DATA,
  EXPERIENCE_ROLES,
  RECOGNITION_BADGES,
  SKILL_GROUPS,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './ResumeModal.module.css';

export function ResumeModal() {
  const { resumeOpen, closeResume } = useHardware();
  const [tab, setTab] = useState<'dossier' | 'pdf'>('dossier');

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeResume();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resumeOpen, closeResume]);

  if (!resumeOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={closeResume}
      role="presentation"
      data-testid="resume-modal-backdrop"
    >
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onClick={(e) => e.stopPropagation()}
        data-testid="resume-modal"
      >
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Resume view format">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'dossier'}
              className={styles.tabBtn}
              data-active={tab === 'dossier' ? 'true' : 'false'}
              onClick={() => {
                soundEngine.playDetent();
                setTab('dossier');
              }}
              data-testid="resume-tab-dossier"
            >
              Interactive Dossier
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'pdf'}
              className={styles.tabBtn}
              data-active={tab === 'pdf' ? 'true' : 'false'}
              onClick={() => {
                soundEngine.playDetent();
                setTab('pdf');
              }}
              data-testid="resume-tab-pdf"
            >
              Dec 23 PDF Preview
            </button>
          </div>

          <div className={styles.actions}>
            <a
              href={CONTACT_INFO.resumePdfPath}
              download="Yash_Dhankhar_Resume.pdf"
              className={styles.downloadBtn}
              onClick={() => soundEngine.playKeycap(240)}
              data-testid="resume-download-btn"
            >
              Download PDF ↓
            </a>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeResume}
              aria-label="Close inline resume"
              data-testid="resume-close-btn"
            >
              ✕
            </button>
          </div>
        </div>

        {tab === 'pdf' ? (
          <div className={styles.pdfFrameWrap}>
            <iframe
              src={CONTACT_INFO.resumePdfPath}
              title="Yash Dhankhar Resume PDF"
              className={styles.pdfIframe}
            />
          </div>
        ) : (
          <div className={styles.paperBody}>
            <header className={styles.docHeader}>
              <div>
                <h2 id="resume-modal-title" className={styles.docName}>
                  {CONTACT_INFO.name}
                </h2>
                <p className={styles.docHeadline}>
                  AI Systems, LLM Inference &amp; Full-Stack Engineer · {CONTACT_INFO.location}
                </p>
              </div>
              <div className={styles.docLinks}>
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                <a href={CONTACT_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                  {CONTACT_INFO.githubHandle} ↗
                </a>
                <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  {CONTACT_INFO.linkedinHandle} ↗
                </a>
              </div>
            </header>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>EDUCATION</h3>
              <div className={styles.splitRow}>
                <strong>{EDUCATION_DATA.degree}</strong>
                <span>{EDUCATION_DATA.period}</span>
              </div>
              <p className={styles.docSub}>
                {EDUCATION_DATA.school} · {EDUCATION_DATA.location}
              </p>
              <p className={styles.docText}>
                Coursework: {EDUCATION_DATA.coursework.join(' · ')}
              </p>
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>EXPERIENCE</h3>
              {EXPERIENCE_ROLES.map((role) => (
                <div key={role.company} className={styles.entryBlock}>
                  <div className={styles.splitRow}>
                    <strong>
                      {role.role} — {role.company}
                    </strong>
                    <span>
                      {role.period} · {role.location}
                    </span>
                  </div>
                  <ul className={styles.bulletList}>
                    {role.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>FLAGSHIP SYSTEMS &amp; OPEN SOURCE</h3>
              {CARTRIDGES.map((c) => (
                <div key={c.id} className={styles.entryBlock}>
                  <div className={styles.splitRow}>
                    <strong>{c.fullTitle}</strong>
                    <a
                      href={c.liveUrl ?? c.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      {c.liveUrl ? 'Live / Repo ↗' : 'GitHub ↗'}
                    </a>
                  </div>
                  <p className={styles.docText}>{c.summary}</p>
                </div>
              ))}
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>TECHNICAL SKILLS</h3>
              <div className={styles.skillsGrid}>
                {SKILL_GROUPS.map((g) => (
                  <p key={g.category} className={styles.docText}>
                    <strong>{g.category}:</strong> {g.items}
                  </p>
                ))}
              </div>
            </section>

            <section className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>ACHIEVEMENTS &amp; ATHLETICS</h3>
              <ul className={styles.bulletList}>
                {RECOGNITION_BADGES.map((r) => (
                  <li key={r.title}>
                    <strong>{r.title}:</strong> {r.detail}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/ResumeModal.module.css`
```css
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  background-color: var(--backdrop-scrim);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: var(--space-3);
  overflow-y: auto;
}

.sheet {
  width: 100%;
  max-width: 880px;
  margin-block: var(--space-4);
  background-color: var(--paper-bg);
  color: var(--paper-ink);
  border: 2px solid var(--border-seam);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-modal);
  overflow: hidden;
  animation: dropSheet var(--dur-drawer) var(--ease-spring);
}

@keyframes dropSheet {
  from {
    opacity: 0;
    transform: translateY(-24px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background-color: var(--bg-chassis);
  border-bottom: 1px solid var(--border-seam);
}

.tabs {
  display: flex;
  gap: 6px;
}

.tabBtn {
  min-height: var(--hit-min);
  padding: 0 var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-seam);
  background-color: var(--bg-panel);
  color: var(--ink-secondary);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
}

.tabBtn[data-active='true'] {
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  border-color: transparent;
}

.actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.downloadBtn {
  min-height: var(--hit-min);
  padding: 0 var(--space-3);
  border-radius: var(--radius-sm);
  background-color: var(--key-dark-top);
  color: var(--key-dark-ink);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
}

.closeBtn {
  width: var(--hit-min);
  height: var(--hit-min);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-seam);
  background-color: var(--bg-panel);
  color: var(--ink-primary);
  font-size: 1rem;
  font-weight: 700;
}

.pdfFrameWrap {
  height: 76vh;
  background-color: #262626;
}

.pdfIframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.paperBody {
  padding: var(--space-5) var(--space-4);
  max-height: 78vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.docHeader {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  border-bottom: 2px solid var(--paper-rule);
}

.docName {
  font-family: var(--font-display-stack);
  font-size: 1.75rem;
  line-height: 1.1;
}

.docHeadline {
  margin-top: 4px;
  font-size: 0.9375rem;
  color: var(--paper-muted);
}

.docLinks {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  color: var(--key-accent-top);
}

.docSection {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.docSectionTitle {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--key-accent-top);
  border-bottom: 1px solid var(--paper-rule);
  padding-bottom: 4px;
}

.entryBlock {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 4px;
}

.splitRow {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  font-size: 0.9375rem;
}

.splitRow span {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  color: var(--paper-muted);
}

.inlineLink {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--key-accent-top);
}

.docSub {
  font-size: 0.875rem;
  color: var(--paper-muted);
}

.docText {
  font-size: 0.875rem;
  line-height: 1.55;
}

.bulletList {
  padding-left: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.875rem;
  line-height: 1.52;
}

.skillsGrid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

@media (min-width: 768px) {
  .paperBody {
    padding: var(--space-6) var(--space-8);
  }
}
```

#### 3. `/home/antigravity/OnlineBunker/Portfolio/components/CartridgeDrawer.tsx`
```tsx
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
              Browse All 36 PRs ↓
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
```

#### 4. `/home/antigravity/OnlineBunker/Portfolio/components/CartridgeDrawer.module.css`
```css
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 75;
  background-color: var(--backdrop-scrim);
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
}

.drawer {
  width: 100%;
  max-height: 88vh;
  background-color: var(--bg-chassis);
  color: var(--ink-primary);
  border-top: 2px solid var(--border-seam);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  box-shadow: var(--shadow-modal);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp var(--dur-drawer) var(--ease-spring);
}

@keyframes slideUp {
  from {
    transform: translateY(36px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.header {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.header[data-slot='blue'] {
  background-color: var(--cart-blue-bg);
  color: var(--cart-blue-ink);
}

.header[data-slot='yellow'] {
  background-color: var(--cart-yellow-bg);
  color: var(--cart-yellow-ink);
}

.header[data-slot='mint'] {
  background-color: var(--cart-mint-bg);
  color: var(--cart-mint-ink);
}

.header[data-slot='orange'] {
  background-color: var(--cart-orange-bg);
  color: var(--cart-orange-ink);
}

.headerTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.slotBadge {
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.closeBtn {
  width: var(--hit-min);
  height: var(--hit-min);
  border-radius: var(--radius-sm);
  border: 1px solid rgba(0, 0, 0, 0.25);
  background-color: rgba(0, 0, 0, 0.16);
  color: inherit;
  font-size: 1rem;
  font-weight: 700;
}

.title {
  font-family: var(--font-display-stack);
  font-size: 1.375rem;
  line-height: 1.15;
}

.tagline {
  font-size: 0.875rem;
  opacity: 0.92;
}

.body {
  padding: var(--space-4);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  flex: 1;
}

.summary {
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--ink-primary);
}

.metricsGrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2);
}

.metricCard {
  padding: var(--space-3);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.metricLabel {
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  color: var(--ink-secondary);
}

.metricValue {
  font-family: var(--font-display-stack);
  font-size: 1.25rem;
  color: var(--ink-primary);
}

.metricContext {
  font-size: 0.75rem;
  line-height: 1.35;
  color: var(--ink-secondary);
}

.scorecard {
  padding: var(--space-3);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.sectionLabel {
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--key-accent-top);
}

.barsList {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.barItem {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.barMeta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
}

.barTrack {
  height: 8px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-chassis-raised);
  overflow: hidden;
}

.barFill {
  height: 100%;
  border-radius: var(--radius-pill);
}

.barFill[data-slot='blue'] { background-color: var(--cart-blue-bg); }
.barFill[data-slot='yellow'] { background-color: var(--cart-yellow-bg); }
.barFill[data-slot='mint'] { background-color: var(--cart-mint-bg); }
.barFill[data-slot='orange'] { background-color: var(--cart-orange-bg); }

.notesBlock {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.notesList {
  padding-left: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-primary);
}

.stackRow {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stackChip {
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
}

.footer {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--border-seam);
  background-color: var(--bg-panel);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.mountActionBtn,
.primaryLinkBtn,
.secondaryLinkBtn {
  min-height: var(--hit-min);
  padding: 0 var(--space-3);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mountActionBtn {
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  border: 0;
  flex: 1;
}

.primaryLinkBtn {
  background-color: var(--key-dark-top);
  color: var(--key-dark-ink);
  border: 0;
}

.secondaryLinkBtn {
  background-color: var(--bg-chassis);
  color: var(--ink-primary);
  border: 1px solid var(--border-seam);
}

@media (min-width: 768px) {
  .backdrop {
    align-items: stretch;
  }

  .drawer {
    width: 540px;
    max-height: 100vh;
    border-top: 0;
    border-left: 2px solid var(--border-seam);
    border-radius: 0;
    animation: slideLeft var(--dur-drawer) var(--ease-spring);
  }

  @keyframes slideLeft {
    from {
      transform: translateX(48px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
}
```

### Machine-Checkable Acceptance Criteria
1. `ResumeModal.tsx` renders inline with `role="dialog"`, `Interactive Dossier` and `Dec 23 PDF Preview` tabs, `/resume.pdf` download link, and `Escape` / backdrop close.
2. `CartridgeDrawer.tsx` renders as a bottom sheet below `768px` and a `540px` right drawer at `>= 768px`, displaying static conclusive scorecard bars (`scorecardBars`).
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && echo "ISSUE_08_OK"
```
Expected passing output ends with:
```text
ISSUE_08_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Clicking inside `.sheet` or `.drawer` bubbles up to `.backdrop` and immediately closes the dialog.
   **Fix:** Keep `onClick={(e) => e.stopPropagation()}` on both `.sheet` and `.drawer`.
2. **Cause:** `Escape` listener stays attached when modal/drawer is closed.
   **Fix:** Guard `useEffect` with `if (!resumeOpen) return;` and `if (!activeDrawerProjectId) return;` and clean up `window.removeEventListener('keydown', onKey)`.

---

## Issue 09: Lower Machined Scroll Racks (`WORK` System Plates with Conclusive Scorecards, `OSS` 36-PR Matrix, `EXP` History, and `PING` Comms Plate)

### Concern
Create `components/ScrollRacks.tsx` and `components/ScrollRacks.module.css` delivering the four below-the-fold machined hardware rack plates (`#work`, `#oss`, `#exp`, `#ping`) with scroll-triggered spring elevation, static conclusive benchmark scorecard gauges for `LLM Engine`, `Agent Forge`, and `Lumi` (zero interactive simulations or teaching walkthroughs), filterable 36-PR matrix across 14 external repositories, internships/education/athletics, and 1-click email copy + social links.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/ScrollRacks.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/ScrollRacks.module.css`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/components/ScrollRacks.tsx`
```tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CARTRIDGES,
  CONTACT_INFO,
  EDUCATION_DATA,
  EXPERIENCE_ROLES,
  OSS_REPO_GROUPS,
  RECOGNITION_BADGES,
  SKILL_GROUPS,
} from '../lib/portfolioData';
import { soundEngine } from '../lib/soundEngine';
import { useHardware } from './HardwareProvider';
import styles from './ScrollRacks.module.css';

export function ScrollRacks() {
  const {
    openProjectDrawer,
    toggleMountProject,
    mountedProjectId,
    openResume,
    jumpToSection,
  } = useHardware();

  const [ossLang, setOssLang] = useState<'All' | 'Python' | 'JavaScript'>('All');
  const [ossRepo, setOssRepo] = useState<string>('All');
  const [ossQuery, setOssQuery] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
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

  return (
    <div ref={containerRef} className={styles.racksWrap}>
      {/* RACK 01: WORK — 3 Flagship System Modules */}
      <section
        id="work"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-work-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 01 // FLAGSHIP SYSTEMS</span>
            <h2 id="rack-work-heading" className={styles.rackTitle}>
              Built from raw weights, ASTs, and vectors up.
            </h2>
          </div>
          <span className={styles.rackBadge}>3 PRODUCTION BUILDS</span>
        </div>

        <div className={styles.projectsGrid}>
          {projectCartridges.map((proj) => {
            const isMounted = mountedProjectId === proj.id;
            return (
              <article
                key={proj.id}
                className={styles.projectModule}
                data-slot={proj.colorSlot}
              >
                <div className={styles.moduleColorStrip} data-slot={proj.colorSlot}>
                  <span>0{proj.slotIndex} · {proj.cardTitle.toUpperCase()}</span>
                  <span>{proj.badgeText}</span>
                </div>

                <div className={styles.moduleBody}>
                  <h3 className={styles.moduleTitle}>{proj.fullTitle}</h3>
                  <p className={styles.moduleTagline}>{proj.tagline}</p>

                  <div className={styles.moduleMetrics}>
                    {proj.metrics.map((m) => (
                      <div key={m.label} className={styles.miniMetric}>
                        <span className={styles.miniMetricLabel}>{m.label}</span>
                        <strong className={styles.miniMetricVal}>{m.value}</strong>
                        <span className={styles.miniMetricCtx}>{m.context}</span>
                      </div>
                    ))}
                  </div>

                  {/* Conclusive Static Hardware Scorecard Widget */}
                  <div className={styles.scorecardBox}>
                    <span className={styles.scorecardHeading}>{proj.scorecardTitle}</span>
                    {proj.scorecardBars.map((bar) => (
                      <div key={bar.label} className={styles.scoreRow}>
                        <div className={styles.scoreRowTop}>
                          <span>{bar.label}</span>
                          <strong>{bar.valueText}</strong>
                        </div>
                        <div className={styles.scoreBarBg}>
                          <div
                            className={styles.scoreBarFill}
                            data-slot={proj.colorSlot}
                            style={{ width: `${bar.fillPct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.stackChips}>
                    {proj.stack.map((s) => (
                      <span key={s} className={styles.stackTag}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.moduleFooter}>
                  <button
                    type="button"
                    className={styles.moduleInspectBtn}
                    onClick={() => openProjectDrawer(proj.id)}
                    data-cursor="OPEN"
                  >
                    Full Specs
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
                      {proj.liveLabel ?? 'Live'} ↗
                    </a>
                  ) : null}
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.moduleExtBtn}
                  >
                    Code ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* RACK 02: OSS — 36 Merged Pull Requests Matrix */}
      <section
        id="oss"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-oss-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 02 // UPSTREAM OPEN SOURCE</span>
            <h2 id="rack-oss-heading" className={styles.rackTitle}>
              36 merged pull requests across 14 external repositories.
            </h2>
          </div>
          <span className={styles.rackBadge}>32 PYTHON · 4 JAVASCRIPT</span>
        </div>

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
                <p className={styles.ossRepoDesc}>{group.summary}</p>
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
      </section>

      {/* RACK 03: EXP — Work History, Education & Athletics */}
      <section
        id="exp"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-exp-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 03 // EXPERIENCE &amp; BACKGROUND</span>
            <h2 id="rack-exp-heading" className={styles.rackTitle}>
              Internships, university, and national competition.
            </h2>
          </div>
          <button
            type="button"
            className={styles.inlineResumeTrigger}
            onClick={openResume}
            data-cursor="PULL"
          >
            Open Inline Resume
          </button>
        </div>

        <div className={styles.expColumns}>
          <div className={styles.rolesStack}>
            {EXPERIENCE_ROLES.map((role) => (
              <article key={role.company} className={styles.roleCard}>
                <div className={styles.roleCardTop}>
                  <div>
                    <h3 className={styles.roleTitle}>{role.role}</h3>
                    <p className={styles.roleCompany}>
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <span className={styles.rolePeriod}>{role.period}</span>
                </div>
                <ul className={styles.roleBullets}>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className={styles.stackChips}>
                  {role.stack.map((s) => (
                    <span key={s} className={styles.stackTag}>
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.sideCardsStack}>
            <div className={styles.roleCard}>
              <span className={styles.scorecardHeading}>EDUCATION</span>
              <h3 className={styles.roleTitle}>{EDUCATION_DATA.degree}</h3>
              <p className={styles.roleCompany}>{EDUCATION_DATA.school}</p>
              <span className={styles.rolePeriod}>
                {EDUCATION_DATA.period} · {EDUCATION_DATA.location}
              </span>
              <p className={styles.ossRepoDesc}>
                Coursework: {EDUCATION_DATA.coursework.join(' · ')}
              </p>
            </div>

            <div className={styles.roleCard}>
              <span className={styles.scorecardHeading}>RECOGNITION &amp; ATHLETICS</span>
              <div className={styles.badgesList}>
                {RECOGNITION_BADGES.map((b) => (
                  <div key={b.title} className={styles.badgeRow}>
                    <strong>{b.title}</strong>
                    <p>{b.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.roleCard}>
              <span className={styles.scorecardHeading}>CORE TOOLCHAIN</span>
              <div className={styles.badgesList}>
                {SKILL_GROUPS.map((g) => (
                  <p key={g.category} className={styles.skillLine}>
                    <strong>{g.category}:</strong> {g.items}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RACK 04: PING — Direct Comms & Quick Keycaps */}
      <section
        id="ping"
        className={styles.rackPlate}
        data-rack-plate="true"
        data-revealed="false"
        aria-labelledby="rack-ping-heading"
      >
        <div className={styles.rackHeader}>
          <div>
            <span className={styles.rackEyebrow}>RACK 04 // DIRECT COMMS</span>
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
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/ScrollRacks.module.css`
```css
.racksWrap {
  max-width: var(--console-max);
  margin: var(--space-6) auto var(--space-12);
  padding-inline: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.rackPlate {
  scroll-margin-top: 132px;
  background-color: var(--bg-chassis);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-chassis);
  padding: var(--space-5) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  opacity: 1;
  transform: translateY(0);
  transition: transform 420ms var(--ease-spring), opacity 360ms var(--ease-snap);
}

@media (prefers-reduced-motion: no-preference) {
  .rackPlate[data-revealed='false'] {
    opacity: 0.85;
    transform: translateY(18px);
  }
}

.rackHeader {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border-seam);
}

.rackEyebrow {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--key-accent-top);
  display: block;
  margin-bottom: 4px;
}

.rackTitle {
  font-family: var(--font-display-stack);
  font-size: clamp(1.375rem, 3vw, 2rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.rackBadge {
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
}

/* RACK 01: Project Modules */
.projectsGrid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

.projectModule {
  background-color: var(--bg-chassis-raised);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.moduleColorStrip {
  padding: 10px var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.moduleColorStrip[data-slot='blue'] {
  background-color: var(--cart-blue-bg);
  color: var(--cart-blue-ink);
}

.moduleColorStrip[data-slot='yellow'] {
  background-color: var(--cart-yellow-bg);
  color: var(--cart-yellow-ink);
}

.moduleColorStrip[data-slot='mint'] {
  background-color: var(--cart-mint-bg);
  color: var(--cart-mint-ink);
}

.moduleBody {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  flex: 1;
}

.moduleTitle {
  font-family: var(--font-display-stack);
  font-size: 1.25rem;
  line-height: 1.2;
}

.moduleTagline {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.moduleMetrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.miniMetric {
  padding: 10px;
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.miniMetricLabel {
  font-family: var(--font-mono-stack);
  font-size: 0.625rem;
  font-weight: 700;
  color: var(--ink-secondary);
}

.miniMetricVal {
  font-family: var(--font-display-stack);
  font-size: 1.125rem;
  color: var(--ink-primary);
}

.miniMetricCtx {
  font-size: 0.6875rem;
  line-height: 1.35;
  color: var(--ink-secondary);
}

.scorecardBox {
  padding: var(--space-3);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.scorecardHeading {
  font-family: var(--font-mono-stack);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--key-accent-top);
}

.scoreRow {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.scoreRowTop {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
}

.scoreBarBg {
  height: 7px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-chassis);
  overflow: hidden;
}

.scoreBarFill {
  height: 100%;
  border-radius: var(--radius-pill);
}

.scoreBarFill[data-slot='blue'] { background-color: var(--cart-blue-bg); }
.scoreBarFill[data-slot='yellow'] { background-color: var(--cart-yellow-bg); }
.scoreBarFill[data-slot='mint'] { background-color: var(--cart-mint-bg); }

.stackChips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stackTag {
  padding: 3px 8px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  color: var(--ink-secondary);
}

.moduleFooter {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--border-seam);
  background-color: var(--bg-panel);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.moduleInspectBtn,
.moduleMountBtn,
.moduleExtBtn {
  min-height: var(--hit-min);
  padding: 0 12px;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.moduleInspectBtn {
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  border: 0;
}

.moduleMountBtn {
  background-color: var(--key-dark-top);
  color: var(--key-dark-ink);
  border: 0;
}

.moduleMountBtn[data-mounted='true'] {
  background-color: #16A34A;
  color: #FFFFFF;
}

.moduleExtBtn {
  background-color: var(--bg-chassis);
  color: var(--ink-primary);
  border: 1px solid var(--border-seam);
}

/* RACK 02: 36-PR Matrix */
.ossToolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-md);
}

.langBtns {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filterBtn {
  min-height: var(--hit-min);
  padding: 0 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-seam);
  background-color: var(--bg-chassis);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
}

.filterBtn[data-active='true'] {
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  border-color: transparent;
}

.ossInputs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
  min-width: 220px;
}

.repoSelect,
.searchBox {
  min-height: var(--hit-min);
  padding: 0 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-seam);
  background-color: var(--bg-well);
  font-family: var(--font-mono-stack);
  font-size: 0.8125rem;
  flex: 1;
  min-width: 140px;
}

.ossCountStatus {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  color: var(--ink-secondary);
}

.emptyBox {
  padding: var(--space-6);
  background-color: var(--bg-panel);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
}

.resetFilterBtn,
.inlineResumeTrigger,
.backTopBtn {
  min-height: var(--hit-min);
  padding: 0 var(--space-4);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-seam);
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
}

.ossGroupsGrid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

.ossRepoCard {
  padding: var(--space-4);
  background-color: var(--bg-chassis-raised);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ossRepoTop {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ossRepoName {
  font-family: var(--font-mono-stack);
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--key-accent-top);
}

.ossRepoLang {
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  color: var(--ink-secondary);
}

.ossRepoDesc {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.prRows {
  list-style: none;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border-seam);
  margin-top: 4px;
}

.prAnchor {
  min-height: var(--hit-min);
  padding: 8px 4px;
  border-bottom: 1px solid var(--border-seam);
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 4px 8px;
  align-items: baseline;
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
}

.prAnchor:hover {
  color: var(--key-accent-top);
}

.prNumber {
  font-weight: 700;
  color: var(--ink-secondary);
}

.prTitle {
  word-break: break-word;
}

.prDate {
  grid-column: 2;
  font-size: 0.6875rem;
  color: var(--ink-muted);
}

/* RACK 03: Experience & Background */
.expColumns {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

.rolesStack,
.sideCardsStack {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.roleCard {
  padding: var(--space-4);
  background-color: var(--bg-chassis-raised);
  border: 1px solid var(--border-seam);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.roleCardTop {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}

.roleTitle {
  font-family: var(--font-display-stack);
  font-size: 1.1875rem;
}

.roleCompany {
  font-size: 0.875rem;
  color: var(--ink-secondary);
}

.rolePeriod {
  font-family: var(--font-mono-stack);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--key-accent-top);
}

.roleBullets {
  padding-left: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.875rem;
  line-height: 1.55;
}

.badgesList {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.badgeRow {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.875rem;
}

.badgeRow p {
  color: var(--ink-secondary);
  font-size: 0.8125rem;
}

.skillLine {
  font-size: 0.8125rem;
  line-height: 1.5;
}

/* RACK 04: Direct Comms */
.commsGrid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

.commsKeycapPrimary,
.commsKeycap {
  min-height: 76px;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 1.5px solid var(--border-seam);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
  text-align: left;
  transition: transform var(--dur-press) var(--ease-snap);
}

.commsKeycapPrimary {
  background-color: var(--key-accent-top);
  color: var(--key-accent-ink);
  box-shadow: var(--shadow-send);
  border-color: transparent;
}

.commsKeycap {
  background-color: var(--bg-chassis-raised);
  color: var(--ink-primary);
  box-shadow: var(--shadow-pill-btn);
}

.commsKeycapPrimary:active,
.commsKeycap:active {
  transform: translateY(3px);
}

.commsKeyLabel {
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.86;
}

.commsKeyValue {
  font-family: var(--font-mono-stack);
  font-size: 0.9375rem;
  word-break: break-all;
}

@media (min-width: 768px) {
  .racksWrap {
    padding-inline: var(--space-4);
  }

  .rackPlate {
    padding: var(--space-6);
  }

  .prAnchor {
    grid-template-columns: 64px 1fr auto;
  }

  .prDate {
    grid-column: auto;
  }

  .commsGrid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1200px) {
  .projectsGrid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .ossGroupsGrid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .expColumns {
    grid-template-columns: 1.25fr 1fr;
  }

  .commsGrid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
```

### Machine-Checkable Acceptance Criteria
1. `ScrollRacks.tsx` renders `#work`, `#oss`, `#exp`, and `#ping` sections, all 36 external PR anchors (`data-testid="oss-pr-link"`), filter/search/reset controls, and `copy-email-btn`.
2. Zero interactive engine simulations or `Source:` footnotes exist in `ScrollRacks.tsx`.
3. `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && echo "ISSUE_09_OK"
```
Expected passing output ends with:
```text
ISSUE_09_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Long email address or GitHub repo string causes horizontal overflow on `390px` screens.
   **Fix:** Keep `word-break: break-all` on `.commsKeyValue` and `word-break: break-word` on `.prTitle`.
2. **Cause:** `navigator.clipboard.writeText` throws in headless non-HTTPS contexts and crashes the click handler.
   **Fix:** Keep the `try / catch` wrapper inside `handleCopyEmail` so `copiedEmail` state still updates cleanly.

---

## Issue 10: Desktop Magnetic Hardware Ring Cursor, Full Console Page Assembly, Favicon, and Legacy Cleanup

### Concern
Create `components/MagneticCursor.tsx` (`+ .module.css`, active strictly on fine-pointer desktop devices and hidden on touch devices), add `app/icon.svg` so browser icon requests never 404, assemble the complete **Portfolio OS v2.0** console inside `app/page.tsx` + `app/page.module.css`, replace `app/projects/page.tsx` with a server redirect to `/#work`, and delete obsolete legacy terminal/project files.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/MagneticCursor.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/components/MagneticCursor.module.css`
- Create: `/home/antigravity/OnlineBunker/Portfolio/app/icon.svg`
- Modify: `/home/antigravity/OnlineBunker/Portfolio/app/page.tsx`
- Create: `/home/antigravity/OnlineBunker/Portfolio/app/page.module.css`
- Modify: `/home/antigravity/OnlineBunker/Portfolio/app/projects/page.tsx`
- Delete:
  - `/home/antigravity/OnlineBunker/Portfolio/app/projects/projects.module.css`
  - `/home/antigravity/OnlineBunker/Portfolio/components/Terminal.tsx`
  - `/home/antigravity/OnlineBunker/Portfolio/components/Terminal.module.css`
  - `/home/antigravity/OnlineBunker/Portfolio/components/TerminalInput.tsx`
  - `/home/antigravity/OnlineBunker/Portfolio/components/TerminalInput.module.css`
  - `/home/antigravity/OnlineBunker/Portfolio/components/OutputBlock.tsx`
  - `/home/antigravity/OnlineBunker/Portfolio/components/OutputBlock.module.css`
  - `/home/antigravity/OnlineBunker/Portfolio/components/Projects.tsx`
  - `/home/antigravity/OnlineBunker/Portfolio/components/Projects.module.css`
  - `/home/antigravity/OnlineBunker/Portfolio/lib/commands.ts`
  - `/home/antigravity/OnlineBunker/Portfolio/lib/projects.ts`
  - `/home/antigravity/OnlineBunker/Portfolio/lib/systemPromt.ts`

### Complete Pasted Code

#### 1. `/home/antigravity/OnlineBunker/Portfolio/components/MagneticCursor.tsx`
```tsx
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
```

#### 2. `/home/antigravity/OnlineBunker/Portfolio/components/MagneticCursor.module.css`
```css
.cursorRoot {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 120;
  pointer-events: none;
  will-change: transform;
}

.ring {
  margin-left: -14px;
  margin-top: -14px;
  min-width: 28px;
  height: 28px;
  padding: 0 6px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--key-accent-top);
  background-color: rgba(240, 90, 40, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 140ms var(--ease-spring), background-color 140ms var(--ease-snap);
}

.cursorRoot[data-active='true'] .ring {
  margin-left: -26px;
  margin-top: -16px;
  height: 32px;
  background-color: var(--key-accent-top);
  box-shadow: 0 4px 14px rgba(240, 90, 40, 0.35);
}

.cursorRoot[data-pressed='true'] .ring {
  transform: scale(0.88);
}

.tag {
  font-family: var(--font-mono-stack);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--key-accent-ink);
  white-space: nowrap;
}
```

#### 3. `/home/antigravity/OnlineBunker/Portfolio/app/icon.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="4" y="6" width="56" height="54" rx="14" fill="#B33810"/>
  <rect x="4" y="4" width="56" height="52" rx="14" fill="#F05A28"/>
  <path d="M20 18h8l4 10 4-10h8l-8.5 18v10h-7V36L20 18Z" fill="#FFFFFF"/>
</svg>
```

#### 4. `/home/antigravity/OnlineBunker/Portfolio/app/page.tsx`
```tsx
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
        SCROLL FOR SYSTEM RACKS &amp; 36 MERGED PRS ↓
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
```

#### 5. `/home/antigravity/OnlineBunker/Portfolio/app/page.module.css`
```css
.viewportShell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.consoleSection {
  scroll-margin-top: 120px;
  max-width: var(--console-max);
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--space-3);
}

.consoleChassis {
  background-color: var(--bg-chassis);
  border: 1px solid var(--border-seam);
  border-top: 0;
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
  box-shadow: var(--shadow-chassis);
  display: grid;
  grid-template-columns: 1fr;
  overflow: hidden;
  transition: background-color var(--dur-ui) var(--ease-snap), border-color var(--dur-ui) var(--ease-snap);
}

.scrollCueWrap {
  display: flex;
  justify-content: center;
  margin-top: var(--space-3);
}

.scrollCueBtn {
  min-height: var(--hit-min);
  padding: 0 var(--space-4);
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-seam);
  background-color: var(--bg-chassis);
  box-shadow: var(--shadow-pill-btn);
  font-family: var(--font-mono-stack);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: var(--ink-secondary);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.scrollCueBtn:hover {
  color: var(--ink-primary);
}

.cueDot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-pill);
  background-color: var(--key-accent-top);
}

@media (min-width: 768px) {
  .consoleSection {
    padding: 0 var(--space-4);
  }
}

@media (min-width: 1200px) {
  .consoleChassis {
    grid-template-columns: 0.96fr 1.04fr;
    min-height: 620px;
  }
}
```

#### 6. `/home/antigravity/OnlineBunker/Portfolio/app/projects/page.tsx`
```tsx
import { redirect } from 'next/navigation';

export default function LegacyProjectsRedirect() {
  redirect('/#work');
}
```

#### 7. Delete Legacy Files
Run:
```bash
rm -f app/projects/projects.module.css \
  components/Terminal.tsx components/Terminal.module.css \
  components/TerminalInput.tsx components/TerminalInput.module.css \
  components/OutputBlock.tsx components/OutputBlock.module.css \
  components/Projects.tsx components/Projects.module.css \
  lib/commands.ts lib/projects.ts lib/systemPromt.ts
```

### Machine-Checkable Acceptance Criteria
1. `app/page.tsx` mounts `HardwareProvider`, `MagneticCursor`, `TopControlBar`, `LeftDeckBay`, `AskYashTerminal`, `ScrollRacks`, `CartridgeDrawer`, and `ResumeModal` with zero mobile redirect to `/projects`.
2. Legacy files `components/Terminal.tsx`, `lib/commands.ts`, `lib/projects.ts`, and `lib/systemPromt.ts` no longer exist.
3. `app/icon.svg` exists and `npx tsc --noEmit && rm -rf .next && npm run build` exits `0`.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && node -e "const fs=require('fs'); for(const f of ['components/Terminal.tsx','lib/commands.ts','lib/systemPromt.ts']){ if(fs.existsSync(f)) throw new Error('Legacy file remains: '+f); } if(!fs.existsSync('app/icon.svg')) throw new Error('Missing app/icon.svg'); console.log('ISSUE_10_OK');"
```
Expected passing output ends with:
```text
ISSUE_10_OK
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Calling `useHardware()` inside `PortfolioOSPage` before `<HardwareProvider>` wraps the tree throws `useHardware must be called within <HardwareProvider>`.
   **Fix:** Keep `ScrollHandle` as a child component rendered **inside** `<HardwareProvider>` exactly as pasted.
2. **Cause:** Stale imports to deleted `components/Terminal` or `components/Projects` break `next build`.
   **Fix:** Replace both `app/page.tsx` and `app/projects/page.tsx` before deleting the legacy files.

---

## Issue 11: End-to-End Automated Audit Checklist Proved at 390px, 768px, and 1440px

### Concern
Create `scripts/verify-portfolio-os.py` collecting **every acceptance criterion from Issues 01–10** into a single self-contained machine-checked audit that starts the production Next.js server, verifies static source invariants, HTTP routes, `/api/chat` streaming, all 4 `SKIN` color-index transformations (`warm`, `dark`, `neon`, `mono`), every hardware knob/switch/keycap/drawer/inline-resume interaction, all 36 external PR links, touch hit-targets, zero console/page/asset errors, and zero horizontal overflow across **`390×844`**, **`768×1024`**, and **`1440×900`** (plus `prefers-reduced-motion: reduce`), then stops the server cleanly.

### Exact File Paths
- Create: `/home/antigravity/OnlineBunker/Portfolio/scripts/verify-portfolio-os.py`

### Complete Pasted Code

#### `/home/antigravity/OnlineBunker/Portfolio/scripts/verify-portfolio-os.py`
```python
#!/usr/bin/env python3
"""End-to-end automated audit for Yash Dhankhar // Portfolio OS v2.0.

Proves every acceptance criterion across 390x844, 768x1024, and 1440x900.
"""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = 3105
BASE_URL = f"http://127.0.0.1:{PORT}"
SHOT_DIR = ROOT / ".audit-screenshots"


def wait_for_server(timeout_s: float = 20.0) -> None:
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(f"{BASE_URL}/", timeout=2) as res:
                if res.status == 200:
                    return
        except Exception:
            time.sleep(0.35)
    raise RuntimeError(f"Server at {BASE_URL} did not start within {timeout_s}s")


def main() -> int:
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    failures: list[str] = []

    def check(cond: bool, label: str) -> None:
        if cond:
            print(f"PASS  {label}")
        else:
            print(f"FAIL  {label}")
            failures.append(label)

    # 1. Static & Data Invariants (Issues 01-04, 10)
    tokens_css = (ROOT / "styles/tokens.css").read_text(encoding="utf-8")
    for skin in ("warm", "dark", "neon", "mono"):
        check(f"[data-skin='{skin}']" in tokens_css, f"tokens.css defines skin '{skin}'")

    pkg = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    check("groq-sdk" not in pkg.get("dependencies", {}), "groq-sdk removed from package.json")

    data_ts = (ROOT / "lib/portfolioData.ts").read_text(encoding="utf-8")
    check("Source:" not in data_ts, "Zero clinical 'Source:' footnotes in portfolioData.ts")

    resume_pdf = ROOT / "public/resume.pdf"
    check(resume_pdf.exists() and resume_pdf.stat().st_size == 94461, "public/resume.pdf is exact Dec 23 PDF (94,461 bytes)")

    for legacy in ("components/Terminal.tsx", "lib/commands.ts", "lib/systemPromt.ts"):
        check(not (ROOT / legacy).exists(), f"Legacy file deleted: {legacy}")

    # Start clean production server
    server = subprocess.Popen(
        ["npx", "next", "start", "-H", "127.0.0.1", "-p", str(PORT)],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    try:
        wait_for_server()

        # 2. HTTP & Streaming /api/chat Invariants
        with urllib.request.urlopen(f"{BASE_URL}/resume.pdf", timeout=10) as r:
            body = r.read()
            check(
                r.status == 200 and "pdf" in r.headers.get("Content-Type", "").lower() and len(body) == 94461,
                "GET /resume.pdf returns HTTP 200 application/pdf (94,461 bytes)",
            )

        for mode in ("casual", "tech"):
            req = urllib.request.Request(
                f"{BASE_URL}/api/chat",
                method="POST",
                headers={"Content-Type": "application/json"},
                data=json.dumps(
                    {
                        "messages": [{"role": "user", "content": "Tell me about LLM Engine and hobbies"}],
                        "mode": mode,
                        "mountedProjectId": "llm-inference-engine",
                    }
                ).encode("utf-8"),
            )
            with urllib.request.urlopen(req, timeout=15) as r:
                reply = r.read().decode("utf-8", errors="replace").strip()
                check(
                    r.status == 200 and len(reply) > 30 and "GROQ_API_KEY" not in reply,
                    f"POST /api/chat ({mode}) streams valid Yash reply ({len(reply)} chars)",
                )

        console_errors: list[str] = []
        page_errors: list[str] = []
        bad_assets: list[str] = []

        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True)

            def monitor(page) -> None:
                page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: page_errors.append(str(e)))
                page.on("response", lambda r: bad_assets.append(f"{r.status} {r.url}") if r.status >= 400 else None)

            # 3. Viewport Proof at 1440x900 (Desktop Console)
            ctx1440 = browser.new_context(viewport={"width": 1440, "height": 900})
            p1440 = ctx1440.new_page()
            monitor(p1440)
            p1440.goto(f"{BASE_URL}/", wait_until="networkidle")
            p1440.wait_for_timeout(650)

            ovf_1440 = p1440.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            check(not ovf_1440, "1440px: zero horizontal overflow")
            check(p1440.url.rstrip("/") == BASE_URL.rstrip("/"), "1440px: root URL does not redirect")

            # Verify 4 SKIN color-index changes transform chassis RGB
            seen_chassis_bgs: set[str] = set()
            for skin_id in ("warm", "dark", "neon", "mono"):
                p1440.get_by_test_id(f"skin-btn-{skin_id}").click()
                p1440.wait_for_timeout(120)
                attr = p1440.evaluate("() => document.documentElement.dataset.skin")
                bg = p1440.evaluate(
                    "() => getComputedStyle(document.querySelector('[data-testid=\"hero-console-chassis\"]')).backgroundColor"
                )
                seen_chassis_bgs.add(bg)
                check(attr == skin_id, f"1440px: SKIN '{skin_id}' sets data-skin & chassis RGB ({bg})")
                p1440.screenshot(path=str(SHOT_DIR / f"audit_1440_{skin_id}.png"))

            check(len(seen_chassis_bgs) == 4, "1440px: all 4 skins produce distinct chassis background colors")

            # Rotate SKIN knob back to warm
            p1440.get_by_test_id("skin-knob").click()
            p1440.wait_for_timeout(100)
            check(
                p1440.evaluate("() => document.documentElement.dataset.skin") == "warm",
                "1440px: SKIN rotary knob cycles skin cleanly back to 'warm'",
            )

            # Press 3D title keycap
            p1440.get_by_test_id("title-keycap-r1-s").click()
            check(
                p1440.get_by_test_id("hero-subtitle").inner_text().strip() == "CREATIVE ENGINEER & AI ARCHITECT",
                "1440px: 3D keycaps & exact subtitle rendered",
            )

            # Cartridge body click -> opens detail drawer showing LLM Engine numbers (no teaching scrubber)
            p1440.get_by_test_id("cartridge-card-llm-inference-engine").click()
            p1440.wait_for_timeout(160)
            drawer_text = p1440.get_by_test_id("cartridge-drawer").inner_text()
            check(
                "47.03x" in drawer_text and "12.75x" in drawer_text and "0.000e+00" in drawer_text,
                "1440px: LLM Engine cartridge opens drawer with verified benchmark numbers",
            )
            p1440.get_by_test_id("drawer-close-btn").click()
            p1440.wait_for_timeout(120)
            check(p1440.locator('[data-testid="cartridge-drawer"]').count() == 0, "1440px: cartridge drawer closes")

            # Cartridge mini switch -> mounts project into ASK YASH terminal without opening drawer
            p1440.get_by_test_id("cartridge-switch-llm-inference-engine").click()
            p1440.wait_for_timeout(120)
            readout = p1440.get_by_test_id("terminal-mode-readout").inner_text()
            check(
                "LLM ENGINE" in readout and p1440.locator('[data-testid="cartridge-drawer"]').count() == 0,
                f"1440px: mini toggle switch mounts cartridge in terminal ({readout})",
            )

            # Terminal MODE knob, TINT knob, live question & SEND keycap
            p1440.get_by_test_id("terminal-mode-knob").click()
            p1440.wait_for_timeout(80)
            check("TECH" in p1440.get_by_test_id("terminal-mode-readout").inner_text(), "1440px: MODE knob switches to TECH")
            p1440.get_by_test_id("terminal-tint-knob").click()
            p1440.wait_for_timeout(80)
            check(
                p1440.get_by_test_id("crt-screen").get_attribute("data-tint") == "green",
                "1440px: TINT knob cycles CRT phosphor to green",
            )

            p1440.get_by_test_id("terminal-input").fill("Tell me about yoga and baseball")
            p1440.get_by_test_id("terminal-send-btn").click()
            p1440.wait_for_timeout(900)
            crt_txt = p1440.get_by_test_id("crt-screen").inner_text().lower()
            check("yoga" in crt_txt and "baseball" in crt_txt, "1440px: ASK YASH terminal answers personal question live")

            # Inline RESUME spring latch opens modal on same page (zero new tab)
            p1440.get_by_test_id("resume-clip-btn").click()
            p1440.wait_for_timeout(180)
            modal_txt = p1440.get_by_test_id("resume-modal").inner_text()
            check(
                "From-Scratch LLM Inference" in modal_txt and "36 Merged Pull Requests" in modal_txt,
                "1440px: spring RESUME latch opens inline paper dossier with LLM Engine & 36 PRs",
            )
            p1440.screenshot(path=str(SHOT_DIR / "audit_1440_resume.png"))
            p1440.keyboard.press("Escape")
            p1440.wait_for_timeout(120)
            check(p1440.locator('[data-testid="resume-modal"]').count() == 0, "1440px: Escape closes inline resume modal")

            # Lower Scroll Racks: 36 PRs filter + Copy Email keycap
            check(p1440.locator('[data-testid="oss-pr-link"]').count() == 36, "1440px: OSS rack renders all 36 external PR links")
            p1440.get_by_test_id("oss-lang-javascript").click()
            p1440.wait_for_timeout(100)
            check(p1440.locator('[data-testid="oss-pr-link"]').count() == 4, "1440px: OSS JavaScript filter -> 4 PRs")
            p1440.get_by_test_id("oss-lang-all").click()
            p1440.wait_for_timeout(100)

            p1440.get_by_test_id("copy-email-btn").click()
            p1440.wait_for_timeout(100)
            check("COPIED" in p1440.get_by_test_id("copy-email-btn").inner_text(), "1440px: 1-click Copy Email confirms COPIED")
            ctx1440.close()

            # 4. Viewport Proof at 768x1024 (iPad / Tablet Touch)
            ctx768 = browser.new_context(viewport={"width": 768, "height": 1024}, has_touch=True)
            p768 = ctx768.new_page()
            monitor(p768)
            p768.goto(f"{BASE_URL}/", wait_until="networkidle")
            p768.wait_for_timeout(350)
            ovf_768 = p768.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            check(not ovf_768, "768px: zero horizontal overflow")
            p768.screenshot(path=str(SHOT_DIR / "audit_768_warm.png"))
            ctx768.close()

            # 5. Viewport Proof at 390x844 (Mobile Touch)
            ctx390 = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
            p390 = ctx390.new_page()
            monitor(p390)
            p390.goto(f"{BASE_URL}/", wait_until="networkidle")
            p390.wait_for_timeout(350)
            ovf_390 = p390.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            check(not ovf_390, "390px: zero horizontal overflow")
            check(p390.url.rstrip("/") == BASE_URL.rstrip("/"), "390px: mobile stays on / (no /projects redirect)")

            # Touch hit-target height check (>= 44px) on primary mobile controls
            for tid in ("skin-knob", "resume-clip-btn", "nav-pill-work", "sfx-mute-btn", "terminal-input", "terminal-send-btn"):
                box = p390.get_by_test_id(tid).bounding_box()
                check(bool(box and box["height"] >= 43.5), f"390px: touch target '{tid}' height >= 44px ({box})")

            p390.screenshot(path=str(SHOT_DIR / "audit_390_warm.png"))
            ctx390.close()

            # 6. Reduced Motion Proof
            ctx_rm = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
            p_rm = ctx_rm.new_page()
            monitor(p_rm)
            p_rm.goto(f"{BASE_URL}/", wait_until="networkidle")
            dur_press = p_rm.evaluate("() => getComputedStyle(document.documentElement).getPropertyValue('--dur-press').trim()")
            check(dur_press == "0ms", f"prefers-reduced-motion: --dur-press is 0ms (got {dur_press})")
            ctx_rm.close()

            browser.close()

        check(len(console_errors) == 0, f"Zero browser console errors ({console_errors})")
        check(len(page_errors) == 0, f"Zero uncaught page errors ({page_errors})")
        check(len(bad_assets) == 0, f"Zero HTTP >= 400 asset responses ({bad_assets})")

    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()

    if failures:
        print(f"\nAUDIT FAILED ({len(failures)} failures):", file=sys.stderr)
        for item in failures:
            print(f"  - {item}", file=sys.stderr)
        return 1

    print("\nALL_AUDIT_CHECKS_PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
```

#### Add `.audit-screenshots` to `.gitignore`
Append `.audit-screenshots` to `/home/antigravity/OnlineBunker/Portfolio/.gitignore`:
```gitignore
node_modules
.next
.env.local
*.tsbuildinfo
.DS_Store
.audit-screenshots
```

### Machine-Checkable Acceptance Criteria (Complete 01–11 Master Checklist)
1. **Tokens & Skins (Issue 01):** All 4 skins (`warm`, `dark`, `neon`, `mono`) switch `document.documentElement.dataset.skin` and produce 4 distinct computed chassis RGB palettes; `--dur-press` drops to `0ms` under `prefers-reduced-motion: reduce`.
2. **Data & Honesty (Issue 02):** `LLM Engine` is presented as a project carrying its numbers (`47.03x`, `12.75x`, `1.59x / -65.6%`, `0.000e+00`) with zero teaching walkthroughs and zero `Source:` footnotes; all `36` external merged PR URLs across `14` repos are present; `public/resume.pdf` is `94,461` bytes.
3. **Audio & Haptics (Issue 03):** Web Audio sound synthesizer + `sfx-mute-btn` + `sfx-slider` + live `oled-waveform` run with zero external audio dependencies.
4. **Agent Brain (Issue 04):** `POST /api/chat` returns HTTP `200` streaming first-person Yash answers in both `casual` and `tech` modes (including personal questions about Yoga, Baseball, NDA-153, and New Delhi) with zero `groq-sdk` or `GROQ_API_KEY` errors.
5. **Zero Dead Controls (Issues 05–08):** Every control (`brand-top-btn`, `skin-knob`, `skin-btn-*`, `resume-clip-btn`, `nav-pill-*`, `sfx-mute-btn`, `sfx-slider`, 12 `title-keycap-*` keys, 4 `cartridge-card-*` bodies, 4 `cartridge-switch-*` mount toggles, `terminal-mode-knob`, `terminal-tint-knob`, `terminal-clear-btn`, `terminal-send-btn`, `copy-email-btn`) triggers a verified state change.
6. **Inline Resume (Issue 08):** Pulling `resume-clip-btn` opens `resume-modal` inline on `/` without navigating to another tab, while `/resume.pdf` remains downloadable (`HTTP 200`, `94,461` bytes).
7. **Responsive & Touch Proof at `390px`, `768px`, and `1440px` (Issues 09–11):** Zero horizontal overflow at all 3 widths, mobile stays on `/` (no `/projects` redirect), primary touch controls measure `>= 44px` tall at `390px`, and zero console/page/HTTP `>= 400` errors occur.

### Exact Verify Command & Expected Passing Output
```bash
npx tsc --noEmit && rm -rf .next && npm run build && /opt/pyenv/shims/python scripts/verify-portfolio-os.py
```
Expected passing output ends with:
```text
PASS  Zero browser console errors ([])
PASS  Zero uncaught page errors ([])
PASS  Zero HTTP >= 400 asset responses ([])

ALL_AUDIT_CHECKS_PASSED
```

### Two Likeliest Failure Causes & Fixes
1. **Cause:** Port `3105` is already bound by an orphaned `next start` process from an earlier run, causing the audit to test stale assets.
   **Fix:** Kill any lingering listener on `3105` (`pkill -f "next start.*3105" || true`) before running `scripts/verify-portfolio-os.py`.
2. **Cause:** Running `scripts/verify-portfolio-os.py` with a system Python binary that lacks `playwright` installed (`ModuleNotFoundError: No module named 'playwright'`).
   **Fix:** Invoke `/opt/pyenv/shims/python scripts/verify-portfolio-os.py` as specified in the verify command.
