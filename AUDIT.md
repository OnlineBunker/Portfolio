# Pass 4 Final Audit Report

**Site:** `/home/antigravity/OnlineBunker/Portfolio` (rebuilt replacement for `https://yash-dhankhar.vercel.app/`)
**Audit date:** `2026-12-31` (Open Source PR query measured `2026-12-30`, re-verified exact `36/39` on `2026-12-31`)
**Automated verification:** `node scripts/verify-pass1.mjs` (`0` failures, `1` LinkedIn warning) · `/opt/pyenv/shims/python scripts/verify-pass4.py` (`0` failures, `1` LinkedIn warning) · Clean build (`npx tsc --noEmit && rm -rf .next && npm run build`, exit `0`)

---

## 1. Executive Summary & Original Live Bug Resolution

| Check | Result | Evidence |
| --- | --- | --- |
| Original Bug 1: Groq terminal (`GROQ_API_KEY in .env.local` leak) & mobile `/` → `/projects` redirect | **Fixed (removed)** | Legacy `/api/chat`, `groq-sdk`, terminal components, and `/projects` redirect deleted. `GET /` returns HTTP `200` with zero redirect; `0` matches for `GROQ_API_KEY` across code and rendered DOM. |
| Original Bug 2: Stale first-year `/resume.pdf` | **Fixed (replaced)** | `public/resume.pdf` serves the current `23 Dec 2026` resume (`94,461` bytes, `application/pdf`, HTTP `200`), listing `Trueiimage Creations` as `Jul 2026 – Nov 2026`. |
| Original Bug 3: Sleeping Streamlit `Live` links | **Fixed (removed)** | `0` `streamlit.app` links in source or rendered DOM. All 3 deployed live apps return HTTP `200` with non-empty rendered content in headless Chromium. |
| Invented claims or numbers | **`0`** | Every rendered claim and metric maps to a checked-in source file, GitHub API query, or `public/resume.pdf` (Section 3 flags every resume-only item and scope caveat). |
| Outbound HTTP link resolution | **`57/58` HTTP `200`** | `1` expected LinkedIn bot-check warning (`HTTP 999` for automated clients on `https://www.linkedin.com/in/yash-d-dhankhar`). |
| Viewports audited (`390px`, `768px`, `1440px`) | **Pass (`0` failures)** | `0px` horizontal overflow, persistent mobile nav, sticky linear scroll-scrub active on all 3 viewports, `0` console errors on `/`, `0` page errors, `0` blur/pill violations. |
| Accent surface share (`#F59E0B`, cap `<= 3.0%`) | **`0.009%` – `0.921%`** | Measured across all 11 Pass 4 PNG captures (Section 5). |

### Pass 4 Pre-Audit Fixes Applied
- `components/SiteNav.tsx` & `content/site.ts`: converted nav links to root-relative hashes (`/#engine`, `/#case-studies`, `/#open-source`, `/#experience`, `/#contact`, `/resume.pdf`, brand `/`) and cleared active scroll-spy state when no home sections exist (prevents `Engine` from showing active on 404/error routes).
- `app/not-found.tsx`: added the `Case studies` (`/#case-studies`) link alongside `Back to home` (`/`) and `GitHub`, matching `DESIGN_SYSTEM.md` §8.
- `app/global-error.tsx`: added root error boundary reusing `styles/tokens.css`, `app/globals.css`, and `app/states.module.css` with plain-language visitor copy (no internal error messages or env vars).
- `components/ContactFooter.module.css`: snapped `.linkText` gap from `2px` to `var(--space-1)` (`4px` grid).
- `content/sources.ts`, `DESIGN_SYSTEM.md`, `scripts/verify-pass1.mjs`: normalized resume citations to `public/resume.pdf (23 Dec 2026, 94,461 bytes)`, documented rounding/date-delta/resume-only caveats, and updated stale `33/13` comments to `36/14`.

---

## 2. Complete Claim & Number Provenance Ledger

Every claim and numeric figure rendered on `/` and `/does-not-exist` is listed below alongside its originating file or API query.

