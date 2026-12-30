#!/usr/bin/env python3
"""Generate content/hero-trace.ts from the exact Milestone 3 paged batching workload.

Mirrors ContinuousBatchingScheduler, KVBlockPool, and run_static_batching from
OnlineBunker/llm-inference-engine/src/llm_engine/paged_attention.py with the
exact 8 CONCURRENT_PROMPTS from tests/test_paged.py and verified Qwen/Qwen2.5-0.5B
token lengths. Asserts parity against BENCHMARKS.md before writing output.
"""

from __future__ import annotations

from collections import deque
import json
from pathlib import Path
from typing import Any

# Verified verbatim from OnlineBunker/llm-inference-engine/tests/test_paged.py
# Prompt token counts verified using Qwen/Qwen2.5-0.5B tokenizer.json against
# Milestone 1 (5, 17, 22) and Milestone 3 (42 iters, 11 blocks, 15 max waste,
# 23.6% avg waste, 62 static iters, 124 static max waste, 84.2% static avg waste).
WORKLOAD: list[dict[str, Any]] = [
    {"id": 0, "tag": "R0", "prompt": "The capital of France is", "promptTokens": 5, "maxNewTokens": 4},
    {"id": 1, "tag": "R1", "prompt": "Explain why modern CPUs use L1, L2, and L3 caches:", "promptTokens": 17, "maxNewTokens": 28},
    {"id": 2, "tag": "R2", "prompt": "2 + 2 =", "promptTokens": 5, "maxNewTokens": 5},
    {"id": 3, "tag": "R3", "prompt": "def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n", "promptTokens": 22, "maxNewTokens": 30},
    {"id": 4, "tag": "R4", "prompt": "Water boils at", "promptTokens": 3, "maxNewTokens": 4},
    {"id": 5, "tag": "R5", "prompt": "In operating systems, virtual memory paging works by", "promptTokens": 9, "maxNewTokens": 32},
    {"id": 6, "tag": "R6", "prompt": "The largest planet in our solar system is", "promptTokens": 8, "maxNewTokens": 6},
    {"id": 7, "tag": "R7", "prompt": "Write a short paragraph about why KV caching speeds up transformers:", "promptTokens": 12, "maxNewTokens": 28},
]

# Qwen/Qwen2.5-0.5B FP32 geometry from BENCHMARKS.md & paged_attention.py
NUM_LAYERS = 24
NUM_KV_HEADS = 2
HEAD_DIM = 64
ELEM_SIZE_BYTES = 4
BLOCK_SIZE = 16
NUM_POOL_BLOCKS = 64
MAX_BATCH_SIZE = 4
STATIC_RESERVATION_TOKENS = 128

BYTES_PER_BLOCK = 2 * NUM_LAYERS * NUM_KV_HEADS * BLOCK_SIZE * HEAD_DIM * ELEM_SIZE_BYTES


def ceil_div(a: int, b: int) -> int:
    return (a + b - 1) // b if a > 0 else 0


def run_static_metrics() -> dict[str, Any]:
    total_iterations = 0
    total_gen = 0
    max_wasted = 0
    sum_waste_pct = 0.0
    bytes_per_slot = (
        STATIC_RESERVATION_TOKENS
        * 2
        * NUM_LAYERS
        * NUM_KV_HEADS
        * HEAD_DIM
        * ELEM_SIZE_BYTES
    )
    peak_bytes = 0

    for chunk_start in range(0, len(WORKLOAD), MAX_BATCH_SIZE):
        chunk = WORKLOAD[chunk_start : chunk_start + MAX_BATCH_SIZE]
        chunk_max_gen = max(r["maxNewTokens"] for r in chunk)
        peak_bytes = max(peak_bytes, len(chunk) * bytes_per_slot)

        for step_idx in range(chunk_max_gen):
            total_iterations += 1
            useful_tokens = 0
            for r in chunk:
                eff = r["promptTokens"] + min(step_idx + 1, r["maxNewTokens"])
                useful_tokens += eff
                max_wasted = max(max_wasted, STATIC_RESERVATION_TOKENS - eff)
            reserved = len(chunk) * STATIC_RESERVATION_TOKENS
            sum_waste_pct += ((reserved - useful_tokens) / reserved) * 100.0

        total_gen += sum(r["maxNewTokens"] for r in chunk)

    return {
        "iterations": total_iterations,
        "total_gen": total_gen,
        "peak_kv_mb": peak_bytes / 1e6,
        "max_wasted": max_wasted,
        "avg_waste_pct": sum_waste_pct / total_iterations,
    }


