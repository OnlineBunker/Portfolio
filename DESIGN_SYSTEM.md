# Portfolio Design System & Engineering Rules

Status: **Pass 4 audited** — governs `/home/antigravity/OnlineBunker/Portfolio`.

## 1. Concept

> **The site behaves like the system I build.**

Restrained dark editorial-instrument layout. One scroll-scrubbed figure drawn from [`llm-inference-engine`](https://github.com/OnlineBunker/llm-inference-engine) Milestone 3 — a continuous batching timeline where 8 variable-length prompts arrive, get admitted mid-batch across 4 slots, and allocate, re-read, and free 16-token KV-cache blocks from a paged block table — carries the visual memory of the site. Everything else stays quiet so that figure holds focus.

## 2. Color Tokens

Use **only** these six hex values. No secondary accent colors (no cyan, emerald, red, purple, or blue status dots, chips, or badges).

| Token | Hex | Role |
| --- | --- | --- |
| `--bg` | `#0A0A0B` | Page canvas |
| `--surface` | `#141416` | Panels, tables, figure container, cards |
| `--text` | `#F2F2F0` | Primary ink, headings, active values |
| `--muted` | `#8A8A86` | Secondary ink, captions, metadata, denominators |
| `--border` | `#232326` | 1px structural hairlines and dividers |
| `--accent` | `#F59E0B` | Single accent — sampled verbatim from `--amber: #F59E0B` in `OnlineBunker/llm-inference-engine/docs/styles.css` and `docs/app.js` (line 296) |

One derived translucent tint of the same accent is permitted strictly for active block fills inside the hero figure and active row outlines: `--accent-tint: rgba(245, 158, 11, 0.12)`.

### Verified WCAG Contrast Ratios

| Foreground | Background | Ratio | Target |
| --- | --- | --- | --- |
| `#F2F2F0` | `#0A0A0B` | `17.65:1` | >= 4.5:1 AA (body), >= 3:1 (large) |
| `#F2F2F0` | `#141416` | `16.41:1` | >= 4.5:1 AA (body), >= 3:1 (large) |
| `#8A8A86` | `#0A0A0B` | `5.71:1` | >= 4.5:1 AA (body) |
| `#8A8A86` | `#141416` | `5.31:1` | >= 4.5:1 AA (body) |
| `#F59E0B` | `#0A0A0B` | `9.21:1` | >= 4.5:1 AA |
| `#F59E0B` | `#141416` | `8.57:1` | >= 4.5:1 AA |
| `#0A0A0B` | `#F59E0B` | `9.21:1` | >= 4.5:1 AA |

### Accent Surface Budget (<= 3% of viewport area)

`#F59E0B` is restricted to:
1. Active iteration scrub cursor and active block allocation / re-read highlight in the hero figure.
2. Keyboard `:focus-visible` outlines (`2px solid #F59E0B`, offset `2px`).
3. Active navigation / filter indicator lines (`2px`).
4. Subtle interactive hover or primary link markers.

Do not flood cards, hero headlines, banners, or full buttons with `#F59E0B`.

## 3. Typography

Load via `next/font/google` in Pass 2 (`display: 'swap'`).

| Role | Family | Weights | CSS Variable |
| --- | --- | --- | --- |
| Display (headings only) | `Bricolage Grotesque` | 500, 600, 700 | `--font-display` |
| Body (all prose & UI) | `IBM Plex Sans` | 400, 500, 600 | `--font-body` |
| Monospace (code, data, labels only) | `IBM Plex Mono` | 400, 500 | `--font-mono` |

### Type Scale & Rules

- **H1:** `clamp(2.75rem, 5.8vw, 4.75rem)` (`44px`–`76px`), `line-height: 1.02`, `letter-spacing: -0.03em`. Large enough to carry the layout rather than decorate it.
- **H2:** `clamp(2rem, 3.5vw, 3rem)` (`32px`–`48px`), `line-height: 1.08`, `letter-spacing: -0.025em`.
- **H3:** `clamp(1.375rem, 2vw, 1.75rem)` (`22px`–`28px`), `line-height: 1.2`, `letter-spacing: -0.015em`.
- **Body:** `clamp(1.0625rem, 1.04rem + 0.14vw, 1.125rem)` — **never below `17px`**, `line-height: 1.6`, prose measure `max-width: 66ch` (strictly within `62`–`70` characters).
- **Mono labels & numeric data:** `0.8125rem`–`0.875rem` (`13px`–`14px`), `font-variant-numeric: tabular-nums`. Used strictly for code tokens, benchmark readouts, axis ticks, block IDs, PR numbers, and micro-labels. **Never for body copy.**

## 4. Spacing, Radii & Responsive Layout

- **Base grid:** `4px` (`4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96px`).
- **Section rhythm:** `56px` vertical gap on mobile (`< 768px`), `96px` vertical gap on desktop (`>= 768px`).
- **Radii:** `0px` (`--radius-none`) or `4px` (`--radius-sm`) only. Nothing pill-shaped (`border-radius > 4px` is forbidden).
- **Container:** `max-width: 1200px` centered, horizontal padding `16px` mobile / `24px` tablet / `32px` desktop.
- **Breakpoints audited every pass from Pass 2 onward:** `390px` (mobile), `768px` (tablet), `1440px` (desktop).
- **Mobile navigation rule:** Navigation stays visible and usable at `390px` (never `display: none`). The root URL `/` never redirects to `/projects`. Every interactive target meets `>= 44x44px` minimum hit area.

## 5. Motion & Reduced Motion

Two easings only:

| Name | Curve | Duration | Usage |
| --- | --- | --- | --- |
| `--ease-entrance` | `cubic-bezier(0.22, 1, 0.36, 1)` | `500ms`–`700ms` (default `600ms`) | One-shot reveal entrances |
| `--ease-scrub` | `linear` | Scroll-driven | Hero batching timeline scrub (`0 -> 1` once, clamped at iteration `42`, **no loop**) |

Every decorative and entrance animation sits inside `@media (prefers-reduced-motion: no-preference)`. Under `prefers-reduced-motion: reduce`:
- Entrances render immediately at full opacity and resting position (`--duration-entrance: 0ms`).
- The hero timeline disables automatic scroll scrubbing and exposes direct manual iteration step controls (`Prev`, `Next`, range scrubber).

## 6. Hard Disqualifying Bans

Any single item below fails review:

- No purple-to-blue gradient headline (or any gradient text fill).
- No `"Hi, I'm Yash"` or rotating job titles / role chip parade.
- No code-editor card with a filename like `yash.config.ts` or macOS traffic-light dots.
- No glassmorphism (`backdrop-filter: blur(...)`).
- No floating 3D blob, radial glow orb, or ambient blur.
- No faint grid or dot-matrix background texture.
- No monospace for body copy.
- No stat row of public repo count or GitHub stars.
- No `"Hire me"` and no `"Available for freelance"` / availability badge.
- No photograph, upscaled GitHub avatar, or generated portrait (never a face). At most one non-face abstract texture if ever needed; default is zero decorative imagery.
- No sleeping Streamlit links (`*.streamlit.app`).
- No age, no `"passionate"`, no hype adjectives doing the work a number should do.

## 7. Content & Evidence Contract

1. Every claim and number comes strictly from `github.com/OnlineBunker`, `OnlineBunker/llm-inference-engine`, `OnlineBunker/agent-forge`, `OnlineBunker/lumi`, or the current resume (`Yash_Dhankhar_Resume.pdf`, Dec 2026). Zero invented data.
2. Every number carries an explicit **denominator** and **source file or query** in `content/`.
3. Three projects as deep case studies (in order):
   1. `llm-inference-engine`
   2. `agent-forge`
   3. `lumi` (with full 60-question evaluation numbers)
   Each case study presents: problem in one sentence, result on the first screen, one or two decisions that mattered, and what failed.
4. Open Source section lists all **36 merged pull requests** across **14 external repositories** (including `SASTxNST/Website_SAST`, excluding only own `OnlineBunker/*` repos) with direct links and measurement date (`2026-12-30`).
5. Live bug resolutions:
   - Legacy `/api/chat` Groq terminal (`GROQ_API_KEY in .env.local` leak) — removed in Pass 2 when replacing `app/`.
   - Legacy `public/resume.pdf` (stale first-year PDF) — replaced with the current `23 Dec 2026` resume (`94,461` bytes; Trueiimage `Jul 2026 – Nov 2026`).

## 8. State Specifications (Loading, Empty, Error, 404)

Every interactive and route surface must define non-happy paths in visitor-facing plain language (no env var names, stack traces, or internal error codes):

- **Route `loading.tsx`:** Flat `#0A0A0B` canvas with `#141416` structural placeholders matching final dimensions (`0` layout shift), `#232326` hairlines, no pulsing neon shimmer.
- **Route `error.tsx` / `global-error.tsx`:** Calm recovery panel on `#141416` (`1px solid #232326`), plain-language explanation, `Try again` button calling `reset()`, plus direct links to GitHub (`https://github.com/OnlineBunker`) and email (`yash.dhankhar06@gmail.com`).
- **Route `not-found.tsx`:** Clear 404 headline, single-sentence message, direct link back to `/` and `#case-studies`.
- **Hero figure `hydrating`:** Server-rendered iteration `0` frame matching exact desktop/mobile box geometry (zero CLS).
- **Hero figure `empty` (iteration 0):** Displays all 8 queued prompts in the waiting queue, 4 empty decode slots, 0 allocated blocks, and `0.00 MB` KV RAM.
- **Hero figure `error`:** Static accessible comparison table of Milestone 3 `BENCHMARKS.md` numbers (`42` vs `62` iterations, `1.898` vs `1.194 req/s`, `4.33 MB` vs `12.58 MB`, `15` vs `124` max wasted tokens/req).
- **Open Source ledger `empty`:** When a repo/language filter returns `0` matches, show a bordered `#141416` message stating `"No merged pull requests match this filter."` with a single `Reset filter` control (`>= 44x44px`).

## 9. Four-Pass Build Protocol

1. **Pass 1 (done):** Design system rules (`DESIGN_SYSTEM.md`, `styles/tokens.css`), hero trace generator, and verified typed content modules (`content/*.ts`). No pages yet.
2. **Pass 2 (done):** Replace legacy `app/` shell (removing Groq terminal, `/api/chat`, and mobile redirect), restore Dec 23 `public/resume.pdf`, update OSS count to `36` external PRs across `14` repos, and build the scroll-scrubbed hero batching figure alone with its states. Browser-screenshot and verify at `390px`, `768px`, and `1440px`.
3. **Pass 3 (done):** Add the three deep case studies, Open Source 36-PR ledger (with filter + empty state), Experience/Education/Recognition, Contact, persistent mobile nav, and `loading.tsx`/`error.tsx`/`not-found.tsx`. Browser-screenshot and verify at `390px`, `768px`, and `1440px`.
4. **Pass 4 (audited):** Full audit (`AUDIT.md`, `app/global-error.tsx`, `scripts/verify-pass4.py`) — list every claim and number next to its source file, flag anything unverified or resume-only, verify every outbound link resolves (including live Chromium checks on the 3 deployed apps), audit contrast/a11y/reduced-motion/accent-budget (`<= 3%`), and confirm zero banned patterns at `390px`, `768px`, and `1440px`.
