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
  { id: 'warm', label: 'WARM', angleDeg: 48 },
  { id: 'dark', label: 'DARK', angleDeg: 74 },
  { id: 'neon', label: 'NEON', angleDeg: 106 },
  { id: 'mono', label: 'MONO', angleDeg: 132 },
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
        context: '54/60 Hit@3 (56/60 Hit@5) · 56/60 citation accuracy',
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
      { label: 'Source Citation Accuracy (56/60)', valueText: '93.3% citation accuracy', fillPct: 93 },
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
    cardTitle: '40 OSS PRs',
    cardSublabel: 'OPEN SOURCE CONTRIB.',
    badgeText: '14 REPOS',
    fullTitle: '40 Merged Pull Requests Across 14 External Repositories',
    tagline: '36 Python + 4 JavaScript upstream bug fixes, autofixers, security checks, and test suites.',
    summary:
      'Upstream contributions merged by maintainers across production Python libraries, AI agent sandboxes, scientific ML pipelines, Robot Framework linters, authentication cores, and chat adapters.',
    metrics: [
      {
        label: 'External Merged PRs',
        value: '40 PRs',
        context: '36 Python + 4 JavaScript outside OnlineBunker/*',
      },
      {
        label: 'External Repositories',
        value: '14 Repos',
        context: 'Linters, auth, caching, Cython tries, AI sandboxes',
      },
      {
        label: 'Top Repo Clusters',
        value: '7 + 7 + 6 + 4 + 3',
        context: 'EvoScientist, DeepLense, social-core, Robocop, MCP Memory',
      },
      {
        label: 'Focus Areas',
        value: 'Bugs & Security',
        context: 'Path traversal, NUL-byte keys, LFU eviction, AST --fix rules',
      },
    ],
    scorecardTitle: 'UPSTREAM MERGED DISTRIBUTION · 40 EXTERNAL PRS',
    scorecardBars: [
      { label: 'AI Agent & Scientific ML Tooling', valueText: '18 PRs (EvoScientist, DeepLense, MCP, Assembly)', fillPct: 92 },
      { label: 'Static Analysis & Auth Security', valueText: '10 PRs (python-social-auth, robotframework-robocop)', fillPct: 78 },
      { label: 'Core Python Libraries & Data Structures', valueText: '8 PRs (marisa-trie, cacheout, base58, Box, ubelt, ConfigArgParse)', fillPct: 68 },
      { label: 'JavaScript Adapters & Web UI', valueText: '4 PRs (RocketChat/EmbeddedChat, SASTxNST)', fillPct: 45 },
    ],
    engineeringWins: [
      'Fixed sandbox .. path-traversal bypasses, stream boundary bugs, and partial session deletion in EvoScientist (7 merged PRs) and atomic calibration publishing in ML4SCI/DeepLense-AI-Scientist (7 merged PRs).',
      'Shipped --fix AST autofixers in MarketSquare/robotframework-robocop (4 PRs), OAuth/OpenID security fixes in python-social-auth/social-core (6 PRs), and embedded NUL-key fixes in pytries/marisa-trie.',
    ],
    hardLimits: [
      'Counts strictly merged pull requests in repositories owned by external maintainers/orgs (excluding 3 self-merged PRs in personal repositories).',
      'Measured via GitHub Search API as of 2 Jan 2027.',
    ],
    stack: ['Python', 'Cython', 'JavaScript', 'pytest', 'AST Autofixers', 'CI / GitHub Actions'],
    repoUrl: 'https://github.com/OnlineBunker',
    mountLine: 'Mounted [40 OSS PRs] — ask about my favorite upstream bug fixes in social-core, marisa-trie, EvoScientist, or Robocop.',
    promptChips: [
      'Favorite open-source bug you fixed?',
      'What did you fix in social-core?',
      'Jump to full 40-PR matrix',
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
    repo: 'python-social-auth/social-core',
    repoUrl: 'https://github.com/python-social-auth/social-core',
    language: 'Python',
    prCount: 6,
    summary: 'OAuth/OpenID validation, VK server-side app checks, B2C legacy lookup safety, GitLab confirmed_at allowlists, and confirmed_email protection.',
    prs: [
      { repo: 'python-social-auth/social-core', number: 2363, title: 'Validate the Ubuntu One OpenID identity URL', date: '2027-01-01', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2363' },
      { repo: 'python-social-auth/social-core', number: 2356, title: 'Verify VK app membership server-side in USERMODE=1', date: '2027-01-01', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2356' },
      { repo: 'python-social-auth/social-core', number: 2352, title: 'Skip shared placeholder subjects in the B2C legacy lookup', date: '2027-01-01', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2352' },
      { repo: 'python-social-auth/social-core', number: 2360, title: 'Report a Monzo profile without an account description as a response error', date: '2026-12-18', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2360' },
      { repo: 'python-social-auth/social-core', number: 2349, title: "Honor GitLab's confirmed_at in allowlist checks", date: '2026-12-10', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2349' },
      { repo: 'python-social-auth/social-core', number: 2341, title: 'Protect the local confirmed_email field from provider profile updates', date: '2026-12-09', language: 'Python', url: 'https://github.com/python-social-auth/social-core/pull/2341' },
    ],
  },
  {
    repo: 'MarketSquare/robotframework-robocop',
    repoUrl: 'https://github.com/MarketSquare/robotframework-robocop',
    language: 'Python',
    prCount: 4,
    summary: 'AST --fix auto-remediation rules for undefined arguments, section headers, and keyword underscores plus suite keyword precedence.',
    prs: [
      { repo: 'MarketSquare/robotframework-robocop', number: 2042, title: 'feat(ARG04): add ${EMPTY} for an undefined argument value with --fix', date: '2027-01-01', language: 'Python', url: 'https://github.com/MarketSquare/robotframework-robocop/pull/2042' },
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
