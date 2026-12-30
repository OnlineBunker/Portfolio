#!/usr/bin/env python3
"""Pass 2 verification script for http://127.0.0.1:3099 using Playwright."""

from __future__ import annotations

from pathlib import Path
import sys
import urllib.request

from playwright.sync_api import sync_playwright

BASE_URL = "http://127.0.0.1:3099"
OUT_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/a14c24f9-8475-40d6-bd64-cf265382b894"
)
OUT_DIR.mkdir(parents=True, exist_ok=True)


def measure_amber_pct(png_path: Path) -> float | None:
    """Measure % of pixels matching #F59E0B (tolerance for antialiasing) if PIL exists."""
    try:
        from PIL import Image
    except ImportError:
        return None
    img = Image.open(png_path).convert("RGB")
    pixels = img.get_flattened_data() if hasattr(img, "get_flattened_data") else img.getdata()
    total = len(pixels)
    # Count exact or antialiased #F59E0B (245, 158, 11) pixels with high amber chromaticity
    hits = 0
    for r, g, b in pixels:
        if r >= 180 and 100 <= g <= 190 and b <= 45 and (r - b) >= 140:
            hits += 1
    return (hits / total) * 100.0 if total else 0.0


def audit_common_styles(page, vp_name: str) -> dict:
    return page.evaluate(
        """() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const bodyCs = getComputedStyle(document.body);
          const bodyFontPx = parseFloat(bodyCs.fontSize);
          const bodyLineRatio = parseFloat(bodyCs.lineHeight) / bodyFontPx;
          const bodyFont = bodyCs.fontFamily;
          const navLinks = [...document.querySelectorAll('header nav a')].map(a => {
            const r = a.getBoundingClientRect();
            return { text: a.textContent.trim(), width: r.width, height: r.height, visible: r.width > 0 && r.height > 0 };
          });
          const blurEls = [];
          const roundEls = [];
          const smallSansEls = [];
          for (const el of document.querySelectorAll('*')) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            const cs = getComputedStyle(el);
            const bf = cs.backdropFilter || cs.webkitBackdropFilter || 'none';
            if (bf && bf !== 'none') blurEls.push(el.tagName + '.' + el.className);
            const brVals = [
              parseFloat(cs.borderTopLeftRadius),
              parseFloat(cs.borderTopRightRadius),
              parseFloat(cs.borderBottomRightRadius),
              parseFloat(cs.borderBottomLeftRadius),
            ];
            if (brVals.some(v => v > 4.01)) {
              roundEls.push({ tag: el.tagName, cls: String(el.className), br: brVals });
            }
            const hasDirectText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
            if (hasDirectText && cs.fontFamily.includes('IBM Plex Sans') && parseFloat(cs.fontSize) < 16.99) {
              smallSansEls.push({ tag: el.tagName, text: el.textContent.trim().slice(0, 30), px: parseFloat(cs.fontSize) });
            }
          }
          const track = document.querySelector('[data-iteration]');
          const stage = track ? track.firstElementChild : null;
          return {
            url: location.href,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            innerHeight: window.innerHeight,
            overflow,
            bodyFontPx,
            bodyLineRatio: Number(bodyLineRatio.toFixed(3)),
            bodyFont,
            navLinks,
            blurCount: blurEls.length,
            blurEls: blurEls.slice(0, 5),
            roundCount: roundEls.length,
            roundEls: roundEls.slice(0, 5),
            smallSansCount: smallSansEls.length,
            smallSansEls: smallSansEls.slice(0, 5),
            trackHeight: track ? Math.round(track.getBoundingClientRect().height) : 0,
            stageHeight: stage ? Math.round(stage.getBoundingClientRect().height) : 0,
            stageStatic: stage ? stage.getAttribute('data-static') : null,
          };
        }"""
    )


def scroll_to_progress(page, progress: float) -> None:
    page.evaluate(
        """(p) => {
          const track = document.querySelector('[data-iteration]');
          const stage = track.firstElementChild;
          const trackTop = track.getBoundingClientRect().top + window.scrollY;
          const scrollable = Math.max(0, track.getBoundingClientRect().height - stage.getBoundingClientRect().height);
          const stickyTop = window.innerWidth < 768 ? 60 : 64;
          const targetY = Math.max(0, trackTop - stickyTop + p * scrollable);
          window.scrollTo({ top: targetY, behavior: 'instant' });
        }""",
        progress,
    )
    page.wait_for_timeout(180)
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")


