import type { CaseStudy } from './types';

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'llm-inference-engine',
    index: '01',
    title: 'llm-inference-engine',
    subtitle: 'From-Scratch LLM Inference & Quantization Engine',
    problem:
      'High-level serving wrappers obscure how KV memory, continuous batching, quantization, and GPU launch overhead govern decode latency, so isolating each bottleneck requires building the decoder and kernels from raw .safetensors weights up.',
    firstScreenResults: [
      {
        label: 'FP32 Logit Parity',
        value: '0.000e+00',
        denominator: 'max abs diff across 3/3 prompts vs HuggingFace',
        source: 'llm-inference-engine/BENCHMARKS.md (Milestone 1)',
        comparison: 'Gate: < 1e-4',
      },
      {
        label: 'KV-Cache Decode Speedup',
        value: '12.75x',
        denominator: '809.16 -> 63.48 ms/tok TPOT (P=256, G=32, CPU FP32)',
        source: 'llm-inference-engine/BENCHMARKS.md (Milestone 2)',
        comparison: 'Total speedup: 10.46x (25.893 s -> 2.476 s)',
      },
      {
        label: 'Continuous Batching',
        value: '1.59x / -65.6% KV',
        denominator: '1.898 vs 1.194 req/s (42 vs 62 iters); 4.33 MB vs 12.58 MB across 8 requests',
        source: 'llm-inference-engine/BENCHMARKS.md (Milestone 3)',
        comparison: '8/8 exact match · 0 leaked blocks · max waste 15 vs 124 tok/req',
      },
      {
        label: 'Triton GPU Kernels (L4)',
        value: '47.03x / 7.03x',
        denominator: 'PagedAttn B=8,ctx=512 (9.6893 -> 0.2060 ms); W4A16 g=64 (0.1574 -> 0.0224 ms, 34.7% of 300 GB/s peak)',
        source: 'llm-inference-engine/BENCHMARKS.md (Milestone 5)',
        comparison: '81/81 GPU regression tests passing',
      },
    ],
    decisions: [
      {
        title: 'Hard numerical parity gate before every optimization',
        rationale:
          'An AST import audit bans transformers.AutoModelForCausalLM inside src/ and restricts it strictly to tests/ as a read-only reference oracle, catching RMSNorm, RoPE, or attention regressions before any speedup work runs.',
        evidence:
          '0.000e+00 max FP32 logit diff (3/3 prompts), 2.193e-05 max cached per-step diff, and 8/8 exact token match under non-contiguous paged batching.',
        source: 'llm-inference-engine/AGENTS.md & BENCHMARKS.md (Milestones 1–3)',
      },
      {
        title: '16-token paged KV pool and iteration-level scheduler',
        rationale:
          'KVBlockPool replaces contiguous max-length slot reservations with an O(1) FIFO free list of 16-token physical blocks, while ContinuousBatchingScheduler evicts finished requests, frees their blocks immediately, and admits queued prompts mid-batch.',
        evidence:
          'Peak KV memory fell from 12.58 MB to 4.33 MB (11/64 blocks), average waste dropped from 84.2% to 23.6%, and per-request fragmentation stayed strictly below 16 tokens (15 max vs 124 static).',
        source: 'llm-inference-engine/src/llm_engine/paged_attention.py & BENCHMARKS.md (Milestone 3)',
      },
    ],
    failures: [
      {
        title: 'Eager quantization slowed decode 2.34x–3.53x and raised RTN INT4 perplexity',
        detail:
          'Quantizing 168 decoder nn.Linear layers (Qwen2.5-0.5B) cut linear weight storage by 49.91% (INT8) to 74.21% (INT4 g=128), yet eager PyTorch unpacked nibbles and materialized full-size temporary FP16 matrices on every forward pass.',
        impact:
          'CPU decode slowed from 76.03 ms/tok (FP16) to 177.80 ms/tok (INT8, 2.34x slower) and 268.30 ms/tok (INT4 g=64, 3.53x slower). WikiText-2 PPL (4,096 tokens) rose from 22.2668 to 30.6385 (1.3760x) for INT4 g=128 and 27.5308 (1.2364x) for g=64.',
        source: 'llm-inference-engine/BENCHMARKS.md (Milestone 4)',
      },
      {
        title: 'Python host dispatch outweighed kernel speedups on end-to-end INT8 Triton decode',
        detail:
          'On NVIDIA L4, every Triton kernel beat eager PyTorch by 2.74x–47.03x and cuBLAS FP16 GEMV by 1.10x–2.73x, yet total GPU compute across 168 compact 0.5B layers was only ~4 ms while ~720 eager ops plus 168 Python Triton launch wrappers added ~25–35 ms of CPU dispatch overhead.',
        impact:
          'End-to-end INT8 Triton decode ran slower than eager ATen on both Qwen2.5-0.5B (41.20 ms vs 35.56 ms, 0.86x) and Qwen2.5-1.5B (46.51 ms vs 39.57 ms, 0.85x), converging with INT4 Triton (46.13 ms on 1.5B) at ~235 us/call and pointing to CUDA Graphs as the next step.',
        source: 'llm-inference-engine/BENCHMARKS.md (Milestone 5)',
      },
    ],
    stack: ['Python', 'PyTorch', 'Triton', 'safetensors', 'pytest', 'NVIDIA L4 (CUDA)'],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/OnlineBunker/llm-inference-engine',
        kind: 'repo',
      },
      {
        label: 'Interactive Visual Explainer',
        href: 'https://OnlineBunker.github.io/llm-inference-engine/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'agent-forge',
    index: '02',
    title: 'agent-forge',
    subtitle: 'Multi-Agent Systems Compiler',
    problem:
      'Natural-language agent builders emit unverified code whose graph topology silently breaks conditional routing compared to the planned workflow.',
    firstScreenResults: [
      {
        label: 'Spec-to-Code Isomorphism',
        value: '0.0% -> 100.0%',
        denominator: '0/30 -> 30/30 multi-domain prompts (mode=offline-mock)',
        source: 'agent-forge/eval/baseline.json & eval/final.json',
        comparison: 'Phase 0 baseline vs verified compiler pipeline',
      },
      {
        label: 'Schema, Graph & AST Gates',
        value: '100.0%',
        denominator: '30/30 prompts passing schema, BFS reachability, AST compile & trace grounding',
        source: 'agent-forge/eval/final.json & BENCHMARKS.md',
        comparison: 'mode=offline-mock',
      },
      {
        label: 'Compiler Targets & Export',
        value: '4 targets · 9 files',
        denominator: 'LangGraph, CrewAI, OpenAI Agents SDK, Google ADK from one IR (spec.json)',
        source: 'agent-forge/README.md',
        comparison: 'Includes pytest smoke test & Dockerfile in zip export',
      },
      {
        label: 'CodeSpire Hackathon',
        value: '1st place',
        denominator: '20+ competing teams',
        source: 'yash_dhankhar_resume.pdf (Dec 2026)',
      },
    ],
    decisions: [
      {
        title: 'Compiler-in-the-loop validation and bounded self-repair',
        rationale:
          'Plan specs pass Pydantic v2 validation and BFS graph-reachability invariants (no orphan nodes, valid agentId/writtenBy, >= 2 outgoing edges per decision node), and generated code passes ast.parse() plus isomorphism checks on AgentState, add_node, and add_conditional_edges with up to 2 SSE-streamed repair retries.',
        evidence:
          'Decision-edge isomorphism moved from 0/30 (0.0%) in Phase 0 to 30/30 (100.0%) across the 30-prompt benchmark in offline-mock mode.',
        source: 'agent-forge/backend/validator.py & eval/final.json',
      },
      {
        title: 'Isolated python -I subprocess dry-run with real state diffs',
        rationale:
          'Rather than asking an LLM to fabricate execution logs, sandbox.py runs generated agent.py inside an isolated python -I subprocess (PATH="", 5 s timeout, 25-step loop guard) using a StateGraph shim and streams actual per-node delta state diffs.',
        evidence:
          'Verified trace grounding at 100.0% (30/30 prompts) inside backend unit, sandbox, and FastAPI contract tests run on every push via GitHub Actions.',
        source: 'agent-forge/README.md & .github/workflows/ci.yml',
      },
    ],
    failures: [
      {
        title: '0/30 decision-edge wiring in the original v1 prototype',
        detail:
          'Auditing eval/baseline.json showed that all 30/30 baseline generations preserved state_keys and agent_nodes, yet 0/30 wired decision nodes through add_conditional_edges.',
        impact:
          'Generated workflows compiled cleanly (100.0% AST compile rate) while silently dropping conditional branching logic until isomorphism verification enforced it.',
        source: 'agent-forge/eval/baseline.json',
      },
      {
        title: 'Subprocess dry-run latency overhead and offline-mock benchmark scope',
        detail:
          'Spawning a real python -I subprocess per prompt raised median end-to-end latency over in-process generation, and the committed BENCHMARKS.md table covers deterministic offline-mock execution rather than live third-party LLM API calls.',
        impact:
          'Latency increased from 0.02 ms p50 / 0.04 ms p95 (Phase 0) to 68.42 ms p50 / 128.36 ms p95 (final, 30 prompts); live provider accuracy and latency remain outside the committed mock benchmark.',
        source: 'agent-forge/BENCHMARKS.md & eval/final.json',
      },
    ],
    stack: ['Python', 'FastAPI', 'Next.js 14', 'TypeScript', 'React Flow', 'Pydantic v2', 'SSE', 'SQLite', 'Docker'],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/OnlineBunker/agent-forge',
        kind: 'repo',
      },
      {
        label: 'Live Frontend',
        href: 'https://agent-forge-zeta.vercel.app',
        kind: 'live',
      },
    ],
  },
  {
    id: 'lumi',
    index: '03',
    title: 'lumi',
    subtitle: 'Citation-Aware PDF Q&A Agent',
    problem:
      'Conversational PDF tools are unusable for verification unless answers stay grounded in retrieved passages with exact page citations and abstain when retrieval misses.',
    firstScreenResults: [
      {
        label: 'Answer Correctness',
        value: '95.0%',
        denominator: '57/60 Q&A pairs across 3 PDFs (27 pages, 65 chunks)',
        source: 'lumi/eval/results.json',
        comparison: 'vs 20.0% (12/60) no-retrieval baseline',
      },
      {
        label: 'Hallucination Rate',
        value: '0.0%',
        denominator: '0/60 answers judged unsupported by retrieved chunks',
        source: 'lumi/eval/results.json',
        comparison: 'vs 11.67% (7/60) no-retrieval baseline',
      },
      {
        label: 'Hit@3 / Citation Accuracy',
        value: '90.0% / 93.3%',
        denominator: '54/60 Hit@3 (56/60 Hit@5); 56/60 citing source_page only from retrieved pages',
        source: 'lumi/eval/results.json',
        comparison: 'Judge: gemini-2.5-flash (temp 0.0)',
      },
      {
        label: 'Total Query Latency',
        value: '4.39 s median',
        denominator: '4,554.7 ms mean (516.1 ms retrieval + 4,038.6 ms gen); 8.42 s p95 across 60 queries',
        source: 'lumi/eval/results.json',
        comparison: 'Baseline median: 4.80 s (4,251.2 ms mean)',
      },
    ],
    decisions: [
      {
        title: 'Replaced ChromaDB and LangChain with a direct NumPy .npz cosine store',
        rationale:
          'Switched PDF parsing to in-memory PyMuPDF, chunked at 1,200 characters (150 overlap), embedded 768-dim gemini-embedding-001 vectors in 100-chunk batches, and computed unit-normalized float32 cosine similarity directly in NumPy to trim cold starts and dependency weight on free-tier hosting.',
        evidence:
          'Reproduced 93.33% (56/60) Hit@5 retrieval and 516.1 ms mean retrieval latency with zero external vector-database service.',
        source: 'lumi commits (Nov 16–17, 2026) & lumi/eval/results.json',
      },
      {
        title: 'Strict Sources: citation contract and abstention scoring',
        rationale:
          'Responses must terminate with a machine-parsed Sources: line referencing only retrieved page numbers (parsed identically to frontend/src/answer.js); missing context triggers clean abstention rather than guessing.',
        evidence:
          'Achieved 0/60 hallucinations across the 60-question benchmark while keeping citation accuracy at 93.33% (56/60).',
        source: 'lumi/README.md & eval/results.json',
      },
    ],
    failures: [
      {
        title: 'Retrieval dropped to 70.0% Hit@3 on the 9-page DBMSS executive audit',
        detail:
          'While sample_sleep (10/10) and tcs_fy26_press_release (30/30) reached 100.0% on Hit@3, correctness, and citation accuracy, dbmss_executive_summary (20 questions, 25 chunks) fell to 70.0% (14/20) Hit@3, 85.0% (17/20) correctness, and 80.0% (16/20) citation accuracy.',
        impact:
          'All 3/60 incorrect RAG answers (dbmss-10, dbmss-16, dbmss-17) stemmed from missed source pages (4 and 6), causing the model to abstain cleanly rather than fabricate. One further item (dbmss-19) answered correctly while citing page 1 instead of page 8.',
        source: 'lumi/eval/results.json',
      },
      {
        title: 'Render free-tier upload timeouts, restarts, and cold-start delay',
        detail:
          'Early single-chunk embedding calls timed out during PDF uploads on Render, and free-tier container restarts wiped uploaded vectors from ephemeral disk.',
        impact:
          'Required 100-chunk batched embeddings, threaded uploads, and explicit 404 re-upload handling; first requests after 15 minutes of inactivity still take ~30 s to wake the backend.',
        source: 'lumi commits (Nov 16, 2026) & lumi/README.md',
      },
    ],
    stack: ['Python', 'FastAPI', 'PyMuPDF', 'NumPy', 'React', 'Vite', 'SSE', 'Gemini API'],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/OnlineBunker/lumi',
        kind: 'repo',
      },
      {
        label: 'Live App',
        href: 'https://lumi-wine-gamma.vercel.app',
        kind: 'live',
        note: 'Backend runs on Render free tier (~30 s wake after 15 min idle).',
      },
    ],
    liveNote: 'Backend runs on Render free tier; first request after 15 minutes of inactivity takes ~30 s to wake.',
  },
];