### 2.1 Site Identity, Metadata & Contact (`content/site.ts`, `app/layout.tsx`, `components/ContactFooter.tsx`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| Name & location | `Yash Dhankhar` · `New Delhi, India` | Identity | `gh api user` & `public/resume.pdf (23 Dec 2026)` | Verified |
| Education lead | `CS & AI undergraduate at Newton School of Technology, Rishihood University` | Degree program | `public/resume.pdf (23 Dec 2026)` | Verified (resume) |
| Email | `yash.dhankhar06@gmail.com` | Direct `mailto:` | `public/resume.pdf (23 Dec 2026)` | Verified |
| GitHub profile | `https://github.com/OnlineBunker` | Profile link | GitHub API (`HTTP 200`) | Verified |
| LinkedIn profile | `https://www.linkedin.com/in/yash-d-dhankhar` | Profile link | `public/resume.pdf (23 Dec 2026)` | Verified (`HTTP 999` bot-check) |
| Resume PDF | `/resume.pdf` (`Current resume (23 Dec 2026).`) | `94,461` bytes | `public/resume.pdf` (23 Dec 2026 Gmail attachment) | Verified (`HTTP 200`) |
| Meta description PR count | `36 merged pull requests across 14 external repositories (measured 2026-12-30)` | `36/39` merged PRs authored by `OnlineBunker` | `gh search prs --author OnlineBunker --merged --limit 100` | Verified (re-verified `2026-12-31`) |
| Accent token | `#F59E0B` | Single accent (`<= 3%` area) | `OnlineBunker/llm-inference-engine/docs/styles.css` & `docs/app.js` | Verified |

### 2.2 Hero Batching Figure & Data Table (`content/hero-trace.ts`, `components/HeroBatchingFigure.tsx`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| Model & device | `Qwen/Qwen2.5-0.5B (FP32)` · `CPU (Intel Xeon Platinum 8581C, 4 vCPUs, 15 GiB RAM)` | Milestone 3 environment | `llm-inference-engine/BENCHMARKS.md` | Verified |
| Pool geometry | `max_batch_size=4`, `block_size=16`, `num_blocks=64` (`B0–B16` + `+47 free`) | `64` physical blocks (`393,216` bytes/block) | `llm-inference-engine/BENCHMARKS.md` & `src/llm_engine/paged_attention.py` | Verified |
| 8 prompts & limits | `R0`–`R7` prompt text, `promptTokens` `[5, 17, 5, 22, 3, 9, 8, 12]`, `maxNewTokens` `[4, 28, 5, 30, 4, 32, 6, 28]` | `8` prompts, `137` generated tokens | `llm-inference-engine/tests/test_paged.py` (`CONCURRENT_PROMPTS`) + `Qwen/Qwen2.5-0.5B` `tokenizer.json` | Verified (note in §3) |
| Continuous batching run | `42` iters, `4.214 s`, `1.898 req/s`, `32.51 tok/s`, `4.33 MB` (`11` peak blocks), `15 tok` max waste/req, `23.6%` avg waste, `8/8` exact, `0` leaked | `8` concurrent requests | `llm-inference-engine/BENCHMARKS.md` (Milestone 3) & `scripts/generate_hero_trace.py` assertions | Verified |
| Static batching run | `62` iters (`+20 wasted iters`), `6.698 s`, `1.194 req/s`, `20.45 tok/s`, `12.58 MB` (`128 tok/slot`), `124 tok` max waste/req, `84.2%` avg waste, `8/8` exact | `8` concurrent requests | `llm-inference-engine/BENCHMARKS.md` (Milestone 3) | Verified |
| Comparative ratios | `1.59x` speedup, `-65.6%` peak KV | Continuous vs static | `llm-inference-engine/BENCHMARKS.md` (Milestone 3) | Verified |
| Iteration 42 display | `0 / 64 · 0.00 MB`, `DRAIN COMPLETE`, `DONE 8 / 8` | Post-free end state | `scripts/generate_hero_trace.py` (`0` leaked blocks) | Verified |

