'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { HeroRequest, HeroTraceData, StateCopy } from '../content/types';
import styles from './HeroBatchingFigure.module.css';

interface RequestSpan {
  readonly request: HeroRequest;
  readonly lane: number;
  readonly startIter: number;
  readonly endIter: number;
}

const KEY_ITERATIONS: readonly { iter: number; label: string; shortLabel: string }[] = [
  { iter: 0, label: '0 Queued', shortLabel: '0' },
  { iter: 6, label: '6 Mid-batch', shortLabel: '6' },
  { iter: 15, label: '15 All admitted', shortLabel: '15' },
  { iter: 28, label: '28 Peak 11 blks', shortLabel: '28' },
  { iter: 42, label: '42 Drain', shortLabel: '42' },
];

const ACCENT_EVENTS = new Set([
  'MID-BATCH ADMIT',
  'PEAK KV ALLOC',
  'EVICT & FREE',
  'DRAIN COMPLETE',
  'BLOCK GROWTH',
]);

function truncatePrompt(prompt: string, maxLen = 46): string {
  const clean = prompt.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1)}…`;
}

function BenchmarkComparisonTable({ trace }: { trace: HeroTraceData }) {
  const { benchmark, requests } = trace;
  const s = benchmark.staticBatching;
  const c = benchmark.continuousPaged;

  return (
    <div className={styles.tablesWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.dataTable}>
          <caption className={styles.tableCaption}>
            Milestone 3 measured comparison — {benchmark.model} ({benchmark.device})
          </caption>
          <thead>
            <tr>
              <th scope="col">Mode</th>
              <th scope="col">Iterations</th>
              <th scope="col">Wall time</th>
              <th scope="col">req/s</th>
              <th scope="col">tok/s</th>
              <th scope="col">Peak KV</th>
              <th scope="col">Max waste / req</th>
              <th scope="col">Avg waste</th>
              <th scope="col">Parity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Static (contiguous, {s.reservedTokensPerSlot} tok/slot)</th>
              <td className="tabular">{s.iterations}</td>
              <td className="tabular">{s.wallTimeSeconds.toFixed(3)} s</td>
              <td className="tabular">{s.requestsPerSecond.toFixed(3)}</td>
              <td className="tabular">{s.tokensPerSecond.toFixed(2)}</td>
              <td className="tabular">{s.peakKvMb.toFixed(2)} MB</td>
              <td className="tabular">{s.maxWastedTokensPerReq} tok</td>
              <td className="tabular">{s.avgWastePct.toFixed(1)}%</td>
              <td className="tabular">{s.exactMatch}</td>
            </tr>
            <tr className={styles.dataTableHighlight}>
              <th scope="row">Continuous (paged, {c.blockSizeTokens}-tok blocks)</th>
              <td className="tabular">{c.iterations}</td>
              <td className="tabular">{c.wallTimeSeconds.toFixed(3)} s</td>
              <td className="tabular">
                {c.requestsPerSecond.toFixed(3)} ({benchmark.speedupFactor})
              </td>
              <td className="tabular">{c.tokensPerSecond.toFixed(2)}</td>
              <td className="tabular">
                {c.peakKvMb.toFixed(2)} MB ({c.peakBlocks} blks, -{benchmark.peakKvReductionPct})
              </td>
              <td className="tabular">{c.maxWastedTokensPerReq} tok</td>
              <td className="tabular">{c.avgWastePct.toFixed(1)}%</td>
              <td className="tabular">
                {c.exactMatch} · {c.leakedBlocks} leaked
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.dataTable}>
          <caption className={styles.tableCaption}>
            Workload — 8 concurrent prompts ({trace.sourceFiles[0]})
          </caption>
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Prompt</th>
              <th scope="col">Prompt tok</th>
              <th scope="col">Max new</th>
              <th scope="col">Total KV</th>
              <th scope="col">Blocks (16 tok)</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <th scope="row" className="tabular">
                  {req.tag}
                </th>
                <td className={styles.promptCell}>{req.prompt.replace(/\n/g, '↵ ')}</td>
                <td className="tabular">{req.promptTokens}</td>
                <td className="tabular">{req.maxNewTokens}</td>
                <td className="tabular">{req.totalKvTokens}</td>
                <td className="tabular">{req.blocksNeeded}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.tableSource}>Source: {benchmark.source}</p>
    </div>
  );
}

export function HeroBatchingFigure({
  trace,
  copy,
}: {
  trace: HeroTraceData;
  copy: StateCopy;
}) {
  const maxIter = trace.frames.length > 0 ? trace.frames.length - 1 : 0;
  const hasValidTrace = trace.frames.length > 1 && trace.requests.length > 0;

  const [iteration, setIteration] = useState(0);
  const [viewMode, setViewMode] = useState<'timeline' | 'table'>('timeline');
  const [inspectedRequestId, setInspectedRequestId] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [nonStickyFallback, setNonStickyFallback] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const manualOverrideRef = useRef(false);
  const lastManualScrollYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const inViewRef = useRef(true);

  const requestMap = useMemo(() => {
    const map = new Map<number, HeroRequest>();
    for (const r of trace.requests) map.set(r.id, r);
    return map;
  }, [trace.requests]);

  const requestSpans = useMemo(() => {
    const spans = new Map<number, RequestSpan>();
    for (const frame of trace.frames) {
      if (frame.iteration === 0) continue;
      for (const slot of frame.slots) {
        if (slot.requestId === null) continue;
        const req = requestMap.get(slot.requestId);
        if (!req) continue;
        const existing = spans.get(slot.requestId);
        if (!existing) {
          spans.set(slot.requestId, {
            request: req,
            lane: slot.lane,
            startIter: frame.iteration,
            endIter: frame.iteration,
          });
        } else {
          spans.set(slot.requestId, {
            ...existing,
            endIter: Math.max(existing.endIter, frame.iteration),
          });
        }
      }
    }
    return [...spans.values()];
  }, [trace.frames, requestMap]);

  const lanes = useMemo(() => {
    const grouped: RequestSpan[][] = Array.from({ length: trace.maxBatchSize }, () => []);
    for (const span of requestSpans) {
      grouped[span.lane]?.push(span);
    }
    for (const list of grouped) list.sort((a, b) => a.startIter - b.startIter);
    return grouped;
  }, [requestSpans, trace.maxBatchSize]);

  // Respect prefers-reduced-motion live updates
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Fall back to non-sticky layout if viewport is shorter than the stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const stickyTop = window.innerWidth < 768 ? 60 : 64;
      setNonStickyFallback(rect.height > window.innerHeight - stickyTop);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [viewMode]);

  // Demand-driven linear scroll scrub (plays once 0 -> 42, zero loop)
  useEffect(() => {
    if (!hasValidTrace || reducedMotion || viewMode !== 'timeline' || nonStickyFallback) {
      return;
    }

    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const updateFromScroll = () => {
      rafRef.current = null;
      if (!inViewRef.current) return;

      if (manualOverrideRef.current) {
        if (Math.abs(window.scrollY - lastManualScrollYRef.current) <= 12) {
          return;
        }
        manualOverrideRef.current = false;
      }

      const trackRect = track.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const stickyTop = window.innerWidth < 768 ? 60 : 64;
      const scrollable = Math.max(1, trackRect.height - stageRect.height);
      const rawProgress = (stickyTop - trackRect.top) / scrollable;
      const clamped = Math.min(1, Math.max(0, rawProgress));
      const nextIter = Math.round(clamped * maxIter);
      setIteration((prev) => (prev === nextIter ? prev : nextIter));
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateFromScroll);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = Boolean(entry?.isIntersecting);
        if (inViewRef.current) {
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();
        } else {
          window.removeEventListener('scroll', onScroll);
        }
      },
      { rootMargin: '25% 0px 25% 0px' }
    );

    io.observe(track);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [hasValidTrace, maxIter, reducedMotion, viewMode, nonStickyFallback]);

  const setManualIteration = (next: number) => {
    const clamped = Math.min(maxIter, Math.max(0, next));
    manualOverrideRef.current = true;
    lastManualScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    setIteration(clamped);
  };

  if (!hasValidTrace) {
    return (
      <div className="container">
        <div className={styles.errorBox} role="alert">
          <p className={styles.errorTitle}>{copy.heroErrorTitle}</p>
          <p className={styles.errorBody}>{copy.heroErrorBody}</p>
          <BenchmarkComparisonTable trace={trace} />
        </div>
      </div>
    );
  }

  const frame = trace.frames[iteration] ?? trace.frames[0];
  const progressPct = maxIter > 0 ? (frame.iteration / maxIter) * 100 : 0;
  const isAccentEvent = ACCENT_EVENTS.has(frame.eventLabel);

  // Build annotation line (inspected request overrides default iteration readout)
  const inspectedReq = inspectedRequestId !== null ? requestMap.get(inspectedRequestId) : undefined;
  let activeAnnotation = frame.iteration === 0 ? copy.heroEmptyLabel : frame.annotation;
  if (inspectedReq) {
    const activeSlot = frame.slots.find((s) => s.requestId === inspectedReq.id);
    const isDone = frame.completedIds.includes(inspectedReq.id);
    if (activeSlot) {
      const blocksLabel = activeSlot.blockTable.map((b) => `B${b}`).join(', ');
      const cachedDecoded = Math.max(0, activeSlot.generatedTokens - 1);
      activeAnnotation = `${inspectedReq.tag} "${truncatePrompt(inspectedReq.prompt)}" — ${activeSlot.kvTokens} cached KV tok (${inspectedReq.promptTokens}p + ${cachedDecoded}d) · ${activeSlot.generatedTokens}/${inspectedReq.maxNewTokens} out → [${blocksLabel}]`;
    } else if (isDone) {
      activeAnnotation = `${inspectedReq.tag} "${truncatePrompt(inspectedReq.prompt)}" — completed (${inspectedReq.promptTokens}p + ${inspectedReq.maxNewTokens}g, blocks freed).`;
    } else {
      activeAnnotation = `${inspectedReq.tag} "${truncatePrompt(inspectedReq.prompt)}" — queued (${inspectedReq.promptTokens} prompt tok, max ${inspectedReq.maxNewTokens} new tok).`;
    }
  }

  const isStaticLayout = reducedMotion || nonStickyFallback || viewMode === 'table';

  return (
    <div
      ref={trackRef}
      className={styles.scrubTrack}
      data-static={isStaticLayout ? 'true' : 'false'}
      data-iteration={frame.iteration}
    >
      <div
        ref={stageRef}
        className={`container ${styles.figureStage}`}
        data-static={isStaticLayout ? 'true' : 'false'}
      >
        <figure className={styles.figure} aria-label={trace.title}>
          {/* Header bar */}
          <div className={styles.headerBar}>
            <div className={styles.headerTitleGroup}>
              <span className={styles.instrumentLabel}>
                <span className={styles.labelDesktop}>
                  MILESTONE 3 · PAGEDATTENTION + CONTINUOUS BATCHING
                </span>
                <span className={styles.labelCompact}>
                  M3 · PAGED KV BATCHING
                </span>
              </span>
              <span className={styles.instrumentMeta}>{trace.benchmark.model} · block_size={trace.blockSizeTokens}</span>
            </div>

            <div className={styles.headerRight}>
              <div className={styles.iterReadout} aria-live="polite">
                <span className={`tabular ${styles.iterCount}`} data-testid="hero-iter">
                  ITER {String(frame.iteration).padStart(2, '0')} / {maxIter}
                </span>
                <span
                  className={styles.eventLabel}
                  data-accent={isAccentEvent ? 'true' : 'false'}
                  data-testid="hero-event"
                >
                  {frame.eventLabel}
                </span>
              </div>

              <div className={styles.viewToggle} role="group" aria-label="Figure view mode">
                <button
                  type="button"
                  className={styles.toggleBtn}
                  aria-pressed={viewMode === 'timeline'}
                  onClick={() => setViewMode('timeline')}
                >
                  Timeline
                </button>
                <button
                  type="button"
                  className={styles.toggleBtn}
                  aria-pressed={viewMode === 'table'}
                  onClick={() => setViewMode('table')}
                >
                  Data table
                </button>
              </div>
            </div>

            <div className={styles.progressTrack} aria-hidden="true">
              <div
                className={styles.progressFill}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {viewMode === 'table' ? (
            <BenchmarkComparisonTable trace={trace} />
          ) : (
            <div className={styles.bodyGrid}>
              {/* Left 7/12: 4-Lane Batching Timeline + Static Ref + Queue */}
              <div className={styles.timelineCol}>
                <div className={styles.subheadRow}>
                  <span className={styles.subhead}>CONTINUOUS BATCHING (4 LANES × 42 ITERS)</span>
                  <span className={styles.subheadMeta}>Scroll or hover any request</span>
                </div>

                <div className={styles.lanesFrame}>
                  {/* Axis header */}
                  <div className={styles.axisRow} aria-hidden="true">
                    <span className={styles.laneNameSpacer} />
                    <div className={styles.axisTicks}>
                      <span>0</span>
                      <span>10</span>
                      <span>20</span>
                      <span>30</span>
                      <span>42</span>
                    </div>
                  </div>

                  <div className={styles.lanesList}>
                    {lanes.map((laneSpans, laneIdx) => (
                      <div key={laneIdx} className={styles.laneRow}>
                        <span className={`tabular ${styles.laneName}`}>L{laneIdx}</span>
                        <div className={styles.laneTrack}>
                          {laneSpans.map((span) => {
                            const leftPct = ((span.startIter - 1) / maxIter) * 100;
                            const widthPct = ((span.endIter - span.startIter + 1) / maxIter) * 100;
                            const isStarted = frame.iteration >= span.startIter;
                            const isDone = frame.iteration > span.endIter;
                            const isActive =
                              frame.iteration >= span.startIter && frame.iteration <= span.endIter;
                            const currentSlot = frame.slots.find(
                              (s) => s.requestId === span.request.id
                            );
                            const isEventHit = Boolean(
                              currentSlot &&
                                (currentSlot.newlyAdmitted ||
                                  currentSlot.newlyAllocatedBlocks.length > 0 ||
                                  currentSlot.freedBlocks.length > 0)
                            );
                            const isHighlighted = inspectedRequestId === span.request.id;
                            const isDimmed =
                              inspectedRequestId !== null && inspectedRequestId !== span.request.id;

                            const state = isActive
                              ? isEventHit
                                ? 'event'
                                : 'active'
                              : isDone
                                ? 'done'
                                : isStarted
                                  ? 'active'
                                  : 'future';

                            return (
                              <button
                                key={span.request.id}
                                type="button"
                                className={styles.reqBar}
                                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                                data-req-id={span.request.id}
                                data-state={state}
                                data-highlighted={isHighlighted ? 'true' : 'false'}
                                data-dimmed={isDimmed ? 'true' : 'false'}
                                aria-label={`${span.request.tag}: ${span.request.promptTokens} prompt tokens, ${span.request.maxNewTokens} generated, iterations ${span.startIter} to ${span.endIter}`}
                                onMouseEnter={() => setInspectedRequestId(span.request.id)}
                                onMouseLeave={() => setInspectedRequestId(null)}
                                onFocus={() => setInspectedRequestId(span.request.id)}
                                onBlur={() => setInspectedRequestId(null)}
                                onClick={() => setManualIteration(span.startIter)}
                              >
                                <span className={`tabular ${styles.reqTag}`}>
                                  {span.request.tag}
                                </span>
                              </button>
                            );
                          })}

                          {/* Linear vertical scrub cursor */}
                          <span
                            className={styles.scrubCursor}
                            aria-hidden="true"
                            style={{
                              left: `${progressPct}%`,
                              opacity: frame.iteration === 0 ? 0.35 : 1,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Static Batching Horizon Comparison */}
                <div className={styles.staticRow}>
                  <span className={styles.laneName}>STATIC</span>
                  <div className={styles.staticTrack}>
                    <div
                      className={styles.staticMarker}
                      style={{ width: `${(42 / 62) * 100}%` }}
                    >
                      <span className="tabular">42 paged</span>
                    </div>
                    <div className={styles.staticTail}>
                      <span className={`tabular ${styles.staticTailDesktop}`}>+20 wasted iters → 62</span>
                      <span className={`tabular ${styles.staticTailMobile}`}>+20 → 62</span>
                    </div>
                  </div>
                </div>

                {/* Queue / Done strip */}
                <div className={styles.queueRow}>
                  <div className={styles.queueGroup}>
                    <span className={styles.queueLabel}>QUEUE</span>
                    {frame.waitingQueue.length === 0 ? (
                      <span className={styles.queueEmpty}>empty</span>
                    ) : (
                      frame.waitingQueue.map((rid) => {
                        const req = requestMap.get(rid);
                        if (!req) return null;
                        const isHighlighted = inspectedRequestId === rid;
                        return (
                          <button
                            key={rid}
                            type="button"
                            className={`tabular ${styles.queueTag}`}
                            data-highlighted={isHighlighted ? 'true' : 'false'}
                            onMouseEnter={() => setInspectedRequestId(rid)}
                            onMouseLeave={() => setInspectedRequestId(null)}
                            onFocus={() => setInspectedRequestId(rid)}
                            onBlur={() => setInspectedRequestId(null)}
                          >
                            {req.tag}
                          </button>
                        );
                      })
                    )}
                  </div>
                  <div className={`tabular ${styles.doneSummary}`}>
                    DONE {frame.completedIds.length} / {trace.requests.length}
                  </div>
                </div>
              </div>

              {/* Right 5/12: Active BlockTable + Physical KVBlockPool */}
              <div className={styles.poolCol}>
                <div className={styles.subheadRow}>
                  <span className={styles.subhead}>BLOCK TABLE (LOGICAL → PHYSICAL)</span>
                </div>

                <div className={styles.blockTableList}>
                  {frame.slots.map((slot) => {
                    const req = slot.requestId !== null ? requestMap.get(slot.requestId) : undefined;
                    const isHighlighted =
                      slot.requestId !== null && inspectedRequestId === slot.requestId;
                    const isDimmed =
                      inspectedRequestId !== null &&
                      slot.requestId !== null &&
                      inspectedRequestId !== slot.requestId;
                    const isEvent =
                      slot.newlyAdmitted ||
                      slot.newlyAllocatedBlocks.length > 0 ||
                      slot.freedBlocks.length > 0;

                    if (!req) {
                      return (
                        <div key={slot.lane} className={styles.btRow} data-idle="true">
                          <span className={`tabular ${styles.btLane}`}>L{slot.lane}</span>
                          <span className={styles.btIdle}>idle</span>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={slot.lane}
                        type="button"
                        className={styles.btRow}
                        data-req-id={req.id}
                        data-event={isEvent ? 'true' : 'false'}
                        data-highlighted={isHighlighted ? 'true' : 'false'}
                        data-dimmed={isDimmed ? 'true' : 'false'}
                        onMouseEnter={() => setInspectedRequestId(req.id)}
                        onMouseLeave={() => setInspectedRequestId(null)}
                        onFocus={() => setInspectedRequestId(req.id)}
                        onBlur={() => setInspectedRequestId(null)}
                      >
                        <span className={`tabular ${styles.btLane}`}>L{slot.lane}</span>
                        <span className={`tabular ${styles.btReq}`}>{req.tag}</span>
                        <span className={`tabular ${styles.btTok}`}>{slot.kvTokens} tok</span>
                        <span className={`tabular ${styles.btBlocks}`}>
                          → [{slot.blockTable.map((b) => `B${b}`).join(', ')}]
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className={styles.subheadRow}>
                  <span className={styles.subhead}>
                    PHYSICAL KV POOL (B0–B{trace.visiblePoolBlocks - 1} OF {trace.totalPoolBlocks})
                  </span>
                </div>

                <div className={styles.poolGrid}>
                  {frame.physicalBlocks.map((block) => {
                    const owner =
                      block.ownerRequestId !== null ? requestMap.get(block.ownerRequestId) : undefined;
                    const fillPct = Math.round((block.filledSlots / trace.blockSizeTokens) * 100);
                    const isHighlighted =
                      block.ownerRequestId !== null && inspectedRequestId === block.ownerRequestId;
                    const isDimmed =
                      inspectedRequestId !== null &&
                      (block.ownerRequestId === null || inspectedRequestId !== block.ownerRequestId);
                    const stateLabel =
                      block.event === 'allocated'
                        ? 'ALLOC'
                        : block.event === 'freed'
                          ? 'FREE↑'
                          : block.event === 'read'
                            ? 'READ'
                            : 'FREE';

                    return (
                      <button
                        key={block.id}
                        type="button"
                        className={styles.blockTile}
                        data-block-id={block.id}
                        data-owner-id={block.ownerRequestId ?? ''}
                        data-event={block.event}
                        data-highlighted={isHighlighted ? 'true' : 'false'}
                        data-dimmed={isDimmed ? 'true' : 'false'}
                        aria-label={
                          owner
                            ? `Block B${block.id}, ${owner.tag}, ${block.filledSlots} of ${trace.blockSizeTokens} slots, ${stateLabel}`
                            : `Block B${block.id}, free`
                        }
                        onMouseEnter={() => {
                          if (block.ownerRequestId !== null) {
                            setInspectedRequestId(block.ownerRequestId);
                          }
                        }}
                        onMouseLeave={() => setInspectedRequestId(null)}
                        onFocus={() => {
                          if (block.ownerRequestId !== null) {
                            setInspectedRequestId(block.ownerRequestId);
                          }
                        }}
                        onBlur={() => setInspectedRequestId(null)}
                      >
                        <div className={styles.blockTop}>
                          <span className={`tabular ${styles.blockId}`}>B{block.id}</span>
                          <span className={styles.blockState}>{stateLabel}</span>
                        </div>
                        <span className={`tabular ${styles.blockOwner}`}>
                          {owner ? owner.tag : '—'}
                        </span>
                        <span className={styles.blockFillTrack} aria-hidden="true">
                          <span
                            className={styles.blockFillBar}
                            style={{ width: `${fillPct}%` }}
                          />
                        </span>
                      </button>
                    );
                  })}

                  <div className={styles.poolSummaryTile} aria-label={`${trace.untouchedFreeBlockCount} untouched free blocks`}>
                    <span className={`tabular ${styles.poolSummaryNum}`}>
                      +{trace.untouchedFreeBlockCount}
                    </span>
                    <span className={styles.poolSummaryLabel}>free</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live annotation + 4 tabular metrics */}
          <div className={styles.footerBar}>
            <p className={styles.annotation} data-testid="hero-annotation">
              {activeAnnotation}
            </p>

            <dl className={styles.metricsRow}>
              <div className={styles.metricCell}>
                <dt className={styles.metricLabel}>KV POOL</dt>
                <dd className={`tabular ${styles.metricValue}`} data-testid="hero-kv-pool">
                  {frame.iteration === maxIter
                    ? `0 / ${trace.totalPoolBlocks} · 0.00 MB`
                    : `${frame.usedBlocks} / ${trace.totalPoolBlocks} · ${frame.kvMemoryMb.toFixed(2)} MB`}
                </dd>
                <dd className={styles.metricDenom}>
                  peak {trace.benchmark.continuousPaged.peakBlocks} / {trace.benchmark.continuousPaged.peakKvMb.toFixed(2)} MB vs {trace.benchmark.staticBatching.peakKvMb.toFixed(2)} MB
                </dd>
              </div>
              <div className={styles.metricCell}>
                <dt className={styles.metricLabel}>STEP WASTE</dt>
                <dd className={`tabular ${styles.metricValue}`}>{frame.stepWastePct.toFixed(1)}%</dd>
                <dd className={styles.metricDenom}>
                  avg {trace.benchmark.continuousPaged.avgWastePct.toFixed(1)}% vs {trace.benchmark.staticBatching.avgWastePct.toFixed(1)}% static
                </dd>
              </div>
              <div className={styles.metricCell}>
                <dt className={styles.metricLabel}>COMPLETED</dt>
                <dd className={`tabular ${styles.metricValue}`}>
                  {frame.completedIds.length} / {trace.requests.length} reqs
                </dd>
                <dd className={styles.metricDenom}>
                  {trace.benchmark.continuousPaged.exactMatch} exact · {trace.benchmark.continuousPaged.leakedBlocks} leaked
                </dd>
              </div>
              <div className={styles.metricCell}>
                <dt className={styles.metricLabel}>THROUGHPUT</dt>
                <dd className={`tabular ${styles.metricValue}`}>
                  {trace.benchmark.continuousPaged.requestsPerSecond.toFixed(3)} req/s ({trace.benchmark.speedupFactor})
                </dd>
                <dd className={styles.metricDenom}>
                  {trace.benchmark.continuousPaged.tokensPerSecond.toFixed(2)} vs {trace.benchmark.staticBatching.tokensPerSecond.toFixed(2)} tok/s
                </dd>
              </div>
            </dl>

            {/* Manual scrubber & key-moment controls */}
            {viewMode === 'timeline' && (
              <div className={styles.controlsRow}>
                <div className={styles.scrubberGroup}>
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    disabled={frame.iteration === 0}
                    onClick={() => setManualIteration(frame.iteration - 1)}
                    aria-label="Previous iteration"
                  >
                    Prev
                  </button>
                  <label htmlFor="hero-iter-slider" className="sr-only">
                    Scrub scheduler iteration from 0 to {maxIter}
                  </label>
                  <input
                    id="hero-iter-slider"
                    type="range"
                    min={0}
                    max={maxIter}
                    step={1}
                    value={frame.iteration}
                    onChange={(e) => setManualIteration(Number(e.target.value))}
                    className={styles.slider}
                  />
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    disabled={frame.iteration === maxIter}
                    onClick={() => setManualIteration(frame.iteration + 1)}
                    aria-label="Next iteration"
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    onClick={() => setManualIteration(0)}
                  >
                    Reset
                  </button>
                </div>

                <div className={styles.jumpsGroup} role="group" aria-label="Jump to scheduler milestone">
                  {KEY_ITERATIONS.map((item) => (
                    <button
                      key={item.iter}
                      type="button"
                      className={`tabular ${styles.jumpBtn}`}
                      data-active={frame.iteration === item.iter ? 'true' : 'false'}
                      aria-label={`Jump to iteration ${item.label}`}
                      onClick={() => setManualIteration(item.iter)}
                    >
                      <span className={styles.jumpDesktop}>{item.label}</span>
                      <span className={styles.jumpMobile}>{item.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <figcaption className={styles.sourceCaption}>
            <span className={styles.captionHintDesktop}>
              {reducedMotion
                ? 'Reduced motion active: use Prev, Next, or the slider to inspect each iteration. '
                : 'Scroll to scrub iterations 0 → 42 once (no loop). '}
            </span>
            Source:{' '}
            <a
              href={trace.sourceRepo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sourceLink}
            >
              OnlineBunker/llm-inference-engine
            </a>{' '}
            <span className={styles.captionHintDesktop}>
              (<code>tests/test_paged.py</code>, <code>paged_attention.py</code>, <code>BENCHMARKS.md</code>).
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