def main() -> int:
    failures: list[str] = []

    def check(cond: bool, msg: str) -> None:
        if cond:
            print(f"PASS  {msg}")
        else:
            print(f"FAIL  {msg}")
            failures.append(msg)

    # HTTP checks for / and /resume.pdf
    with urllib.request.urlopen(f"{BASE_URL}/", timeout=10) as r:
        check(r.status == 200, f"GET / returned HTTP {r.status}")
    with urllib.request.urlopen(f"{BASE_URL}/resume.pdf", timeout=10) as r:
        data = r.read()
        ctype = r.headers.get("Content-Type", "")
        check(
            r.status == 200 and "pdf" in ctype.lower() and len(data) == 94461,
            f"GET /resume.pdf HTTP {r.status}, {ctype}, {len(data)} bytes",
        )

    console_errors: list[str] = []
    page_errors: list[str] = []
    bad_responses: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        def attach_monitors(page) -> None:
            page.on(
                "console",
                lambda msg: console_errors.append(msg.text)
                if msg.type == "error"
                else None,
            )
            page.on("pageerror", lambda err: page_errors.append(str(err)))
            page.on(
                "response",
                lambda res: bad_responses.append(f"{res.status} {res.url}")
                if res.status >= 400
                else None,
            )

        # ── 1440x900 Desktop ──────────────────────────────────────────────────
        ctx1440 = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx1440.new_page()
        attach_monitors(page)
        page.goto(f"{BASE_URL}/", wait_until="networkidle")
        page.wait_for_timeout(450)

        m1440 = audit_common_styles(page, "1440")
        check(m1440["url"].rstrip("/") == BASE_URL, f"1440 stays on / ({m1440['url']})")
        check(not m1440["overflow"], f"1440 no horizontal overflow ({m1440['scrollWidth']} <= {m1440['innerWidth']})")
        check(m1440["bodyFontPx"] >= 17, f"1440 body fontSize={m1440['bodyFontPx']}px (>=17)")
        check(1.55 <= m1440["bodyLineRatio"] <= 1.65, f"1440 body lineHeight ratio={m1440['bodyLineRatio']}")
        check("mono" not in m1440["bodyFont"].lower(), f"1440 body font not mono ({m1440['bodyFont']})")
        check(
            all(l["visible"] and l["height"] >= 44 for l in m1440["navLinks"]) and len(m1440["navLinks"]) == 3,
            f"1440 nav links visible >=44px: {m1440['navLinks']}",
        )
        check(m1440["blurCount"] == 0, f"1440 zero backdrop-filter ({m1440['blurEls']})")
        check(m1440["roundCount"] == 0, f"1440 zero border-radius > 4px ({m1440['roundEls']})")
        check(m1440["smallSansCount"] == 0, f"1440 zero IBM Plex Sans < 17px ({m1440['smallSansEls']})")
        print(f"INFO  1440 trackHeight={m1440['trackHeight']} stageHeight={m1440['stageHeight']} static={m1440['stageStatic']}")

        # Top screenshot (iter 0)
        iter_top = page.locator('[data-testid="hero-iter"]').inner_text()
        evt_top = page.locator('[data-testid="hero-event"]').inner_text()
        check("00 / 42" in iter_top and "QUEUED" in evt_top, f"1440 top state: {iter_top} | {evt_top}")
        shot_top = OUT_DIR / "pass2_1440_top.png"
        page.screenshot(path=str(shot_top), full_page=False)
        amber_top = measure_amber_pct(shot_top)
        if amber_top is not None:
            check(amber_top <= 3.0, f"1440 top solid amber area={amber_top:.3f}% (<=3%)")

        # Mid-track scroll (~36% -> iter ~15) + hover R3 bar
        scroll_to_progress(page, 15 / 42)
        iter_mid = page.locator('[data-testid="hero-iter"]').inner_text()
        check("15 / 42" in iter_mid or "14 / 42" in iter_mid or "16 / 42" in iter_mid, f"1440 mid scrub iteration: {iter_mid}")

        r3_bar = page.locator('button[data-req-id="3"]').first
        r3_bar.hover()
        page.wait_for_timeout(200)
        r3_hl_blocks = page.locator('[data-block-id][data-owner-id="3"][data-highlighted="true"]').count()
        ann_hover = page.locator('[data-testid="hero-annotation"]').inner_text()
        check(r3_hl_blocks >= 2, f"1440 hover R3 highlights {r3_hl_blocks} owned physical blocks")
        check("R3" in ann_hover and "binary_search" in ann_hover, f"1440 hover R3 annotation: {ann_hover}")

        shot_mid = OUT_DIR / "pass2_1440_mid_hover.png"
        page.screenshot(path=str(shot_mid), full_page=False)
        amber_mid = measure_amber_pct(shot_mid)
        if amber_mid is not None:
            check(amber_mid <= 3.0, f"1440 mid hover solid amber area={amber_mid:.3f}% (<=3%)")

        # Clear hover, scroll to end (100% -> iter 42), wait 1200ms to confirm no loop
        page.mouse.move(10, 10)
        scroll_to_progress(page, 1.0)
        iter_end_1 = page.locator('[data-testid="hero-iter"]').inner_text()
        evt_end = page.locator('[data-testid="hero-event"]').inner_text()
        kv_end = page.locator('[data-testid="hero-kv-pool"]').inner_text()
        page.wait_for_timeout(1200)
        iter_end_2 = page.locator('[data-testid="hero-iter"]').inner_text()
        check(
            "42 / 42" in iter_end_1 and "42 / 42" in iter_end_2 and "DRAIN COMPLETE" in evt_end,
            f"1440 end clamped (no loop): {iter_end_1} -> {iter_end_2} | {evt_end}",
        )
        check("0 / 64" in kv_end and "0.00 MB" in kv_end, f"1440 end KV pool post-free readout: {kv_end}")
        shot_end = OUT_DIR / "pass2_1440_end.png"
        page.screenshot(path=str(shot_end), full_page=False)
        amber_end = measure_amber_pct(shot_end)
        if amber_end is not None:
            check(amber_end <= 3.0, f"1440 end solid amber area={amber_end:.3f}% (<=3%)")

        # Data table toggle check
        page.get_by_role("button", name="Data table").click()
        page.wait_for_timeout(200)
        table_count = page.locator("table").count()
        dt_overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        check(table_count == 2 and not dt_overflow, f"1440 Data table view renders {table_count} tables, overflow={dt_overflow}")
        page.get_by_role("button", name="Timeline").click()
        page.wait_for_timeout(150)

        ctx1440.close()

        # ── 768x1024 Tablet ───────────────────────────────────────────────────
        ctx768 = browser.new_context(viewport={"width": 768, "height": 1024})
        p768 = ctx768.new_page()
        attach_monitors(p768)
        p768.goto(f"{BASE_URL}/", wait_until="networkidle")
        p768.wait_for_timeout(350)
        m768 = audit_common_styles(p768, "768")
        check(not m768["overflow"], f"768 no horizontal overflow ({m768['scrollWidth']} <= {m768['innerWidth']})")
        check(m768["bodyFontPx"] >= 17, f"768 body fontSize={m768['bodyFontPx']}px")
        check(m768["smallSansCount"] == 0, f"768 zero IBM Plex Sans < 17px ({m768['smallSansEls']})")
        check(all(l["visible"] and l["height"] >= 44 for l in m768["navLinks"]), f"768 nav visible >=44px")
        check(m768["blurCount"] == 0 and m768["roundCount"] == 0, "768 zero blur and zero >4px radius")
        print(f"INFO  768 trackHeight={m768['trackHeight']} stageHeight={m768['stageHeight']} static={m768['stageStatic']}")
        check(m768["stageStatic"] == "false", f"768 sticky scroll-scrub active (stageHeight={m768['stageHeight']} <= {m768['innerHeight'] - 64})")
        scroll_to_progress(p768, 28 / 42)
        iter_768 = p768.locator('[data-testid="hero-iter"]').inner_text()
        check("28 / 42" in iter_768 or "27 / 42" in iter_768 or "29 / 42" in iter_768, f"768 scrubbed iteration: {iter_768}")
        shot_768 = OUT_DIR / "pass2_768_mid.png"
        p768.screenshot(path=str(shot_768), full_page=False)
        amber_768 = measure_amber_pct(shot_768)
        if amber_768 is not None:
            check(amber_768 <= 3.0, f"768 solid amber area={amber_768:.3f}% (<=3%)")
        ctx768.close()

        # ── 390x844 Mobile ────────────────────────────────────────────────────
        ctx390 = browser.new_context(viewport={"width": 390, "height": 844})
        p390 = ctx390.new_page()
        attach_monitors(p390)
        p390.goto(f"{BASE_URL}/", wait_until="networkidle")
        p390.wait_for_timeout(350)
        m390 = audit_common_styles(p390, "390")
        check(m390["url"].rstrip("/") == BASE_URL, f"390 stays on / without redirecting to /projects ({m390['url']})")
        check(not m390["overflow"], f"390 no horizontal overflow ({m390['scrollWidth']} <= {m390['innerWidth']})")
        check(m390["bodyFontPx"] >= 17, f"390 body fontSize={m390['bodyFontPx']}px")
        check(m390["smallSansCount"] == 0, f"390 zero IBM Plex Sans < 17px ({m390['smallSansEls']})")
        check(all(l["visible"] and l["height"] >= 44 for l in m390["navLinks"]), f"390 nav visible >=44px: {m390['navLinks']}")
        check(m390["blurCount"] == 0 and m390["roundCount"] == 0, "390 zero blur and zero >4px radius")
        print(f"INFO  390 trackHeight={m390['trackHeight']} stageHeight={m390['stageHeight']} static={m390['stageStatic']}")
        check(m390["stageStatic"] == "false", f"390 sticky scroll-scrub active (stageHeight={m390['stageHeight']} <= {m390['innerHeight'] - 60})")
        shot_390_top = OUT_DIR / "pass2_390_top.png"
        p390.screenshot(path=str(shot_390_top), full_page=False)
        scroll_to_progress(p390, 15 / 42)
        iter_390 = p390.locator('[data-testid="hero-iter"]').inner_text()
        check("15 / 42" in iter_390 or "14 / 42" in iter_390 or "16 / 42" in iter_390, f"390 scrubbed iteration: {iter_390}")
        shot_390_mid = OUT_DIR / "pass2_390_mid.png"
        p390.screenshot(path=str(shot_390_mid), full_page=False)
        amber_390 = measure_amber_pct(shot_390_mid)
        if amber_390 is not None:
            check(amber_390 <= 3.0, f"390 mid solid amber area={amber_390:.3f}% (<=3%)")
        ctx390.close()

        # ── Reduced motion check ──────────────────────────────────────────────
        ctx_rm = browser.new_context(
            viewport={"width": 1440, "height": 900},
            reduced_motion="reduce",
        )
        p_rm = ctx_rm.new_page()
        attach_monitors(p_rm)
        p_rm.goto(f"{BASE_URL}/", wait_until="networkidle")
        p_rm.wait_for_timeout(250)
        is_static = p_rm.locator("[data-iteration]").get_attribute("data-static")
        rm_track_h = p_rm.locator("[data-iteration]").bounding_box()["height"]
        check(is_static == "true" and rm_track_h < 1000, f"reduced-motion disables scrub runway (static={is_static}, height={rm_track_h:.0f}px)")
        p_rm.get_by_role("button", name="Next iteration").click()
        p_rm.wait_for_timeout(120)
        rm_iter = p_rm.locator('[data-testid="hero-iter"]').inner_text()
        check("01 / 42" in rm_iter, f"reduced-motion Next button steps 0 -> 1 ({rm_iter})")
        ctx_rm.close()

        browser.close()

    check(len(console_errors) == 0, f"zero console errors ({console_errors})")
    check(len(page_errors) == 0, f"zero page errors ({page_errors})")
    check(len(bad_responses) == 0, f"zero failed HTTP responses >=400 ({bad_responses})")

    print(f"\nSUMMARY: {len(failures)} failures")
    if failures:
        for f in failures:
            print(f"  - {f}")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
