/**
 * Strict content schemas for the rebuilt portfolio.
 * Every numeric claim carries an explicit denominator and source reference.
 */

export interface VerifiedMetric {
  readonly label: string;
  readonly value: string;
  readonly denominator: string;
  readonly source: string;
  readonly comparison?: string;
}

export type LinkKind = 'repo' | 'live' | 'pr' | 'profile' | 'email';

export interface VerifiedLink {
  readonly label: string;
  readonly href: string;
  readonly kind: LinkKind;
  readonly note?: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

/* ── Hero Batching Timeline Trace (llm-inference-engine Milestone 3) ───────── */

export interface HeroRequest {
  readonly id: number;
  readonly tag: string;
  readonly prompt: string;
  readonly promptTokens: number;
  readonly maxNewTokens: number;
  readonly totalKvTokens: number;
  readonly blocksNeeded: number;
}

export type HeroSlotPhase = 'idle' | 'prefill' | 'decode' | 'finishing';

export interface HeroSlotState {
  readonly lane: number;
  readonly requestId: number | null;
  readonly phase: HeroSlotPhase;
  readonly kvTokens: number;
  readonly generatedTokens: number;
  readonly maxNewTokens: number;
  readonly blockTable: readonly number[];
  readonly newlyAdmitted: boolean;
  readonly newlyAllocatedBlocks: readonly number[];
  readonly readBlocks: readonly number[];
  readonly freedBlocks: readonly number[];
}

export type PhysicalBlockEvent = 'free' | 'allocated' | 'read' | 'freed';

export interface HeroPhysicalBlockState {
  readonly id: number;
  readonly ownerRequestId: number | null;
  readonly filledSlots: number;
  readonly event: PhysicalBlockEvent;
}

export interface HeroIterationFrame {
  readonly iteration: number;
  readonly waitingQueue: readonly number[];
  readonly slots: readonly HeroSlotState[];
  readonly completedIds: readonly number[];
  readonly physicalBlocks: readonly HeroPhysicalBlockState[];
  readonly usedBlocks: number;
  readonly freeBlocks: number;
  readonly kvMemoryMb: number;
  readonly stepWastePct: number;
  readonly eventLabel: string;
  readonly annotation: string;
}

export interface HeroBenchmarkComparison {
  readonly model: string;
  readonly device: string;
  readonly workloadSummary: string;
  readonly staticBatching: {
    readonly iterations: number;
    readonly wallTimeSeconds: number;
    readonly requestsPerSecond: number;
    readonly tokensPerSecond: number;
    readonly peakKvMb: number;
    readonly reservedTokensPerSlot: number;
    readonly maxWastedTokensPerReq: number;
    readonly avgWastePct: number;
    readonly exactMatch: string;
  };
  readonly continuousPaged: {
    readonly iterations: number;
    readonly wallTimeSeconds: number;
    readonly requestsPerSecond: number;
    readonly tokensPerSecond: number;
    readonly peakKvMb: number;
    readonly peakBlocks: number;
    readonly blockSizeTokens: number;
    readonly maxWastedTokensPerReq: number;
    readonly avgWastePct: number;
    readonly leakedBlocks: number;
    readonly exactMatch: string;
  };
  readonly speedupFactor: string;
  readonly peakKvReductionPct: string;
  readonly source: string;
}

export interface HeroTraceData {
  readonly title: string;
  readonly subtitle: string;
  readonly sourceRepo: string;
  readonly sourceFiles: readonly string[];
  readonly blockSizeTokens: number;
  readonly maxBatchSize: number;
  readonly totalPoolBlocks: number;
  readonly visiblePoolBlocks: number;
  readonly untouchedFreeBlockCount: number;
  readonly bytesPerBlock: number;
  readonly requests: readonly HeroRequest[];
  readonly frames: readonly HeroIterationFrame[];
  readonly benchmark: HeroBenchmarkComparison;
}

/* ── Case Studies ──────────────────────────────────────────────────────────── */

export interface CaseStudyDecision {
  readonly title: string;
  readonly rationale: string;
  readonly evidence: string;
  readonly source: string;
}

export interface CaseStudyFailure {
  readonly title: string;
  readonly detail: string;
  readonly impact: string;
  readonly source: string;
}

export interface CaseStudy {
  readonly id: 'llm-inference-engine' | 'agent-forge' | 'lumi';
  readonly index: '01' | '02' | '03';
  readonly title: string;
  readonly subtitle: string;
  readonly problem: string;
  readonly firstScreenResults: readonly VerifiedMetric[];
  readonly decisions: readonly CaseStudyDecision[];
  readonly failures: readonly CaseStudyFailure[];
  readonly stack: readonly string[];
  readonly links: readonly VerifiedLink[];
  readonly liveNote?: string;
}

/* ── Open Source Ledger ────────────────────────────────────────────────────── */

export type PrLanguage = 'Python' | 'JavaScript';

export interface MergedPullRequest {
  readonly repo: string;
  readonly number: number;
  readonly title: string;
  readonly mergedDate: string;
  readonly url: string;
  readonly language: PrLanguage;
}

export interface OpenSourceRepoGroup {
  readonly repo: string;
  readonly repoUrl: string;
  readonly language: PrLanguage;
  readonly prCount: number;
  readonly summary: string;
  readonly prs: readonly MergedPullRequest[];
}

export interface OpenSourceData {
  readonly heading: string;
  readonly totalMergedThirdParty: number;
  readonly totalRepositories: number;
  readonly totalMergedAllRepos: number;
  readonly pythonPrCount: number;
  readonly javascriptPrCount: number;
  readonly verifiedDate: string;
  readonly scopeNote: string;
  readonly excludedNote: string;
  readonly sourceQuery: string;
  readonly repoGroups: readonly OpenSourceRepoGroup[];
}

/* ── Experience, Education, Recognition ────────────────────────────────────── */

export interface ExperienceRole {
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly location: string;
  readonly bullets: readonly string[];
  readonly source: string;
}

export interface EducationRecord {
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
  readonly location: string;
  readonly coursework: readonly string[];
  readonly source: string;
}

export interface RecognitionRecord {
  readonly title: string;
  readonly detail: string;
  readonly source: string;
}

export interface ExperienceData {
  readonly roles: readonly ExperienceRole[];
  readonly education: EducationRecord;
  readonly recognition: readonly RecognitionRecord[];
}

/* ── Site Metadata & Non-Happy States ──────────────────────────────────────── */

export interface StateCopy {
  readonly loadingTitle: string;
  readonly loadingDetail: string;
  readonly errorTitle: string;
  readonly errorBody: string;
  readonly errorRetryLabel: string;
  readonly notFoundCode: string;
  readonly notFoundTitle: string;
  readonly notFoundBody: string;
  readonly notFoundActionLabel: string;
  readonly heroHydratingLabel: string;
  readonly heroEmptyLabel: string;
  readonly heroErrorTitle: string;
  readonly heroErrorBody: string;
  readonly openSourceEmptyTitle: string;
  readonly openSourceEmptyBody: string;
  readonly openSourceEmptyResetLabel: string;
}

export interface SiteContent {
  readonly name: string;
  readonly location: string;
  readonly email: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly lead: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly nav: readonly NavItem[];
  readonly contactLinks: readonly VerifiedLink[];
  readonly contactLead: string;
  readonly states: StateCopy;
}

/* ── Audit Source Ledger ───────────────────────────────────────────────────── */

export interface AuditEntry {
  readonly id: string;
  readonly section: 'site' | 'hero' | 'llm-inference-engine' | 'agent-forge' | 'lumi' | 'open-source' | 'experience';
  readonly claim: string;
  readonly value?: string;
  readonly denominator?: string;
  readonly sourceFile: string;
  readonly sourceNotes: string;
  readonly invented: false;
}