### 2.3 Case Study 01 — `llm-inference-engine` (`content/case-studies.ts`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| FP32 logit parity | `0.000e+00` (`Gate: < 1e-4`) | Max abs diff across `3/3` prompts vs HuggingFace | `llm-inference-engine/BENCHMARKS.md` (Milestone 1) | Verified |
| Cached per-step diff | `2.193e-05` | Prefill + 5 decode steps on Prompt 1 | `llm-inference-engine/BENCHMARKS.md` (Milestone 2) | Verified |
| KV-cache decode speedup | `12.75x` (`809.16 -> 63.48 ms/tok` TPOT); total `10.46x` (`25.893 s -> 2.476 s`) | `P=256, G=32`, CPU FP32 | `llm-inference-engine/BENCHMARKS.md` (Milestone 2) | Verified |
| Continuous batching | `1.59x / -65.6% KV` (`1.898 vs 1.194 req/s`, `42 vs 62 iters`, `4.33 MB vs 12.58 MB`, `8/8`, `0` leaked, `15 vs 124 tok/req`, `23.6% vs 84.2%`, `11/64` blocks) | `8` concurrent variable-length requests | `llm-inference-engine/BENCHMARKS.md` (Milestone 3) | Verified |
| AST import ban | Bans `transformers.AutoModelForCausalLM` in `src/` | Read-only oracle in `tests/` | `llm-inference-engine/AGENTS.md` | Verified |
| Quantized linear footprint | `168` decoder `nn.Linear` layers; `-49.91%` (INT8) to `-74.21%` (INT4 `g=128`) | `Qwen/Qwen2.5-0.5B` deduplicated tensors | `llm-inference-engine/BENCHMARKS.md` (Milestone 4) | Verified |
| Eager CPU slowdown | `76.03 ms/tok` (FP16) → `177.80 ms/tok` (INT8, `2.34x` slower), `268.30 ms/tok` (INT4 `g=64`, `3.53x` slower) | `P=64, G=16`, CPU FP16 activations | `llm-inference-engine/BENCHMARKS.md` (Milestone 4) | Verified |
| WikiText-2 PPL | `22.2668` (FP16) → `30.6385` (`1.3760x`, INT4 `g=128`) and `27.5308` (`1.2364x`, INT4 `g=64`) | `4,096` WikiText-2 test tokens | `llm-inference-engine/BENCHMARKS.md` (Milestone 4) | Verified |
| Triton L4 microbenchmarks | `47.03x` PagedAttn (`9.6893 -> 0.2060 ms`); `7.03x` W4A16 `g=64` (`0.1574 -> 0.0224 ms`, `34.7%` of `300 GB/s`); `2.74x–47.03x` vs eager; `1.10x–2.73x` vs cuBLAS FP16 GEMV | NVIDIA L4 (`23.7 GB`, `300 GB/s`), `B=8, ctx=512`, `4864×896` | `llm-inference-engine/BENCHMARKS.md` (Milestone 5) | Verified |
| GPU regression suite | `81/81` tests passing | Phases 1–5 GPU suite | `llm-inference-engine/BENCHMARKS.md` (Milestone 5) | Verified |
| End-to-end L4 INT8 Triton | `0.5B`: `41.20 ms` vs `35.56 ms` (`0.86x`); `1.5B`: `46.51 ms` vs `39.57 ms` (`0.85x`); `1.5B` INT4 Triton: `46.13 ms` (`~235 us/call`); `~4 ms` compute, `~720` eager ops + `168` launch wrappers, `~25–35 ms` host overhead | `P=128, G=64`, FP16 activations | `llm-inference-engine/BENCHMARKS.md` (Milestone 5) | Verified |