def simulate_continuous() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    free_blocks: deque[int] = deque(range(NUM_POOL_BLOCKS))
    allocated: set[int] = set()
    block_owner: dict[int, int] = {}
    block_filled: dict[int, int] = {}
    touched_blocks: set[int] = set()

    waiting: deque[dict[str, Any]] = deque(
        {
            "id": r["id"],
            "promptTokens": r["promptTokens"],
            "maxNewTokens": r["maxNewTokens"],
            "generated": 0,
            "numTokens": 0,
            "prefilled": False,
            "blocks": [],
        }
        for r in WORKLOAD
    )
    lanes: list[dict[str, Any] | None] = [None] * MAX_BATCH_SIZE
    completed_ids: list[int] = []

    peak_used_blocks = 0
    max_wasted_slots = 0
    sum_waste_pct = 0.0
    total_generated_tokens = 0
    frames: list[dict[str, Any]] = []

    def build_physical_snapshot(
        visible_ids: list[int],
        alloc_set: set[int],
        read_set: set[int],
        freed_set: set[int],
        prev_owners: dict[int, int | None],
    ) -> list[dict[str, Any]]:
        out = []
        for bid in visible_ids:
            if bid in freed_set:
                event = "freed"
                owner = prev_owners.get(bid)
                filled = 0
            elif bid in alloc_set:
                event = "allocated"
                owner = block_owner.get(bid)
                filled = block_filled.get(bid, 0)
            elif bid in read_set:
                event = "read"
                owner = block_owner.get(bid)
                filled = block_filled.get(bid, 0)
            elif bid in allocated:
                event = "read"
                owner = block_owner.get(bid)
                filled = block_filled.get(bid, 0)
            else:
                event = "free"
                owner = None
                filled = 0
            out.append(
                {
                    "id": bid,
                    "ownerRequestId": owner,
                    "filledSlots": filled,
                    "event": event,
                }
            )
        return out

    # We collect raw events per iteration first, then render physical snapshots
    # across the exact set of physical block IDs touched during the entire run.
    raw_steps: list[dict[str, Any]] = []

    # Iteration 0: queued empty state
    raw_steps.append(
        {
            "iteration": 0,
            "waitingQueue": [r["id"] for r in WORKLOAD],
            "slots": [
                {
                    "lane": lane_idx,
                    "requestId": None,
                    "phase": "idle",
                    "kvTokens": 0,
                    "generatedTokens": 0,
                    "maxNewTokens": 0,
                    "blockTable": [],
                    "newlyAdmitted": False,
                    "newlyAllocatedBlocks": [],
                    "readBlocks": [],
                    "freedBlocks": [],
                }
                for lane_idx in range(MAX_BATCH_SIZE)
            ],
            "completedIds": [],
            "usedBlocks": 0,
            "freeBlocks": NUM_POOL_BLOCKS,
            "kvMemoryMb": 0.0,
            "stepWastePct": 0.0,
            "allocSet": set(),
            "readSet": set(),
            "freedSet": set(),
            "ownerSnapshot": {},
            "filledSnapshot": {},
            "prevOwners": {},
            "eventLabel": "QUEUED",
            "annotation": "8 variable-length prompts waiting in FIFO queue; 0 of 64 physical KV blocks allocated.",
        }
    )

    iteration = 0
    while waiting or any(slot is not None for slot in lanes):
        iteration += 1
        newly_admitted_ids: set[int] = set()
        alloc_by_req: dict[int, list[int]] = {}
        read_by_req: dict[int, list[int]] = {}
        freed_by_req: dict[int, list[int]] = {}
        prev_owners: dict[int, int | None] = {bid: block_owner.get(bid) for bid in range(NUM_POOL_BLOCKS)}

        # 1. _admit_waiting(): fill empty lanes in FIFO order
        for lane_idx in range(MAX_BATCH_SIZE):
            if lanes[lane_idx] is None and waiting:
                req = waiting[0]
                needed = ceil_div(req["promptTokens"], BLOCK_SIZE)
                if len(free_blocks) < needed:
                    break
                waiting.popleft()
                bs = [free_blocks.popleft() for _ in range(needed)]
                allocated.update(bs)
                touched_blocks.update(bs)
                for b in bs:
                    block_owner[b] = req["id"]
                    block_filled[b] = 0
                peak_used_blocks = max(peak_used_blocks, len(allocated))
                req["blocks"] = list(bs)
                lanes[lane_idx] = req
                newly_admitted_ids.add(req["id"])
                alloc_by_req.setdefault(req["id"], []).extend(bs)

        # 2. Ensure decode capacity for already-prefilled requests
        for req in lanes:
            if req is None or not req["prefilled"]:
                continue
            needed_total = req["numTokens"] + 1
            needed_blocks = ceil_div(needed_total, BLOCK_SIZE)
            deficit = needed_blocks - len(req["blocks"])
            if deficit > 0:
                bs = [free_blocks.popleft() for _ in range(deficit)]
                allocated.update(bs)
                touched_blocks.update(bs)
                for b in bs:
                    block_owner[b] = req["id"]
                    block_filled[b] = 0
                peak_used_blocks = max(peak_used_blocks, len(allocated))
                req["blocks"].extend(bs)
                alloc_by_req.setdefault(req["id"], []).extend(bs)

        # 3. Record reads (decode re-reads existing KV blocks via read_prefix)
        for req in lanes:
            if req is None:
                continue
            if req["prefilled"]:
                read_by_req[req["id"]] = list(req["blocks"])
            else:
                read_by_req[req["id"]] = []

        # 4. Execute forward_paged step, update filled slots, free finished requests
        active_tokens_sum = 0
        allocated_slots_sum = 0
        slot_snapshots: list[dict[str, Any]] = []
        finished_lanes: list[int] = []
        finished_ids_this_step: list[int] = []

        # Track usage BEFORE freeing finished blocks for the mid-step visual state
        for lane_idx, req in enumerate(lanes):
            if req is None:
                slot_snapshots.append(
                    {
                        "lane": lane_idx,
                        "requestId": None,
                        "phase": "idle",
                        "kvTokens": 0,
                        "generatedTokens": 0,
                        "maxNewTokens": 0,
                        "blockTable": [],
                        "newlyAdmitted": False,
                        "newlyAllocatedBlocks": [],
                        "readBlocks": [],
                        "freedBlocks": [],
                    }
                )
                continue

            was_prefilled = req["prefilled"]
            qlen = req["promptTokens"] if not was_prefilled else 1
            req["numTokens"] += qlen
            req["prefilled"] = True
            req["generated"] += 1
            total_generated_tokens += 1

            # Update exact token fill count inside each physical block
            remaining = req["numTokens"]
            for b in req["blocks"]:
                take = min(BLOCK_SIZE, remaining)
                block_filled[b] = take
                remaining -= take

            wasted = len(req["blocks"]) * BLOCK_SIZE - req["numTokens"]
            max_wasted_slots = max(max_wasted_slots, wasted)
            active_tokens_sum += req["numTokens"]
            allocated_slots_sum += len(req["blocks"]) * BLOCK_SIZE

            is_finishing = req["generated"] >= req["maxNewTokens"]
            phase = "finishing" if is_finishing else ("prefill" if not was_prefilled else "decode")
            freed_here: list[int] = []
            if is_finishing:
                freed_here = list(req["blocks"])
                freed_by_req[req["id"]] = freed_here
                finished_lanes.append(lane_idx)
                finished_ids_this_step.append(req["id"])

            slot_snapshots.append(
                {
                    "lane": lane_idx,
                    "requestId": req["id"],
                    "phase": phase,
                    "kvTokens": req["numTokens"],
                    "generatedTokens": req["generated"],
                    "maxNewTokens": req["maxNewTokens"],
                    "blockTable": list(req["blocks"]),
                    "newlyAdmitted": req["id"] in newly_admitted_ids,
                    "newlyAllocatedBlocks": alloc_by_req.get(req["id"], []),
                    "readBlocks": read_by_req.get(req["id"], []),
                    "freedBlocks": freed_here,
                }
            )

        step_waste_pct = (
            ((allocated_slots_sum - active_tokens_sum) / allocated_slots_sum) * 100.0
            if allocated_slots_sum > 0
            else 0.0
        )
        sum_waste_pct += step_waste_pct

        alloc_set = {b for bs in alloc_by_req.values() for b in bs}
        read_set = {b for bs in read_by_req.values() for b in bs}
        freed_set = {b for bs in freed_by_req.values() for b in bs}
        used_before_free = len(allocated)
        owner_snapshot = dict(block_owner)
        filled_snapshot = dict(block_filled)

        # Actually return freed blocks to FIFO free_blocks deque (matching paged_attention.py)
        for lane_idx in finished_lanes:
            req = lanes[lane_idx]
            assert req is not None
            for b in req["blocks"]:
                allocated.remove(b)
                free_blocks.append(b)
                block_owner.pop(b, None)
                block_filled.pop(b, None)
            req["blocks"] = []
            completed_ids.append(req["id"])
            lanes[lane_idx] = None

        # Choose concise, factual annotation for this iteration
        admitted_list = sorted(newly_admitted_ids)
        grown_list = [
            rid for rid, bs in alloc_by_req.items() if rid not in newly_admitted_ids and bs
        ]
        if iteration == 1:
            event_label = "INITIAL PREFILL"
            annotation = (
                f"Admitted R0–R3 across 4 lanes; allocated {used_before_free} blocks "
                f"({used_before_free * BYTES_PER_BLOCK / 1e6:.2f} MB KV)."
            )
        elif finished_ids_this_step:
            r_names = ", ".join(f"R{rid}" for rid in finished_ids_this_step)
            b_names = ", ".join(f"B{b}" for b in sorted(freed_set))
            if not waiting and all(s is None for s in lanes):
                event_label = "DRAIN COMPLETE"
                annotation = (
                    f"{r_names} finished; freed {b_names}. "
                    f"0 leaked blocks across 64-block pool."
                )
            else:
                event_label = "EVICT & FREE"
                annotation = (
                    f"{r_names} finished; immediately freed {b_names} to the FIFO free list."
                )
        elif admitted_list:
            r_names = ", ".join(f"R{rid}" for rid in admitted_list)
            b_names = ", ".join(f"B{b}" for b in sorted(alloc_set))
            event_label = "MID-BATCH ADMIT"
            annotation = (
                f"Admitted {r_names} into vacated lane(s) without waiting for batch drain; "
                f"allocated {b_names}."
            )
        elif grown_list:
            r_names = ", ".join(f"R{rid}" for rid in grown_list)
            b_names = ", ".join(f"B{b}" for b in sorted(alloc_set))
            if used_before_free == peak_used_blocks:
                event_label = "PEAK KV ALLOC"
                annotation = (
                    f"{r_names} crossed a 16-token boundary; allocated {b_names} "
                    f"(peak: {peak_used_blocks} blocks / {peak_used_blocks * BYTES_PER_BLOCK / 1e6:.2f} MB)."
                )
            else:
                event_label = "BLOCK GROWTH"
                annotation = (
                    f"{r_names} crossed a 16-token boundary; appended non-contiguous block(s) {b_names}."
                )
        else:
            event_label = "DECODE STEP"
            annotation = (
                f"Re-read {len(read_set)} paged KV blocks via block tables; "
                f"step waste {step_waste_pct:.1f}%."
            )

        raw_steps.append(
            {
                "iteration": iteration,
                "waitingQueue": [r["id"] for r in waiting],
                "slots": slot_snapshots,
                "completedIds": list(completed_ids),
                "usedBlocks": used_before_free if finished_ids_this_step else len(allocated),
                "freeBlocks": NUM_POOL_BLOCKS - (used_before_free if finished_ids_this_step else len(allocated)),
                "kvMemoryMb": round((used_before_free if finished_ids_this_step else len(allocated)) * BYTES_PER_BLOCK / 1e6, 2),
                "stepWastePct": round(step_waste_pct, 1),
                "allocSet": alloc_set,
                "readSet": read_set,
                "freedSet": freed_set,
                "ownerSnapshot": owner_snapshot,
                "filledSnapshot": filled_snapshot,
                "prevOwners": prev_owners,
                "eventLabel": event_label,
                "annotation": annotation,
            }
        )

    visible_ids = sorted(touched_blocks)
    for raw in raw_steps:
        phys = []
        for bid in visible_ids:
            if bid in raw["freedSet"]:
                event = "freed"
                owner = raw["prevOwners"].get(bid)
                filled = 0
            elif bid in raw["allocSet"]:
                event = "allocated"
                owner = raw["ownerSnapshot"].get(bid)
                filled = raw["filledSnapshot"].get(bid, 0)
            elif bid in raw["readSet"]:
                event = "read"
                owner = raw["ownerSnapshot"].get(bid)
                filled = raw["filledSnapshot"].get(bid, 0)
            elif bid in raw["ownerSnapshot"]:
                event = "read"
                owner = raw["ownerSnapshot"].get(bid)
                filled = raw["filledSnapshot"].get(bid, 0)
            else:
                event = "free"
                owner = None
                filled = 0
            phys.append(
                {
                    "id": bid,
                    "ownerRequestId": owner,
                    "filledSlots": filled,
                    "event": event,
                }
            )
        frames.append(
            {
                "iteration": raw["iteration"],
                "waitingQueue": raw["waitingQueue"],
                "slots": raw["slots"],
                "completedIds": raw["completedIds"],
                "physicalBlocks": phys,
                "usedBlocks": raw["usedBlocks"],
                "freeBlocks": raw["freeBlocks"],
                "kvMemoryMb": raw["kvMemoryMb"],
                "stepWastePct": raw["stepWastePct"],
                "eventLabel": raw["eventLabel"],
                "annotation": raw["annotation"],
            }
        )

    stats = {
        "iterations": iteration,
        "total_gen": total_generated_tokens,
        "peak_blocks": peak_used_blocks,
        "peak_kv_mb": (peak_used_blocks * BYTES_PER_BLOCK) / 1e6,
        "max_wasted": max_wasted_slots,
        "avg_waste_pct": sum_waste_pct / iteration,
        "leaked_blocks": len(allocated),
        "visible_block_ids": visible_ids,
    }
    return frames, stats


