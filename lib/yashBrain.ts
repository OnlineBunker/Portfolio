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
    'Open Source: 40 merged pull requests across 14 external repositories (36 Python, 4 JavaScript), including EvoScientist (7 PRs), ML4SCI/DeepLense-AI-Scientist (7 PRs), MarketSquare/robotframework-robocop (4 PRs), doobidoo/mcp-memory-service (3 PRs), python-social-auth/social-core (6 PRs), pytries/marisa-trie, dgilland/cacheout, keis/base58, cdgriffith/Box, ConfigArgParse, ubelt, RocketChat/EmbeddedChat.',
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
    return "Drop a question — ask about my Triton inference engine, Agent Forge, Lumi, my 40 open-source PRs, or life outside code.";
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
      ? "I'm Yash Dhankhar, a CS & AI undergrad at Newton School of Technology (Rishihood University) focused on ML systems from raw weights up — custom Triton CUDA kernels, AST-verified agent compilers, cited RAG, and 40 merged upstream OSS pull requests."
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
    return "Lumi is my citation-grounded PDF Q&A agent: on a 60-question auto-graded benchmark across 3 PDFs, it scored 95.0% (57/60) answer correctness vs 20.0% without retrieval, 0/60 hallucinations, and 93.3% citation accuracy at 4.39 s median latency.";
  }

  if (q.includes('oss') || q.includes('open source') || q.includes('open-source') || q.includes('40') || q.includes('36') || q.includes('pr') || q.includes('social-core') || q.includes('marisa') || q.includes('robocop')) {
    return "I've landed 40 merged pull requests across 14 external repos (36 Python, 4 JS) — including 7 sandbox/streaming fixes in EvoScientist, 7 atomic calibration & test fixes in ML4SCI/DeepLense, 4 AST --fix rules in robotframework-robocop, 6 OAuth/OpenID security fixes in python-social-auth/social-core, and an embedded NUL-byte key fix in pytries/marisa-trie.";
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
    return "My top three builds are LLM Engine (47.03x Triton L4 kernel & -65.6% paged KV RAM), Agent Forge (1st-place multi-agent compiler across 4 SDKs with 100% AST isomorphism), and Lumi (95% accurate PDF RAG with 0/60 hallucinations) — plus 40 merged upstream OSS PRs. Click any cartridge on the left to inspect it!";
  }

  if (mounted) {
    return `${mounted.cardTitle} (${mounted.tagline}): ${mounted.metrics.map((m) => `${m.label} ${m.value}`).join(' · ')}. ${mode === 'tech' ? mounted.engineeringWins[0] : mounted.summary}`;
  }

  return mode === 'tech'
    ? "I focus on verifiable AI engineering: custom Triton GPU kernels (47.03x PagedAttention), AST-checked multi-agent compilation (30/30 isomorphism), cited RAG (95% accuracy, 0/60 hallucinations), and 40 merged upstream PRs. Ask me to drill into any of those."
    : "I build AI systems end-to-end — from PyTorch/Triton inference kernels to Agent Forge, Lumi, and 36 open-source PRs. Try asking about a specific project, my internships, or hobbies like baseball and yoga!";
}