### 2.4 Case Study 02 — `agent-forge` (`content/case-studies.ts`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| Spec-to-code isomorphism | `0.0% -> 100.0%` (`0/30 -> 30/30`) | `30` multi-domain prompts (`mode=offline-mock`) | `agent-forge/BENCHMARKS.md`, `eval/baseline.json`, `eval/final.json` | Verified (**mock-mode caveat §3**) |
| Schema, graph, AST & trace gates | `100.0%` (`30/30`) | `30` prompts (`mode=offline-mock`) | `agent-forge/eval/final.json`, `BENCHMARKS.md` | Verified (**mock-mode caveat §3**) |
| Baseline failure breakdown | `30/30` `state_keys`, `30/30` `agent_nodes`, `0/30` `decision_edges` | `30` prompts | `agent-forge/eval/baseline.json` | Verified |
| Latency overhead | `0.02 ms` p50 / `0.04 ms` p95 → `68.42 ms` p50 / `128.36 ms` p95 | `30` prompts (`mode=offline-mock`) | `agent-forge/BENCHMARKS.md` & `eval/final.json` | Verified (**mock-mode caveat §3**) |
| Targets, export & sandbox | `4` targets (`LangGraph`, `CrewAI`, `OpenAI Agents SDK`, `Google ADK`), `9`-file zip, `>= 2` outgoing edges/decision, up to `2` SSE retries, `python -I` (`PATH=""`, `5 s` timeout, `25`-step guard) | Compiler pipeline | `agent-forge/README.md`, `backend/validator.py`, `.github/workflows/ci.yml` | Verified |
| CodeSpire Hackathon | `1st place` among `20+` competing teams | Hackathon placement | `public/resume.pdf (23 Dec 2026)` | Verified (**resume-only §3**) |

### 2.5 Case Study 03 — `lumi` (`content/case-studies.ts`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| Answer correctness | `95.0%` (`57/60`) vs `20.0%` (`12/60`) baseline | `60` Q&A pairs, `3` PDFs (`27` pages, `65` chunks) | `lumi/eval/results.json` | Verified |
| Hallucination rate | `0.0%` (`0/60`) vs `11.67%` (`7/60`) baseline | `60` Q&A pairs | `lumi/eval/results.json` | Verified |
| Retrieval Hit@3 / Hit@5 | `90.0%` (`54/60`) Hit@3; `93.33%` (`56/60`) Hit@5 | `60` Q&A pairs | `lumi/eval/results.json` | Verified |
| Citation accuracy | `93.3%` card display (`93.33%` body, `56/60`) | `60` Q&A pairs | `lumi/eval/results.json` | Verified (1-decimal rounding noted) |
| Judge & models | `gemini-2.5-flash` (temp `0.0`), `gemini-embedding-001` (`768`-dim), `1,200`-char chunks (`150` overlap), `100`-chunk batch | Eval config | `lumi/eval/results.json` (`meta`) & git commits (`Nov 16–17, 2026`) | Verified |
| Total query latency | `4.39 s` median (`4,393.0 ms`), `4,554.7 ms` mean (`516.1 ms` retrieval + `4,038.6 ms` gen), `8.42 s` p95 (`8,420.5 ms` interp); baseline `4.80 s` median (`4,251.2 ms` mean) | `60` queries | `lumi/eval/results.json` | Verified |
| Per-document failure split | `sample_sleep`: `10/10`; `tcs_fy26_press_release`: `30/30`; `dbmss_executive_summary`: `14/20` (`70.0%`) Hit@3, `17/20` (`85.0%`) correct, `16/20` (`80.0%`) citation; `dbmss-10, 16, 17` missed pp. 4 & 6; `dbmss-19` cited p. 1 vs p. 8 | `20` questions (`9` pages, `25` chunks) on DBMSS | `lumi/eval/results.json` (`by_document`, `results`) | Verified |
| Render free-tier wake | `~30 s` wake after `15` min idle; `404` re-upload handling | Hosting constraint | `lumi` commits (`Nov 16, 2026`) & `README.md` | Verified |

### 2.6 Open Source (`content/open-source.ts`, `components/OpenSourceSection.tsx`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| External merged PRs | `36` merged PRs across `14` external repos (`32` Python, `4` JavaScript), measured `2026-12-30` | `36/39` total merged PRs by `OnlineBunker` (excludes `OnlineBunker/FeeMovie#1, #2` and `OnlineBunker/EvoScientist#1`) | `gh search prs --author OnlineBunker --merged --limit 100` | Verified exact (`36/39`) on `2026-12-31` |
| Repo breakdown | `EvoScientist` (`7`), `DeepLense-AI-Scientist` (`7`), `robotframework-robocop` (`3`), `mcp-memory-service` (`3`), `social-core` (`3`), `Website_SAST` (`3`), `cacheout` (`2`), `base58` (`2`), `Box` (`1`), `marisa-trie` (`1`), `ConfigArgParse` (`1`), `ubelt` (`1`), `EmbeddedChat` (`1`), `Assembly` (`1`) | Sum = `36` PRs, `14` unique repos; every PR `#number`, title, merged date, and URL verified HTTP `200` | GitHub Search API + `verify-pass4.py` | Verified |

