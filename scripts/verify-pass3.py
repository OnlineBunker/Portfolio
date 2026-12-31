#!/usr/bin/env python3
"""Pass 3 verification script for http://127.0.0.1:3099 using Playwright."""

from __future__ import annotations

from pathlib import Path
import re
import urllib.error
import urllib.request

from playwright.sync_api import sync_playwright

BASE_URL = "http://127.0.0.1:3099"
OUT_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/a14c24f9-8475-40d6-bd64-cf265382b894"
)
OUT_DIR.mkdir(parents=True, exist_ok=True)


def measure_amber_pct(png_path: Path) -> float | None:
    try:
        from PIL import Image
    except ImportError:
        return None
    img = Image.open(png_path).convert("RGB")
    pixels = img.get_flattened_data() if hasattr(img, "get_flattened_data") else img.getdata()
    total = len(pixels)
    hits = 0
    for r, g, b in pixels:
        if r >= 180 and 100 <= g <= 190 and b <= 45 and (r - b) >= 140:
            hits += 1
    return (hits / total) * 100.0 if total else 0.0


def audit_dom(page) -> dict:
    return page.evaluate(
        """() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const bodyCs = getComputedStyle(document.body);
          const bodyFontPx = parseFloat(bodyCs.fontSize);
          const bodyLineRatio = parseFloat(bodyCs.lineHeight) / bodyFontPx;
          const blurEls = [];
          const roundEls = [];
          const smallSansEls = [];
          for (const el of document.querySelectorAll('*')) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            const cs = getComputedStyle(el);
            const bf = cs.backdropFilter || cs.webkitBackdropFilter || 'none';
            if (bf && bf !== 'none') blurEls.push(el.tagName + '.' + String(el.className));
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
              smallSansEls.push({ tag: el.tagName, text: el.textContent.trim().slice(0, 35), px: parseFloat(cs.fontSize) });
            }
          }
          const visibleNavLinks = [...document.querySelectorAll('header nav a')].filter(a => {
            const r = a.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
          }).map(a => {
            const r = a.getBoundingClientRect();
            return { text: a.textContent.trim(), width: Math.round(r.width), height: Math.round(r.height) };
          });
          const streamlitLinks = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => h && h.toLowerCase().includes('streamlit.app'));
          const caseOrder = [...document.querySelectorAll('#case-studies article[id]')].map(a => a.id);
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
            bodyText: document.body.innerText,
            visibleNavLinks,
            blurCount: blurEls.length,
            blurEls: blurEls.slice(0, 5),
            roundCount: roundEls.length,
            roundEls: roundEls.slice(0, 5),
            smallSansCount: smallSansEls.length,
            smallSansEls: smallSansEls.slice(0, 5),
            streamlitLinks,
            caseOrder,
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


def scroll_to_selector(page, selector: str, offset: int = 64) -> None:
    page.evaluate(
        """([sel, off]) => {
          const el = document.querySelector(sel);
          if (!el) return;
          const y = el.getBoundingClientRect().top + window.scrollY - off;
          window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
        }""",
        [selector, offset],
    )
    page.wait_for_timeout(200)


def main() -> int:
    failures: list[str] = []

    def check(cond: bool, msg: str) -> None:
        if cond:
            print(f"PASS  {msg}")
        else:
            print(f"FAIL  {msg}")
            failures.append(msg)

    # HTTP checks
    with urllib.request.urlopen(f"{BASE_URL}/", timeout=10) as r:
        check(r.status == 200, f"GET / HTTP {r.status}")
    with urllib.request.urlopen(f"{BASE_URL}/resume.pdf", timeout=10) as r:
        data = r.read()
        check(r.status == 200 and "pdf" in r.headers.get("Content-Type", "").lower() and len(data) == 94461,
              f"GET /resume.pdf HTTP {r.status}, {len(data)} bytes")
    try:
        urllib.request.urlopen(f"{BASE_URL}/does-not-exist", timeout=10)
        check(False, "GET /does-not-exist expected HTTP 404")
    except urllib.error.HTTPError as e:
        html404 = e.read().decode("utf-8", errors="replace")
        check(e.code == 404 and "Page not found" in html404 and "Back to home" in html404,
              f"GET /does-not-exist HTTP {e.code} custom 404")

    banned = [
        ("Hire me", r"\bhire\s+me\b"),
        ("Available for freelance", r"available\s+for\s+freelance"),
        ("passionate", r"\bpassionate\b"),
        ("yash.config.ts", r"yash\.config\.ts"),
        ("Hi, I'm Yash", r"hi,\s*i['’]m\s+yash"),
        ("GROQ_API_KEY", r"GROQ_API_KEY"),
        ("first-year", r"first-year"),
        ("19-year-old", r"19-year-old"),
    ]

    console_errors: list[str] = []
    page_errors: list[str] = []
    bad_responses: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        def attach_monitors(page) -> None:
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda err: page_errors.append(str(err)))
            page.on(
                "response",
                lambda res: bad_responses.append(f"{res.status} {res.url}")
                if res.status >= 400 and "does-not-exist" not in res.url
                else None,
            )

        # ── 1440x900 Desktop ──────────────────────────────────────────────────
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        attach_monitors(page)
        page.goto(f"{BASE_URL}/", wait_until="networkidle")
        page.wait_for_timeout(300)

        m = audit_dom(page)
        check(not m["overflow"], f"1440 no overflow ({m['scrollWidth']} <= {m['innerWidth']})")
        check(m["bodyFontPx"] >= 17 and 1.55 <= m["bodyLineRatio"] <= 1.65, f"1440 body {m['bodyFontPx']}px / {m['bodyLineRatio']}")
        check(m["blurCount"] == 0 and m["roundCount"] == 0, f"1440 zero blur/pill (blur={m['blurCount']}, round={m['roundCount']})")
        check(m["smallSansCount"] == 0, f"1440 zero IBM Plex Sans < 17px ({m['smallSansEls']})")
        check(len(m["streamlitLinks"]) == 0, f"1440 zero streamlit.app links")
        check(m["caseOrder"] == ["llm-inference-engine", "agent-forge", "lumi"], f"1440 case studies order: {m['caseOrder']}")
        check(len(m["visibleNavLinks"]) == 6 and all(l["height"] >= 44 for l in m["visibleNavLinks"]), f"1440 6 nav links >=44px: {m['visibleNavLinks']}")
        for label, pat in banned:
            check(re.search(pat, m["bodyText"], re.I) is None, f"1440 zero banned text '{label}'")
        check("Trueiimage Creations" in m["bodyText"] and "Jul 2026 – Nov 2026" in m["bodyText"], "1440 Experience shows Trueiimage Jul 2026 – Nov 2026")
        check("Rishihood University" in m["bodyText"] and "Dec 2025 – Jan 2026" in m["bodyText"], "1440 Experience shows Rishihood Dec 2025 – Jan 2026")
        check("2026-12-30" in m["bodyText"], "1440 OSS shows measurement date 2026-12-30")

        # Hero scrub end check
        check(m["stageStatic"] == "false", f"1440 hero sticky active (stageHeight={m['stageHeight']})")
        scroll_to_progress(page, 1.0)
        it_end = page.locator('[data-testid="hero-iter"]').inner_text()
        kv_end = page.locator('[data-testid="hero-kv-pool"]').inner_text()
        check("42 / 42" in it_end and "0 / 64" in kv_end and "0.00 MB" in kv_end, f"1440 hero end: {it_end} | {kv_end}")

        # Open source filter checks
        total_prs = page.locator('[data-testid="oss-pr-link"]').count()
        check(total_prs == 36, f"1440 OSS renders {total_prs} PR links (expected 36)")

        # Screenshots on 1440
        scroll_to_selector(page, "#case-studies")
        s_cs = OUT_DIR / "pass3_1440_case_studies.png"
        page.screenshot(path=str(s_cs), full_page=False)
        a_cs = measure_amber_pct(s_cs)
        if a_cs is not None:
            check(a_cs <= 3.0, f"1440 case studies amber={a_cs:.3f}% (<=3%)")

        scroll_to_selector(page, "#open-source")
        s_oss = OUT_DIR / "pass3_1440_open_source.png"
        page.screenshot(path=str(s_oss), full_page=False)
        a_oss = measure_amber_pct(s_oss)
        if a_oss is not None:
            check(a_oss <= 3.0, f"1440 open source amber={a_oss:.3f}% (<=3%)")

        # Filter JS (4)
        page.get_by_role("button", name="JavaScript (4)").click()
        page.wait_for_timeout(120)
        js_prs = page.locator('[data-testid="oss-pr-link"]').count()
        check(js_prs == 4, f"1440 OSS JavaScript filter -> {js_prs} PRs")

        # Empty state check
        page.locator("#oss-search-input").fill("zzzz-no-match")
        page.wait_for_timeout(120)
        empty_visible = page.get_by_text("No matching pull requests").is_visible()
        check(empty_visible and page.locator('[data-testid="oss-pr-link"]').count() == 0, "1440 OSS empty state visible")
        s_empty = OUT_DIR / "pass3_1440_open_source_empty.png"
        page.screenshot(path=str(s_empty), full_page=False)

        # Reset filter restores 36 PRs
        page.locator('[data-testid="oss-reset-btn"]').click()
        page.wait_for_timeout(120)
        restored_prs = page.locator('[data-testid="oss-pr-link"]').count()
        check(restored_prs == 36, f"1440 OSS Reset restores {restored_prs} PRs")

        # Experience + Contact screenshot (bottom of page)
        page.evaluate("() => window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: 'instant' })")
        page.wait_for_timeout(200)
        s_ec = OUT_DIR / "pass3_1440_experience_contact.png"
        page.screenshot(path=str(s_ec), full_page=False)
        a_ec = measure_amber_pct(s_ec)
        if a_ec is not None:
            check(a_ec <= 3.0, f"1440 experience/contact amber={a_ec:.3f}% (<=3%)")
        ctx.close()

        # ── 768x1024 Tablet ───────────────────────────────────────────────────
        ctx768 = browser.new_context(viewport={"width": 768, "height": 1024})
        p768 = ctx768.new_page()
        attach_monitors(p768)
        p768.goto(f"{BASE_URL}/", wait_until="networkidle")
        p768.wait_for_timeout(250)
        m768 = audit_dom(p768)
        check(not m768["overflow"], f"768 no overflow ({m768['scrollWidth']} <= {m768['innerWidth']})")
        check(m768["smallSansCount"] == 0, f"768 zero IBM Plex Sans < 17px ({m768['smallSansEls']})")
        check(m768["blurCount"] == 0 and m768["roundCount"] == 0, "768 zero blur/pill")
        check(m768["stageStatic"] == "false", f"768 hero sticky active (stageHeight={m768['stageHeight']})")
        check(len(m768["visibleNavLinks"]) == 6 and all(l["height"] >= 44 for l in m768["visibleNavLinks"]), f"768 6 nav links >=44px")
        scroll_to_selector(p768, "#case-studies")
        p768.screenshot(path=str(OUT_DIR / "pass3_768_case_studies.png"), full_page=False)
        scroll_to_selector(p768, "#open-source")
        p768.screenshot(path=str(OUT_DIR / "pass3_768_open_source.png"), full_page=False)
        ctx768.close()

        # ── 390x844 Mobile ────────────────────────────────────────────────────
        ctx390 = browser.new_context(viewport={"width": 390, "height": 844})
        p390 = ctx390.new_page()
        attach_monitors(p390)
        p390.goto(f"{BASE_URL}/", wait_until="networkidle")
        p390.wait_for_timeout(250)
        m390 = audit_dom(p390)
        check(not m390["overflow"], f"390 no overflow ({m390['scrollWidth']} <= {m390['innerWidth']})")
        check(m390["smallSansCount"] == 0, f"390 zero IBM Plex Sans < 17px ({m390['smallSansEls']})")
        check(m390["blurCount"] == 0 and m390["roundCount"] == 0, "390 zero blur/pill")
        check(m390["stageStatic"] == "false", f"390 hero sticky active (stageHeight={m390['stageHeight']} <= {m390['innerHeight'] - 60})")
        check(len(m390["visibleNavLinks"]) >= 3 and all(l["height"] >= 44 for l in m390["visibleNavLinks"]), f"390 persistent nav links: {m390['visibleNavLinks']}")

        # Scrub mobile hero to iter 15
        scroll_to_progress(p390, 15 / 42)
        it_390 = p390.locator('[data-testid="hero-iter"]').inner_text()
        check("15 / 42" in it_390 or "14 / 42" in it_390 or "16 / 42" in it_390, f"390 hero scrubs cleanly: {it_390}")

        # Open mobile Menu drawer, screenshot, press Escape
        p390.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
        p390.wait_for_timeout(120)
        p390.get_by_role("button", name="Menu").click()
        p390.wait_for_timeout(150)
        drawer_links = p390.locator("#mobile-nav-drawer a")
        drawer_count = drawer_links.count()
        drawer_overflow = p390.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        check(drawer_count == 6 and not drawer_overflow, f"390 drawer opens with {drawer_count} links, overflow={drawer_overflow}")
        p390.screenshot(path=str(OUT_DIR / "pass3_390_nav_open.png"), full_page=False)
        p390.keyboard.press("Escape")
        p390.wait_for_timeout(120)
        check(p390.locator("#mobile-nav-drawer").count() == 0, "390 Escape closes mobile drawer")

        # Section screenshots at 390px
        scroll_to_selector(p390, "#case-studies")
        p390.screenshot(path=str(OUT_DIR / "pass3_390_case_studies.png"), full_page=False)
        scroll_to_selector(p390, "#open-source")
        p390.screenshot(path=str(OUT_DIR / "pass3_390_open_source.png"), full_page=False)
        p390.evaluate("() => window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: 'instant' })")
        p390.wait_for_timeout(200)
        p390.screenshot(path=str(OUT_DIR / "pass3_390_contact.png"), full_page=False)
        ctx390.close()

        # ── Reduced motion check ──────────────────────────────────────────────
        ctx_rm = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        p_rm = ctx_rm.new_page()
        attach_monitors(p_rm)
        p_rm.goto(f"{BASE_URL}/", wait_until="networkidle")
        p_rm.wait_for_timeout(200)
        rm_static = p_rm.locator("[data-iteration]").get_attribute("data-static")
        opacities = p_rm.evaluate(
            """() => ['#case-studies', '#open-source', '#experience', '#contact'].map(s => getComputedStyle(document.querySelector(s)).opacity)"""
        )
        check(rm_static == "true" and all(o == "1" for o in opacities), f"reduced-motion static={rm_static}, section opacities={opacities}")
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