def main() -> None:
    static_stats = run_static_metrics()
    frames, cont_stats = simulate_continuous()

    # Hard assertions against OnlineBunker/llm-inference-engine/BENCHMARKS.md Milestone 3
    assert cont_stats["iterations"] == 42, f"Expected 42 iters, got {cont_stats['iterations']}"
    assert cont_stats["peak_blocks"] == 11, f"Expected 11 peak blocks, got {cont_stats['peak_blocks']}"
    assert round(cont_stats["peak_kv_mb"], 2) == 4.33, f"Expected 4.33 MB, got {cont_stats['peak_kv_mb']:.4f}"
    assert cont_stats["max_wasted"] == 15, f"Expected 15 max waste, got {cont_stats['max_wasted']}"
    assert round(cont_stats["avg_waste_pct"], 1) == 23.6, f"Expected 23.6% avg waste, got {cont_stats['avg_waste_pct']:.2f}%"
    assert cont_stats["leaked_blocks"] == 0, f"Expected 0 leaked blocks, got {cont_stats['leaked_blocks']}"
    assert static_stats["iterations"] == 62, f"Expected 62 static iters, got {static_stats['iterations']}"
    assert static_stats["max_wasted"] == 124, f"Expected 124 static max waste, got {static_stats['max_wasted']}"
    assert round(static_stats["avg_waste_pct"], 1) == 84.2, f"Expected 84.2% static avg waste, got {static_stats['avg_waste_pct']:.2f}%"
    assert cont_stats["total_gen"] == 137, f"Expected 137 generated tokens, got {cont_stats['total_gen']}"
    assert static_stats["total_gen"] == 137, f"Expected 137 static generated tokens, got {static_stats['total_gen']}"
    assert round(static_stats["peak_kv_mb"], 2) == 12.58, f"Expected 12.58 MB static KV, got {static_stats['peak_kv_mb']:.4f}"

    requests_out = [
        {
            "id": r["id"],
            "tag": r["tag"],
            "prompt": r["prompt"],
            "promptTokens": r["promptTokens"],
            "maxNewTokens": r["maxNewTokens"],
            "totalKvTokens": r["promptTokens"] + r["maxNewTokens"],
            "blocksNeeded": ceil_div(r["promptTokens"] + r["maxNewTokens"], BLOCK_SIZE),
        }
        for r in WORKLOAD
    ]

    visible_count = len(cont_stats["visible_block_ids"])
    payload = {
        "title": "PagedAttention & Continuous Batching Trace",
        "subtitle": "Deterministic replay of 8 variable-length prompts across 4 active lanes and a 64-block (16-token/block) KV pool.",
        "sourceRepo": "https://github.com/OnlineBunker/llm-inference-engine",
        "sourceFiles": [
            "llm-inference-engine/tests/test_paged.py",
            "llm-inference-engine/src/llm_engine/paged_attention.py",
            "llm-inference-engine/BENCHMARKS.md",
        ],
        "blockSizeTokens": BLOCK_SIZE,
        "maxBatchSize": MAX_BATCH_SIZE,
        "totalPoolBlocks": NUM_POOL_BLOCKS,
        "visiblePoolBlocks": visible_count,
        "untouchedFreeBlockCount": NUM_POOL_BLOCKS - visible_count,
        "bytesPerBlock": BYTES_PER_BLOCK,
        "requests": requests_out,
        "frames": frames,
        "benchmark": {
            "model": "Qwen/Qwen2.5-0.5B (FP32)",
            "device": "CPU (Intel Xeon Platinum 8581C, 4 vCPUs, 15 GiB RAM)",
            "workloadSummary": "8 variable-length prompts (4–32 generated tokens, 137 total), max_batch_size=4, block_size=16, num_blocks=64",
            "staticBatching": {
                "iterations": 62,
                "wallTimeSeconds": 6.698,
                "requestsPerSecond": 1.194,
                "tokensPerSecond": 20.45,
                "peakKvMb": 12.58,
                "reservedTokensPerSlot": 128,
                "maxWastedTokensPerReq": 124,
                "avgWastePct": 84.2,
                "exactMatch": "8/8",
            },
            "continuousPaged": {
                "iterations": 42,
                "wallTimeSeconds": 4.214,
                "requestsPerSecond": 1.898,
                "tokensPerSecond": 32.51,
                "peakKvMb": 4.33,
                "peakBlocks": 11,
                "blockSizeTokens": 16,
                "maxWastedTokensPerReq": 15,
                "avgWastePct": 23.6,
                "leakedBlocks": 0,
                "exactMatch": "8/8",
            },
            "speedupFactor": "1.59x",
            "peakKvReductionPct": "65.6%",
            "source": "llm-inference-engine/BENCHMARKS.md (Milestone 3)",
        },
    }

    out_path = Path(__file__).resolve().parent.parent / "content" / "hero-trace.ts"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    ts = (
        "// Auto-generated by scripts/generate_hero_trace.py — do not hand-edit.\n"
        "// Verified against OnlineBunker/llm-inference-engine BENCHMARKS.md (Milestone 3).\n\n"
        "import type { HeroTraceData } from './types';\n\n"
        f"export const HERO_TRACE: HeroTraceData = {json.dumps(payload, indent=2)};\n"
    )
    out_path.write_text(ts, encoding="utf-8")

    print("PASS: all Milestone 3 BENCHMARKS.md assertions matched")
    print(f"  Continuous: iters={cont_stats['iterations']}, peak_blocks={cont_stats['peak_blocks']}, "
          f"peak_kv={cont_stats['peak_kv_mb']:.2f} MB, max_waste={cont_stats['max_wasted']}, "
          f"avg_waste={cont_stats['avg_waste_pct']:.1f}%, leaked={cont_stats['leaked_blocks']}, "
          f"total_gen={cont_stats['total_gen']}")
    print(f"  Static    : iters={static_stats['iterations']}, peak_kv={static_stats['peak_kv_mb']:.2f} MB, "
          f"max_waste={static_stats['max_wasted']}, avg_waste={static_stats['avg_waste_pct']:.1f}%, "
          f"total_gen={static_stats['total_gen']}")
    print(f"  Visible physical block IDs ({visible_count}): {cont_stats['visible_block_ids']}")
    print(f"  Wrote {out_path} ({len(frames)} frames: iteration 0..{len(frames) - 1})")


if __name__ == "__main__":
    main()