### 2.7 Experience, Education & Recognition (`content/experience.ts`, `components/ExperienceSection.tsx`)

| Claim / Metric | Rendered Value | Denominator / Scope | Source File or Query | Status |
| --- | --- | --- | --- | --- |
| Trueiimage Creations | `App Development Intern`, `Jul 2026 – Nov 2026`, `Hyderabad, India`; `260+` sites, `8` languages, `1,600+` Vitest tests, `3`-click reachability | Private employer repo | `public/resume.pdf (23 Dec 2026)` | **Resume-only (§3)** |
| Rishihood University IoT | `Machine Learning & IoT Research Intern`, `Dec 2025 – Jan 2026`, `Sonipat, India`; `40%` monitoring lag cut, `25%` lower-waste weekend dinner window | Raw sensor counts / sample sizes not public | `public/resume.pdf (23 Dec 2026)` | **Resume-only; missing raw denominators (§3)** |
| Education | `B.Tech in Computer Science & Artificial Intelligence`, `Newton School of Technology, Rishihood University`, `Aug 2024 – May 2028`, `Sonipat, India` + 4 coursework items | Degree info | `public/resume.pdf (23 Dec 2026)` | Verified (resume) |
| Recognition | `CodeSpire Hackathon — 1st place` (`20+` teams, offer not accepted); `NDA-153 Recommended` (`AIR 500`, `top ~0.1% nationally`) | No public ledger | `public/resume.pdf (23 Dec 2026)` | **Resume-only (§3)** |

---

## 3. Explicit Flags: Invented Data Check, Resume-Only Claims & Scope Caveats

1. **Invented claims or numbers: `0`.** No fabricated metrics, placeholder statistics, star counts, or unverified claims appear anywhere on the site. Age and `"passionate"` are omitted.
2. **Resume-only claims (no public source repository to independently audit):**
   - `Trueiimage Creations` (`Jul 2026 – Nov 2026`, `260+` sites, `8` languages, `1,600+` Vitest tests, `3`-click reachability) — sourced exclusively from `public/resume.pdf (23 Dec 2026)`; employer repository is private.
   - `Rishihood University` IoT (`40%` monitoring lag reduction, `25%` weekend dinner lower-waste window) — sourced exclusively from `public/resume.pdf (23 Dec 2026)`. **Flag:** these two percentages do not carry raw underlying sensor counts or baseline sample denominators in any public repository.
   - `CodeSpire Hackathon` (`1st` among `20+` teams, on-site internship offer not accepted) and `NDA-153 Recommended` (`AIR 500`, `top ~0.1% nationally`) — sourced exclusively from `public/resume.pdf (23 Dec 2026)`.
3. **Date delta between `public/resume.pdf` and live site:**
   - The attached current resume (`public/resume.pdf`, `94,461` bytes) is dated `23 Dec 2026`. It therefore predates `llm-inference-engine` (`28–30 Dec 2026`) and the `3` `MarketSquare/robotframework-robocop` PRs merged `29 Dec 2026`, and prints `"26 merged pull requests across 7 Python projects"`. The live site accurately cites the newer GitHub API measurement (`36` merged external PRs across `14` repos, measured `2026-12-30`, re-verified exact `36/39` on `2026-12-31`).
