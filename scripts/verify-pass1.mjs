import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const ROOT = path.resolve(import.meta.dirname, '..');
const failures = [];
const warnings = [];

function pass(label) {
  console.log(`PASS  ${label}`);
}

function fail(label, detail) {
  failures.push(`${label}: ${detail}`);
  console.error(`FAIL  ${label} — ${detail}`);
}

function warn(label, detail) {
  warnings.push(`${label}: ${detail}`);
  console.warn(`WARN  ${label} — ${detail}`);
}

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });
  const mod = { exports: {} };
  const fn = vm.runInNewContext(
    `(function(exports, require, module) { ${transpiled.outputText}\n})`,
    { console },
    { filename: fullPath }
  );
  fn(mod.exports, () => ({}), mod);
  return mod.exports;
}

function lum(hex) {
  const h = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(a, b) {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// 1. Check public/resume.pdf replaced with Dec 23 resume (94461 bytes)
const resumePath = path.join(ROOT, 'public/resume.pdf');
if (!fs.existsSync(resumePath)) {
  fail('resume.pdf present', 'public/resume.pdf is missing');
} else {
  const resumeSize = fs.statSync(resumePath).size;
  if (resumeSize !== 94461) {
    fail('resume.pdf byte size', `expected 94461 bytes (Dec 23 resume), got ${resumeSize}`);
  } else {
    pass('public/resume.pdf matches Dec 23 resume (94,461 bytes)');
  }
}

// 2. Audit styles/tokens.css
const tokensPath = path.join(ROOT, 'styles/tokens.css');
const tokensCss = fs.readFileSync(tokensPath, 'utf8');
const allowedHex = new Set(['#0A0A0B', '#141416', '#F2F2F0', '#8A8A86', '#232326', '#F59E0B']);
const foundHex = [...new Set((tokensCss.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((h) => h.toUpperCase()))];
const unexpectedHex = foundHex.filter((h) => !allowedHex.has(h));
if (unexpectedHex.length > 0 || foundHex.length !== allowedHex.size) {
  fail('tokens.css exact hex palette', `found=${JSON.stringify(foundHex)} unexpected=${JSON.stringify(unexpectedHex)}`);
} else {
  pass(`tokens.css exact 6 hex tokens (${foundHex.join(', ')})`);
}

// WCAG contrast checks
const contrastPairs = [
  ['#F2F2F0', '#0A0A0B', 4.5],
  ['#F2F2F0', '#141416', 4.5],
  ['#8A8A86', '#0A0A0B', 4.5],
  ['#8A8A86', '#141416', 4.5],
  ['#F59E0B', '#0A0A0B', 4.5],
  ['#F59E0B', '#141416', 4.5],
  ['#0A0A0B', '#F59E0B', 4.5],
];
for (const [fg, bg, min] of contrastPairs) {
  const ratio = contrastRatio(fg, bg);
  if (ratio < min) {
    fail(`WCAG contrast ${fg} on ${bg}`, `${ratio.toFixed(2)}:1 < ${min}:1`);
  } else {
    pass(`WCAG contrast ${fg} on ${bg} = ${ratio.toFixed(2)}:1`);
  }
}

// Radii: 0px or 4px only
const radiusMatches = [...tokensCss.matchAll(/--radius-[a-z-]+:\s*([^;]+);/g)].map((m) => m[1].trim());
const badRadii = radiusMatches.filter((v) => v !== '0px' && v !== '4px');
if (radiusMatches.length === 0 || badRadii.length > 0) {
  fail('tokens.css radii', `found=${JSON.stringify(radiusMatches)} bad=${JSON.stringify(badRadii)}`);
} else {
  pass(`tokens.css radii restricted to ${radiusMatches.join(', ')}`);
}

// Easings: two only
const easeMatches = [...tokensCss.matchAll(/--ease-[a-z-]+:\s*([^;]+);/g)].map((m) => m[1].trim());
const allowedEasings = new Set(['cubic-bezier(0.22, 1, 0.36, 1)', 'linear']);
const badEasings = easeMatches.filter((v) => !allowedEasings.has(v));
if (easeMatches.length !== 2 || badEasings.length > 0) {
  fail('tokens.css easings', `found=${JSON.stringify(easeMatches)}`);
} else {
  pass(`tokens.css exact 2 easings (${easeMatches.join(' | ')})`);
}

// Body >= 17px, line-height 1.6, measure 62-70ch, section rhythm 56px/96px, reduced motion
const bodyTokenMatch = tokensCss.match(/--text-body:\s*clamp\(([^,]+rem),/);
const bodyMinPx = bodyTokenMatch ? parseFloat(bodyTokenMatch[1]) * 16 : 0;
if (bodyMinPx >= 17) {
  pass(`tokens.css body min size = ${bodyMinPx}px (>= 17px)`);
} else {
  fail('tokens.css body min size', `${bodyMinPx}px < 17px`);
}
if (/--leading-body:\s*1\.6;/.test(tokensCss)) {
  pass('tokens.css body line-height = 1.6');
} else {
  fail('tokens.css body line-height', 'expected 1.6');
}
const measureMatch = tokensCss.match(/--measure:\s*(\d+)ch;/);
const measureVal = measureMatch ? Number(measureMatch[1]) : 0;
if (measureVal >= 62 && measureVal <= 70) {
  pass(`tokens.css measure = ${measureVal}ch (62–70ch)`);
} else {
  fail('tokens.css measure', `${measureVal}ch outside 62–70ch`);
}
if (
  /--section-gap:\s*var\(--space-14\);/.test(tokensCss) &&
  /--space-14:\s*56px;/.test(tokensCss) &&
  /--section-gap:\s*var\(--space-24\);/.test(tokensCss) &&
  /--space-24:\s*96px;/.test(tokensCss)
) {
  pass('tokens.css section rhythm = 56px mobile / 96px desktop');
} else {
  fail('tokens.css section rhythm', 'missing 56px/96px rhythm');
}
if (/@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(tokensCss)) {
  pass('tokens.css includes prefers-reduced-motion rule');
} else {
  fail('tokens.css prefers-reduced-motion', 'missing rule');
}

// 3. Scan styles/tokens.css and content/*.ts for banned patterns
const contentDir = path.join(ROOT, 'content');
const contentFiles = fs.readdirSync(contentDir).filter((f) => f.endsWith('.ts')).map((f) => `content/${f}`);
const scanFiles = ['styles/tokens.css', ...contentFiles];
const bannedPatterns = [
  { name: 'Hire me', re: /\bhire\s+me\b/i },
  { name: 'Available for freelance', re: /available\s+for\s+freelance/i },
  { name: 'passionate', re: /\bpassionate\b/i },
  { name: 'yash.config.ts', re: /yash\.config\.ts/i },
  { name: "Hi, I'm Yash", re: /hi,\s*i['’]m\s+yash/i },
  { name: 'GROQ_API_KEY', re: /GROQ_API_KEY/ },
  { name: 'backdrop-filter', re: /backdrop-filter/i },
  { name: 'streamlit.app', re: /streamlit\.app/i },
  { name: '19-year-old', re: /19-year-old/i },
  { name: 'born 8 July', re: /born\s+8\s+july/i },
  { name: 'first-year', re: /first-year/i },
];

let bannedHits = 0;
for (const rel of scanFiles) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  for (const { name, re } of bannedPatterns) {
    if (re.test(txt)) {
      fail(`banned pattern "${name}" in ${rel}`, `matched ${re}`);
      bannedHits += 1;
    }
  }
}
if (bannedHits === 0) {
  pass(`zero banned strings/patterns across ${scanFiles.length} files`);
}

// 4. Validate content modules structurally
const { SITE_CONTENT } = loadTsModule('content/site.ts');
const { HERO_TRACE } = loadTsModule('content/hero-trace.ts');
const { CASE_STUDIES } = loadTsModule('content/case-studies.ts');
const { OPEN_SOURCE_DATA } = loadTsModule('content/open-source.ts');
const { EXPERIENCE_DATA } = loadTsModule('content/experience.ts');
const { AUDIT_SOURCES } = loadTsModule('content/sources.ts');

// Hero trace assertions
if (
  HERO_TRACE.frames.length === 43 &&
  HERO_TRACE.benchmark.continuousPaged.iterations === 42 &&
  HERO_TRACE.benchmark.continuousPaged.peakBlocks === 11 &&
  HERO_TRACE.benchmark.continuousPaged.peakKvMb === 4.33 &&
  HERO_TRACE.benchmark.continuousPaged.leakedBlocks === 0 &&
  HERO_TRACE.requests.length === 8
) {
  pass('HERO_TRACE matches Milestone 3 shape (8 reqs, 43 frames 0..42, 11 peak blocks, 4.33 MB)');
} else {
  fail('HERO_TRACE shape', JSON.stringify({ frames: HERO_TRACE.frames.length, reqs: HERO_TRACE.requests.length }));
}

// Case studies assertions
const expectedIds = ['llm-inference-engine', 'agent-forge', 'lumi'];
const gotIds = CASE_STUDIES.map((c) => c.id);
if (JSON.stringify(gotIds) !== JSON.stringify(expectedIds)) {
  fail('CASE_STUDIES order', `expected=${expectedIds.join(',')} got=${gotIds.join(',')}`);
} else {
  pass(`CASE_STUDIES exact 3 case studies in order (${gotIds.join(' -> ')})`);
}

let metricCount = 0;
let badMetrics = 0;
for (const cs of CASE_STUDIES) {
  for (const m of cs.firstScreenResults) {
    metricCount += 1;
    if (!m.denominator?.trim() || !m.source?.trim()) {
      fail(`metric denominator/source (${cs.id}: ${m.label})`, JSON.stringify(m));
      badMetrics += 1;
    }
  }
}
if (badMetrics === 0) {
  pass(`all ${metricCount} case-study VerifiedMetric entries have denominator & source`);
}

// Open source assertions: 36 unique PRs across 14 unique repos
const seenRepos = new Set();
const seenPrUrls = new Set();
let badPrUrls = 0;
let pyCount = 0;
let jsCount = 0;
for (const group of OPEN_SOURCE_DATA.repoGroups) {
  seenRepos.add(group.repo);
  if (group.prs.length !== group.prCount) {
    fail(`repo group count ${group.repo}`, `prCount=${group.prCount} actual=${group.prs.length}`);
  }
  for (const pr of group.prs) {
    const expectedUrl = `https://github.com/${group.repo}/pull/${pr.number}`;
    if (pr.url !== expectedUrl || pr.repo !== group.repo) {
      fail(`PR URL format ${group.repo}#${pr.number}`, pr.url);
      badPrUrls += 1;
    }
    if (seenPrUrls.has(pr.url)) {
      fail('duplicate PR URL', pr.url);
    }
    seenPrUrls.add(pr.url);
    if (pr.language === 'Python') pyCount += 1;
    if (pr.language === 'JavaScript') jsCount += 1;
  }
}
if (
  seenPrUrls.size === 36 &&
  seenRepos.size === 14 &&
  pyCount === 32 &&
  jsCount === 4 &&
  badPrUrls === 0
) {
  pass('OPEN_SOURCE_DATA has exactly 36 unique PRs across 14 repos (32 Python, 4 JavaScript)');
} else {
  fail('OPEN_SOURCE_DATA counts', `prs=${seenPrUrls.size} repos=${seenRepos.size} py=${pyCount} js=${jsCount}`);
}

if (AUDIT_SOURCES.length > 0 && AUDIT_SOURCES.every((e) => e.invented === false && e.sourceFile.trim().length > 0)) {
  pass(`AUDIT_SOURCES has ${AUDIT_SOURCES.length} sourced entries (invented=false on all)`);
} else {
  fail('AUDIT_SOURCES', 'empty or missing sourceFile');
}

if (EXPERIENCE_DATA.roles.length === 2) {
  pass('EXPERIENCE_DATA loaded (2 roles, education, recognition)');
} else {
  fail('EXPERIENCE_DATA', `roles=${EXPERIENCE_DATA.roles.length}`);
}

// 5. Resolve all outbound URLs (case studies, site, hero, OSS repos + all 36 PRs)
const urlSet = new Set();
for (const l of SITE_CONTENT.contactLinks) {
  if (l.href.startsWith('http')) urlSet.add(l.href);
}
if (HERO_TRACE.sourceRepo.startsWith('http')) urlSet.add(HERO_TRACE.sourceRepo);
for (const cs of CASE_STUDIES) {
  for (const l of cs.links) {
    if (l.href.startsWith('http')) urlSet.add(l.href);
  }
}
for (const g of OPEN_SOURCE_DATA.repoGroups) {
  urlSet.add(g.repoUrl);
  for (const pr of g.prs) urlSet.add(pr.url);
}

const urls = [...urlSet];
console.log(`\nChecking ${urls.length} outbound URLs...`);

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'portfolio-pass1-verifier/1.0' },
    });
    if (res.status === 405 || res.status === 403 || res.status === 400) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'portfolio-pass1-verifier/1.0' },
      });
    }
    return { url, status: res.status };
  } catch (err) {
    return { url, status: 'ERR', error: String(err?.message || err) };
  } finally {
    clearTimeout(timer);
  }
}

const concurrency = 8;
const results = [];
for (let i = 0; i < urls.length; i += concurrency) {
  const batch = urls.slice(i, i + concurrency);
  const out = await Promise.all(batch.map(checkUrl));
  results.push(...out);
}

let okCount = 0;
for (const r of results) {
  if (r.status === 200) {
    okCount += 1;
  } else if (r.url.includes('linkedin.com') && (r.status === 999 || r.status === 403)) {
    warn(`LinkedIn bot-check status ${r.status}`, r.url);
  } else {
    fail(`outbound URL (${r.status})`, `${r.url}${r.error ? ` — ${r.error}` : ''}`);
  }
}
pass(`outbound URLs returning HTTP 200: ${okCount}/${urls.length}`);

console.log('\n--- SUMMARY ---');
console.log(`Failures: ${failures.length}, Warnings: ${warnings.length}`);
if (failures.length > 0) {
  process.exit(1);
}