4. **Benchmark & hosting scope caveats:**
   - `agent-forge` `BENCHMARKS.md` (`0.0% -> 100.0%` isomorphism, `68.42 ms` p50 / `128.36 ms` p95) was run in `mode=offline-mock`, not against live third-party LLM provider APIs. This is explicitly disclosed on the site.
   - `lumi` backend runs on Render free tier (`~30 s` cold start after `15` minutes of inactivity). This is explicitly disclosed on the site. First-screen card value `93.3%` is 1-decimal display rounding of exact `56/60` (`93.33%`).
   - Hero trace prompt token counts `[5, 17, 5, 22, 3, 9, 8, 12]` were tokenized using `Qwen/Qwen2.5-0.5B` `tokenizer.json` and cross-checked against all Milestone 1 and Milestone 3 `BENCHMARKS.md` invariants by `scripts/generate_hero_trace.py`.
5. **Intentional micro-spacing & mobile tap-width notes:**
   - `HeroBatchingFigure.module.css` keeps compact `2px` internal micro-gaps (and `-7px` range-thumb vertical offset) so the sticky hero stage measures `768px <= 784px` (`844px - 60px`) and stays scrubbable at `390×844`.
   - On `390px` mobile, persistent top-bar links (`Work`, `OSS`, `Resume`, `Menu`) all meet `44px` height; `Resume` (`50×44px`) and `Menu` (`46×44px`) meet `>= 44×44px`, while `Work` (`36×44px`) and `OSS` (`29×44px`) are slightly narrower than `44px` horizontally to keep single-row spacing beside `Yash Dhankhar` without crowding.

---

## 4. Outbound & Internal Link Resolution Report

Extracted directly from rendered DOM `<a href>` attributes on `/` and `/does-not-exist` (`58` unique external HTTP URLs + `mailto:` + `/resume.pdf` + internal anchors).

| Category | Count | Result |
| --- | --- | --- |
| GitHub profile (`github.com/OnlineBunker`) | `1` | HTTP `200` |
| Case-study repositories (`llm-inference-engine`, `agent-forge`, `lumi`) | `3` | All `3` HTTP `200` |
| Deployed live web apps (HTTP + headless Chromium) | `3` | All `3` HTTP `200`, non-empty DOM, zero sleeping Streamlit or 404 markers (see table below) |
| External OSS repositories | `14` | All `14` HTTP `200` |
| External merged PR URLs | `36` | All `36` HTTP `200` |
| LinkedIn profile (`linkedin.com/in/yash-d-dhankhar`) | `1` | `HTTP 999` bot-check (expected for automated non-browser clients) |
| **Total external HTTP URLs** | **`58`** | **`57/58` HTTP `200`, `1` expected warning, `0` failures** |
| Sleeping Streamlit (`*.streamlit.app`) | `0` | None anywhere in codebase or DOM |
| Resume PDF (`/resume.pdf`) | `1` | HTTP `200`, `application/pdf`, `94,461` bytes |
| Internal anchors (`#main-content`, `#top`, `#engine`, `#case-studies`, `#open-source`, `#experience`, `#contact`) | `7` | All `7` resolve to matching IDs on `/`; navigation from `/does-not-exist` via `/#case-studies` verified |

### Live Deployed App Verification (Headless Chromium)

| URL | Final URL | HTTP | Rendered Text Len | Page `<title>` | Sleeping / Error Marker |
| --- | --- | ---: | ---: | --- | --- |
| `https://OnlineBunker.github.io/llm-inference-engine/` | `https://onlinebunker.github.io/llm-inference-engine/` | `200` | `9,339` chars | `From-Scratch LLM Inference & Quantization Engine — Interactive Lab` | `false` |
| `https://agent-forge-zeta.vercel.app` | `https://agent-forge-zeta.vercel.app/` | `200` | `574` chars | `Agent Forge — the agent that builds agents` | `false` |
| `https://lumi-wine-gamma.vercel.app` | `https://lumi-wine-gamma.vercel.app/` | `200` | `475` chars | `Lumi` | `false` |

---

## 5. Design System, Accessibility, States & Viewport Verification

| Check | Measured Result |
| --- | --- |
| Exact 6-hex token compliance (`styles/tokens.css` only) | Pass: `#0A0A0B`, `#141416`, `#F2F2F0`, `#8A8A86`, `#232326`, `#F59E0B` (+ `rgba(245, 158, 11, 0.12)`); `0` stray colors in `app/` or `components/` |
| Effects ban check | `0` `backdrop-filter`, `0` CSS gradients, `0` drop shadows (only `box-shadow: inset 0 -2px 0 var(--accent)` active tab underline) |
| Banned copy/patterns (code + rendered text) | `0` hits across `Hire me`, `Available for freelance`, `passionate`, `yash.config.ts`, `Hi, I'm Yash`, `GROQ_API_KEY`, `first-year`, `19-year-old`, `born 8 July`, `streamlit.app` |
| WCAG contrast (computed from tokens) | `#F2F2F0/#0A0A0B`: `17.65:1` · `#F2F2F0/#141416`: `16.41:1` · `#8A8A86/#0A0A0B`: `5.71:1` · `#8A8A86/#141416`: `5.31:1` · `#F59E0B/#0A0A0B`: `9.21:1` · `#F59E0B/#141416`: `8.57:1` · `#0A0A0B/#F59E0B`: `9.21:1` (all `>= 4.5:1`) |
| Typography | H1: `Bricolage Grotesque` · Body: `IBM Plex Sans` (`18px` at `1440px`, `line-height: 1.6`, `66ch` measure) · Labels/data: `IBM Plex Mono` · `0` visible `IBM Plex Sans < 17px` at `390`, `768`, `1440` |
| Radii & section rhythm | `0` elements with `border-radius > 4px` · `padding-top`: `96px` at `1440px` & `768px`, `56px` at `390px` |
| Landmarks, headings, imagery, focus | `<header>`, `<nav>`, `<main>`, `<footer>` present · `h1Count = 1` · `imgCount = 0` · `Tab` focuses `.skip-link` with `2px solid rgb(245, 158, 11)` outline |
| States verified | Hero `empty` (`ITER 00 / 42`, `0 / 64 · 0.00 MB`), Hero `scrub end` (`ITER 42 / 42`, `DRAIN COMPLETE`, `0 / 64 · 0.00 MB`), Hero hover cross-highlight (`R7` → `2` physical blocks), Hero `Data table` (`2` tables), OSS filter (`All 36`, `JS 4`, `Py 32`, repo select `7`), OSS `empty` + `Reset filter` (`36`), `loading.tsx`, `error.tsx`, `global-error.tsx`, `/does-not-exist` (`404`, `0` falsely active nav links, `/#case-studies` returns cleanly) |
| `prefers-reduced-motion: reduce` | Hero `data-static="true"`, all 4 sections at `opacity: 1`, manual `Next` advances to `ITER 01 / 42` |
| Console / runtime errors on `/` | `0` console errors, `0` page errors, `0` failed asset HTTP responses (`>= 400`) |

### Responsive Viewport & Accent Share (`#F59E0B`, cap `<= 3.0%`)

| Screenshot | Viewport | Overflow | Sticky Hero Stage | `#F59E0B` Pixel Share |
| --- | --- | --- | --- | ---: |
| `pass4_1440_top.png` | `1440×900` | `false` | `data-static="false"` (`696px`) | `0.018%` |
| `pass4_1440_hero_mid.png` | `1440×900` | `false` | active (hovered `R7`) | `0.369%` |
| `pass4_1440_case_studies.png` | `1440×900` | `false` | — | `0.020%` |
| `pass4_1440_open_source.png` | `1440×900` | `false` | — | `0.026%` |
| `pass4_1440_footer.png` | `1440×900` | `false` | — | `0.009%` |
| `pass4_768_top.png` | `768×1024` | `false` | `data-static="false"` (`803px`) | `0.029%` |
| `pass4_768_case_studies.png` | `768×1024` | `false` | — | `0.021%` |
| `pass4_390_top.png` | `390×844` | `false` | `data-static="false"` (`768px <= 784px`) | `0.043%` |
| `pass4_390_hero_mid.png` | `390×844` | `false` | active | `0.921%` |
| `pass4_390_case_studies.png` | `390×844` | `false` | — | `0.049%` |
| `pass4_390_404.png` | `390×844` | `false` | — | `0.100%` |

Raw JSON audit output: `scratch/pass4_audit_report.json` (in conversation artifact directory).
