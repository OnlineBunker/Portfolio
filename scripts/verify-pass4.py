#!/usr/bin/env python3
"""Pass 4 exhaustive audit script for /home/antigravity/OnlineBunker/Portfolio.

Runs against http://127.0.0.1:3099 and writes a machine-readable report to:
  <artifact_dir>/scratch/pass4_audit_report.json
"""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
import json
from pathlib import Path
import re
import time
import urllib.error
import urllib.request

from playwright.sync_api import sync_playwright

BASE_URL = "http://127.0.0.1:3099"
ROOT = Path("/home/antigravity/OnlineBunker/Portfolio")
OUT_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/a14c24f9-8475-40d6-bd64-cf265382b894"
)
SCRATCH_DIR = OUT_DIR / "scratch"
OUT_DIR.mkdir(parents=True, exist_ok=True)
SCRATCH_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_HEX = {"#0A0A0B", "#141416", "#F2F2F0", "#8A8A86", "#232326", "#F59E0B"}
LIVE_APPS = [
    "https://OnlineBunker.github.io/llm-inference-engine/",
    "https://agent-forge-zeta.vercel.app",
    "https://lumi-wine-gamma.vercel.app",
]

BANNED_PATTERNS = [
    ("Hire me", r"\bhire\s+me\b"),
    ("Available for freelance", r"available\s+for\s+freelance"),
    ("passionate", r"\bpassionate\b"),
    ("yash.config.ts", r"yash\.config\.ts"),
    ("Hi, I'm Yash", r"hi,\s*i['’]m\s+yash"),
    ("GROQ_API_KEY", r"GROQ_API_KEY"),
    ("first-year", r"first-year"),
    ("19-year-old", r"19-year-old"),
    ("born 8 July", r"born\s+8\s+july"),
    ("streamlit.app", r"streamlit\.app"),
]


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


def parse_rgb(color_str: str) -> tuple[int, int, int] | None:
    m = re.match(r"rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)", color_str.strip())
    if not m:
        return None
    return (int(m.group(1)), int(m.group(2)), int(m.group(3)))


def rel_luminance(rgb: tuple[int, int, int]) -> float:
    def chan(v: int) -> float:
        c = v / 255.0
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * chan(rgb[0]) + 0.7152 * chan(rgb[1]) + 0.0722 * chan(rgb[2])


def contrast_ratio(fg: tuple[int, int, int], bg: tuple[int, int, int]) -> float:
    la = rel_luminance(fg)
    lb = rel_luminance(bg)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def check_url_http(url: str) -> dict:
    headers = {"User-Agent": "Mozilla/5.0 portfolio-pass4-audit/1.0"}
    last_err = None
    for attempt in range(2):
        for method in ("HEAD", "GET"):
            req = urllib.request.Request(url, method=method, headers=headers)
            try:
                with urllib.request.urlopen(req, timeout=15) as r:
                    return {
                        "url": url,
                        "status": r.status,
                        "finalUrl": r.geturl(),
                        "method": method,
                    }
            except urllib.error.HTTPError as e:
                if method == "HEAD" and e.code in (400, 403, 405, 501):
                    continue
                if e.code == 429 and attempt == 0:
                    time.sleep(2.0)
                    last_err = f"HTTP {e.code}"
                    break
                return {
                    "url": url,
                    "status": e.code,
                    "finalUrl": e.geturl() if hasattr(e, "geturl") else url,
                    "method": method,
                }
            except Exception as e:
                last_err = str(e)
                if method == "HEAD":
                    continue
        if attempt == 0 and last_err:
            time.sleep(1.0)
    return {"url": url, "status": "ERR", "error": last_err}


def static_code_audit(check) -> dict:
    stray_colors: list[str] = []
    banned_effects: list[str] = []
    banned_text_hits: list[str] = []

    style_files = list((ROOT / "styles").glob("*.css")) + list((ROOT / "app").glob("*.css")) + list((ROOT / "components").glob("*.css"))
    tsx_files = list((ROOT / "app").glob("*.tsx")) + list((ROOT / "components").glob("*.tsx"))
    content_files = list((ROOT / "content").glob("*.ts"))

    for f in style_files + tsx_files:
        txt = f.read_text(encoding="utf-8")
        rel = f.relative_to(ROOT).as_posix()
        for m in re.finditer(r"#[0-9a-fA-F]{3,8}\b", txt):
            hx = m.group(0).upper()
            if rel != "styles/tokens.css" or hx not in ALLOWED_HEX:
                stray_colors.append(f"{rel}: {hx}")
        for m in re.finditer(r"\b(?:rgb|rgba|hsl|hsla)\([^)]*\)", txt):
            val = m.group(0)
            if rel == "styles/tokens.css" and val == "rgba(245, 158, 11, 0.12)":
                continue
            stray_colors.append(f"{rel}: {val}")
        if re.search(r"backdrop-filter", txt, re.I):
            banned_effects.append(f"{rel}: backdrop-filter")
        if re.search(r"(?:linear|radial|conic)-gradient\(", txt, re.I):
            banned_effects.append(f"{rel}: gradient")
        for line_no, line in enumerate(txt.splitlines(), 1):
            if "box-shadow" in line and "inset 0 -2px 0 var(--accent)" not in line:
                banned_effects.append(f"{rel}:{line_no}: {line.strip()}")

    for f in style_files + tsx_files + content_files:
        txt = f.read_text(encoding="utf-8")
        rel = f.relative_to(ROOT).as_posix()
        for label, pat in BANNED_PATTERNS:
            if re.search(pat, txt, re.I):
                banned_text_hits.append(f"{rel}: {label}")

    check(len(stray_colors) == 0, f"Static CSS/TSX exact 6-token colors only (stray={stray_colors})")
    check(len(banned_effects) == 0, f"Static CSS zero blur/gradients/drop-shadows (hits={banned_effects})")
    check(len(banned_text_hits) == 0, f"Static codebase zero banned terms (hits={banned_text_hits})")
    return {
        "strayColors": stray_colors,
        "bannedEffects": banned_effects,
        "bannedTextHits": banned_text_hits,
    }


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


def audit_dom(page) -> dict:
    return page.evaluate(
        """() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const bodyCs = getComputedStyle(document.body);
          const bodyFontPx = parseFloat(bodyCs.fontSize);
          const bodyLineRatio = parseFloat(bodyCs.lineHeight) / bodyFontPx;
          const h1 = document.querySelector('h1');
          const h1Font = h1 ? getComputedStyle(h1).fontFamily : '';
          const h1Count = document.querySelectorAll('h1').length;
          const imgCount = document.querySelectorAll('img').length;
          const landmarks = {
            header: Boolean(document.querySelector('header')),
            nav: Boolean(document.querySelector('nav')),
            main: Boolean(document.querySelector('main')),
            footer: Boolean(document.querySelector('footer')),
          };
          const sectionPaddingTop = {};
          for (const id of ['case-studies', 'open-source', 'experience', 'contact']) {
            const el = document.getElementById(id);
            sectionPaddingTop[id] = el ? Math.round(parseFloat(getComputedStyle(el).paddingTop)) : null;
          }
          const rootStyles = getComputedStyle(document.documentElement);
          const tokens = {
            bg: rootStyles.getPropertyValue('--bg').trim(),
            surface: rootStyles.getPropertyValue('--surface').trim(),
            text: rootStyles.getPropertyValue('--text').trim(),
            muted: rootStyles.getPropertyValue('--muted').trim(),
            border: rootStyles.getPropertyValue('--border').trim(),
            accent: rootStyles.getPropertyValue('--accent').trim(),
          };
          const computedColors = {
            bodyBg: getComputedStyle(document.body).backgroundColor,
            bodyColor: getComputedStyle(document.body).color,
            surfaceBg: getComputedStyle(document.querySelector('#case-studies dl') || document.body).backgroundColor,
            mutedColor: getComputedStyle(document.querySelector('#case-studies p') || document.body).color,
          };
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
          const visibleNavLinks = [...document.querySelectorAll('header nav a, header nav button')].filter(a => {
            const r = a.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
          }).map(a => {
            const r = a.getBoundingClientRect();
            return { tag: a.tagName, text: a.textContent.trim(), width: Math.round(r.width), height: Math.round(r.height) };
          });
          const allHrefs = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href') || '');
          const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
          const caseOrder = [...document.querySelectorAll('#case-studies article[id]')].map(a => a.id);
          const track = document.querySelector('[data-iteration]');
          const stage = track ? track.firstElementChild : null;
          return {
            url: location.href,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            innerHeight: window.innerHeight,
            overflow,
            bodyFontFamily: bodyCs.fontFamily,
            bodyFontPx,
            bodyLineRatio: Number(bodyLineRatio.toFixed(3)),
            h1Font,
            h1Count,
            imgCount,
            landmarks,
            sectionPaddingTop,
            tokens,
            computedColors,
            bodyText: document.body.innerText,
            visibleNavLinks,
            allHrefs,
            ids,
            blurCount: blurEls.length,
            roundCount: roundEls.length,
            roundEls: roundEls.slice(0, 5),
            smallSansCount: smallSansEls.length,
            smallSansEls: smallSansEls.slice(0, 5),
            caseOrder,
            stageHeight: stage ? Math.round(stage.getBoundingClientRect().height) : 0,
            stageStatic: stage ? stage.getAttribute('data-static') : null,
          };
        }"""
    )


def main() -> int:
    failures: list[str] = []
    warnings: list[str] = []
    report: dict = {
        "staticAudit": {},
        "httpRoutes": {},
        "contrast": {},
        "amberCoveragePct": {},
        "outboundLinks": {"total": 0, "ok200": 0, "warnings": [], "failures": [], "results": []},
        "liveAppsChromium": [],
        "viewports": {},
        "states": {},
        "failures": [],
        "warnings": [],
    }

    def check(cond: bool, msg: str) -> None:
        if cond:
            print(f"PASS  {msg}")
        else:
            print(f"FAIL  {msg}")
            failures.append(msg)

    def warn(msg: str) -> None:
        print(f"WARN  {msg}")
        warnings.append(msg)

    # 1. Static CSS/TSX/content audit
    report["staticAudit"] = static_code_audit(check)

    # 2. HTTP routes & PDF checks
    with urllib.request.urlopen(f"{BASE_URL}/", timeout=10) as r:
        final_root = r.geturl()
        check(r.status == 200 and final_root.rstrip("/") == BASE_URL.rstrip("/"), f"GET / HTTP {r.status} final={final_root}")
        report["httpRoutes"]["root"] = {"status": r.status, "finalUrl": final_root}

    with urllib.request.urlopen(f"{BASE_URL}/resume.pdf", timeout=10) as r:
        pdf_bytes = r.read()
        ct = r.headers.get("Content-Type", "")
        check(r.status == 200 and "pdf" in ct.lower() and len(pdf_bytes) == 94461, f"GET /resume.pdf HTTP {r.status}, {ct}, {len(pdf_bytes)} bytes")
        report["httpRoutes"]["resumePdf"] = {"status": r.status, "contentType": ct, "bytes": len(pdf_bytes)}

    try:
        urllib.request.urlopen(f"{BASE_URL}/does-not-exist", timeout=10)
        check(False, "GET /does-not-exist expected HTTP 404")
    except urllib.error.HTTPError as e:
        html404 = e.read().decode("utf-8", errors="replace")
        ok404 = (
            e.code == 404
            and "Page not found" in html404
            and "Back to home" in html404
            and "Case studies" in html404
        )
        check(ok404, f"GET /does-not-exist HTTP {e.code} custom 404 with Back to home + Case studies")
        report["httpRoutes"]["notFound"] = {"status": e.code, "ok": ok404}

    # Computed WCAG contrast from exact hex tokens
    hex_rgb = {
        "#0A0A0B": (10, 10, 11),
        "#141416": (20, 20, 22),
        "#F2F2F0": (242, 242, 240),
        "#8A8A86": (138, 138, 134),
        "#F59E0B": (245, 158, 11),
    }
    for fg_h, bg_h in [
        ("#F2F2F0", "#0A0A0B"),
        ("#F2F2F0", "#141416"),
        ("#8A8A86", "#0A0A0B"),
        ("#8A8A86", "#141416"),
        ("#F59E0B", "#0A0A0B"),
        ("#F59E0B", "#141416"),
        ("#0A0A0B", "#F59E0B"),
    ]:
        ratio = contrast_ratio(hex_rgb[fg_h], hex_rgb[bg_h])
        report["contrast"][f"{fg_h}_on_{bg_h}"] = round(ratio, 2)
        check(ratio >= 4.5, f"WCAG contrast {fg_h} on {bg_h} = {ratio:.2f}:1 (>= 4.5:1)")

    console_errors: list[str] = []
    page_errors: list[str] = []
    bad_responses: list[str] = []
    dom_hrefs: set[str] = set()

    def attach_monitors(page) -> None:
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "response",
            lambda res: bad_responses.append(f"{res.status} {res.url}")
            if res.status >= 400 and "does-not-exist" not in res.url
            else None,
        )

    def snap(page, name: str) -> None:
        p = OUT_DIR / name
        page.screenshot(path=str(p), full_page=False)
        pct = measure_amber_pct(p)
        if pct is not None:
            report["amberCoveragePct"][name] = round(pct, 3)
            check(pct <= 3.0, f"Screenshot {name} amber={pct:.3f}% (<= 3.0%)")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # ── 1440×900 Desktop ──────────────────────────────────────────────────
        ctx1440 = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx1440.new_page()
        attach_monitors(page)
        page.goto(f"{BASE_URL}/", wait_until="networkidle")
        page.wait_for_timeout(300)

        m = audit_dom(page)
        dom_hrefs.update(m["allHrefs"])
        report["viewports"]["1440"] = {
            k: m[k]
            for k in (
                "scrollWidth",
                "innerWidth",
                "overflow",
                "bodyFontFamily",
                "bodyFontPx",
                "bodyLineRatio",
                "h1Font",
                "h1Count",
                "imgCount",
                "landmarks",
                "sectionPaddingTop",
                "stageHeight",
                "stageStatic",
                "caseOrder",
            )
        }

        check(not m["overflow"], f"1440 no horizontal overflow ({m['scrollWidth']} <= {m['innerWidth']})")
        check("IBM Plex Sans" in m["bodyFontFamily"] and m["bodyFontPx"] >= 17 and 1.55 <= m["bodyLineRatio"] <= 1.65,
              f"1440 body font={m['bodyFontFamily']} {m['bodyFontPx']}px / lh={m['bodyLineRatio']}")
        check("Bricolage Grotesque" in m["h1Font"], f"1440 H1 font={m['h1Font']}")
        check(m["h1Count"] == 1 and m["imgCount"] == 0, f"1440 h1Count={m['h1Count']} imgCount={m['imgCount']}")
        check(all(m["landmarks"].values()), f"1440 landmarks={m['landmarks']}")
        check(all(v == 96 for v in m["sectionPaddingTop"].values()), f"1440 section rhythm={m['sectionPaddingTop']} (96px)")
        check(m["blurCount"] == 0 and m["roundCount"] == 0, f"1440 zero blur/pill (blur={m['blurCount']}, round={m['roundCount']}, els={m['roundEls']})")
        check(m["smallSansCount"] == 0, f"1440 zero IBM Plex Sans < 17px ({m['smallSansEls']})")
        check(m["caseOrder"] == ["llm-inference-engine", "agent-forge", "lumi"], f"1440 caseOrder={m['caseOrder']}")
        check(len(m["visibleNavLinks"]) == 6 and all(l["height"] >= 44 for l in m["visibleNavLinks"]), f"1440 6 nav links >=44px")
        for label, pat in BANNED_PATTERNS:
            check(re.search(pat, m["bodyText"], re.I) is None, f"1440 rendered zero banned '{label}'")

        # Internal hash anchors check
        ids_set = set(m["ids"])
        for href in m["allHrefs"]:
            if href.startswith("#") or href.startswith("/#"):
                target = href.split("#", 1)[1]
                check(target in ids_set, f"Internal anchor #{target} exists on /")

        # Top screenshot (before keyboard Tab focus test)
        snap(page, "pass4_1440_top.png")

        # Keyboard Tab & :focus-visible outline check
        page.keyboard.press("Tab")
        focus_info = page.evaluate(
            """() => {
              const el = document.activeElement;
              const cs = el ? getComputedStyle(el) : null;
              return el ? { tag: el.tagName, cls: el.className, outlineColor: cs.outlineColor, outlineWidth: cs.outlineWidth } : null;
            }"""
        )
        check(
            bool(focus_info) and "skip-link" in str(focus_info.get("cls", "")) and focus_info.get("outlineWidth") != "0px",
            f"Keyboard Tab focuses skip-link with visible outline: {focus_info}",
        )
        report["states"]["keyboardSkipLink"] = focus_info
        page.evaluate("() => document.activeElement && document.activeElement.blur && document.activeElement.blur()")

        # Hero empty (iter 0)
        it0 = page.locator('[data-testid="hero-iter"]').inner_text()
        kv0 = page.locator('[data-testid="hero-kv-pool"]').inner_text()
        check("00 / 42" in it0 and "0 / 64" in kv0 and "0.00 MB" in kv0, f"Hero iter 0 empty state: {it0} | {kv0}")
        report["states"]["heroEmpty"] = f"{it0} | {kv0}"

        # Hero sticky scroll scrub mid (iter ~28 peak 11 blocks) & cross-highlight hover
        check(m["stageStatic"] == "false", f"1440 hero sticky active (stageHeight={m['stageHeight']})")
        scroll_to_progress(page, 28 / 42)
        it_mid = page.locator('[data-testid="hero-iter"]').inner_text()
        kv_mid = page.locator('[data-testid="hero-kv-pool"]').inner_text()
        # Hover an active request bar to verify cross-highlighting
        active_bar = page.locator('[data-req-id][data-state="active"], [data-req-id][data-state="event"]').first
        req_id = active_bar.get_attribute("data-req-id")
        active_bar.hover()
        page.wait_for_timeout(120)
        highlighted_blocks = page.locator(f'[data-block-id][data-owner-id="{req_id}"][data-highlighted="true"]').count()
        check(highlighted_blocks >= 1, f"1440 hero hover R{req_id} cross-highlights {highlighted_blocks} physical block(s)")
        snap(page, "pass4_1440_hero_mid.png")
        page.mouse.move(10, 10)
        page.wait_for_timeout(100)

        # Scrub end (clamped at 42)
        scroll_to_progress(page, 1.0)
        it_end = page.locator('[data-testid="hero-iter"]').inner_text()
        kv_end = page.locator('[data-testid="hero-kv-pool"]').inner_text()
        ev_end = page.locator('[data-testid="hero-event"]').inner_text()
        check("42 / 42" in it_end and "0 / 64" in kv_end and "DRAIN COMPLETE" in ev_end,
              f"1440 hero scrub end clamped: {it_end} | {ev_end} | {kv_end}")
        report["states"]["heroEnd"] = f"{it_end} | {ev_end} | {kv_end}"

        # Data table toggle
        page.get_by_role("button", name="Data table").click()
        page.wait_for_timeout(120)
        table_count = page.locator("figure table").count()
        check(table_count == 2, f"1440 hero Data table toggle renders {table_count} tables")
        page.get_by_role("button", name="Timeline").click()
        page.wait_for_timeout(120)

        # Case studies screenshot
        scroll_to_selector(page, "#case-studies")
        snap(page, "pass4_1440_case_studies.png")

        # Open source filter + empty state + reset
        scroll_to_selector(page, "#open-source")
        snap(page, "pass4_1440_open_source.png")
        total_prs = page.locator('[data-testid="oss-pr-link"]').count()
        check(total_prs == 36, f"1440 OSS renders {total_prs} PR links")

        page.get_by_role("button", name="JavaScript (4)").click()
        page.wait_for_timeout(100)
        check(page.locator('[data-testid="oss-pr-link"]').count() == 4, "1440 OSS JavaScript (4) filter -> 4 PRs")

        page.get_by_role("button", name="Python (32)").click()
        page.wait_for_timeout(100)
        check(page.locator('[data-testid="oss-pr-link"]').count() == 32, "1440 OSS Python (32) filter -> 32 PRs")

        page.get_by_role("button", name="All (36)").click()
        page.wait_for_timeout(100)
        page.locator("#oss-repo-filter").select_option("ML4SCI/DeepLense-AI-Scientist")
        page.wait_for_timeout(100)
        check(page.locator('[data-testid="oss-pr-link"]').count() == 7, "1440 OSS repo select -> 7 DeepLense PRs")

        page.locator("#oss-search-input").fill("zzzz-no-match")
        page.wait_for_timeout(100)
        empty_ok = page.get_by_text("No matching pull requests").is_visible() and page.locator('[data-testid="oss-pr-link"]').count() == 0
        check(empty_ok, "1440 OSS empty filter state visible")
        page.locator('[data-testid="oss-reset-btn"]').click()
        page.wait_for_timeout(100)
        check(page.locator('[data-testid="oss-pr-link"]').count() == 36, "1440 OSS Reset filter restores 36 PRs")
        report["states"]["ossEmptyResetOk"] = empty_ok

        # Footer screenshot
        page.evaluate("() => window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: 'instant' })")
        page.wait_for_timeout(200)
        snap(page, "pass4_1440_footer.png")
        ctx1440.close()

        # ── 768×1024 Tablet ───────────────────────────────────────────────────
        ctx768 = browser.new_context(viewport={"width": 768, "height": 1024})
        p768 = ctx768.new_page()
        attach_monitors(p768)
        p768.goto(f"{BASE_URL}/", wait_until="networkidle")
        p768.wait_for_timeout(250)
        m768 = audit_dom(p768)
        report["viewports"]["768"] = {
            k: m768[k] for k in ("scrollWidth", "innerWidth", "overflow", "sectionPaddingTop", "stageHeight", "stageStatic")
        }
        check(not m768["overflow"], f"768 no overflow ({m768['scrollWidth']} <= {m768['innerWidth']})")
        check(m768["smallSansCount"] == 0, f"768 zero IBM Plex Sans < 17px")
        check(m768["blurCount"] == 0 and m768["roundCount"] == 0, "768 zero blur/pill")
        check(all(v == 96 for v in m768["sectionPaddingTop"].values()), f"768 section rhythm={m768['sectionPaddingTop']} (96px)")
        check(m768["stageStatic"] == "false", f"768 hero sticky active (stageHeight={m768['stageHeight']})")
        check(len(m768["visibleNavLinks"]) == 6 and all(l["height"] >= 44 for l in m768["visibleNavLinks"]), "768 6 nav links >=44px")
        snap(p768, "pass4_768_top.png")
        scroll_to_selector(p768, "#case-studies")
        snap(p768, "pass4_768_case_studies.png")
        ctx768.close()

        # ── 390×844 Mobile ────────────────────────────────────────────────────
        ctx390 = browser.new_context(viewport={"width": 390, "height": 844})
        p390 = ctx390.new_page()
        attach_monitors(p390)
        p390.goto(f"{BASE_URL}/", wait_until="networkidle")
        p390.wait_for_timeout(250)
        m390 = audit_dom(p390)
        report["viewports"]["390"] = {
            k: m390[k] for k in ("scrollWidth", "innerWidth", "overflow", "sectionPaddingTop", "stageHeight", "stageStatic")
        }
        check(not m390["overflow"], f"390 no overflow ({m390['scrollWidth']} <= {m390['innerWidth']})")
        check(m390["smallSansCount"] == 0, "390 zero IBM Plex Sans < 17px")
        check(m390["blurCount"] == 0 and m390["roundCount"] == 0, "390 zero blur/pill")
        check(all(v == 56 for v in m390["sectionPaddingTop"].values()), f"390 section rhythm={m390['sectionPaddingTop']} (56px)")
        check(m390["stageStatic"] == "false", f"390 hero sticky active (stageHeight={m390['stageHeight']} <= {m390['innerHeight'] - 60})")
        check(len(m390["visibleNavLinks"]) == 4 and all(l["height"] >= 44 for l in m390["visibleNavLinks"]),
              f"390 persistent mobile nav (Work/OSS/Resume/Menu >=44px): {m390['visibleNavLinks']}")
        snap(p390, "pass4_390_top.png")

        scroll_to_progress(p390, 28 / 42)
        snap(p390, "pass4_390_hero_mid.png")

        # Drawer open & Escape close
        p390.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
        p390.wait_for_timeout(120)
        p390.get_by_role("button", name="Menu").click()
        p390.wait_for_timeout(120)
        drawer_cnt = p390.locator("#mobile-nav-drawer a").count()
        drawer_ovf = p390.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        check(drawer_cnt == 6 and not drawer_ovf, f"390 mobile drawer opens with {drawer_cnt} links, overflow={drawer_ovf}")
        p390.keyboard.press("Escape")
        p390.wait_for_timeout(120)
        check(p390.locator("#mobile-nav-drawer").count() == 0, "390 Escape closes mobile drawer")
        p390.evaluate("() => document.activeElement && document.activeElement.blur && document.activeElement.blur()")

        scroll_to_selector(p390, "#case-studies")
        snap(p390, "pass4_390_case_studies.png")
        ctx390.close()

        # 404 route navigation verification (separate context so intentional 404 resource log is isolated)
        ctx404 = browser.new_context(viewport={"width": 390, "height": 844})
        p404 = ctx404.new_page()
        res404 = p404.goto(f"{BASE_URL}/does-not-exist", wait_until="networkidle")
        p404.wait_for_timeout(200)
        dom_hrefs.update(p404.evaluate("() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href') || '')"))
        check(res404 is not None and res404.status == 404, f"390 /does-not-exist status={res404.status if res404 else None}")
        active_on_404 = p404.evaluate(
            """() => [...document.querySelectorAll('header a[data-active="true"]')].map(a => a.textContent.trim())"""
        )
        check(len(active_on_404) == 0, f"404 page has zero falsely active nav links (active={active_on_404})")
        snap(p404, "pass4_390_404.png")
        p404.get_by_role("link", name="Case studies").click()
        p404.wait_for_url(f"{BASE_URL}/#case-studies", timeout=10000)
        p404.locator("#case-studies").wait_for(state="attached", timeout=5000)
        check(p404.locator("#case-studies").count() == 1, "404 'Case studies' link navigates cleanly to /#case-studies")
        ctx404.close()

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
        p_rm.get_by_role("button", name="Next iteration").click()
        p_rm.wait_for_timeout(100)
        rm_iter = p_rm.locator('[data-testid="hero-iter"]').inner_text()
        check(rm_static == "true" and all(o == "1" for o in opacities) and "01 / 42" in rm_iter,
              f"reduced-motion static={rm_static}, opacities={opacities}, manual Next -> {rm_iter}")
        report["states"]["reducedMotion"] = {"static": rm_static, "opacities": opacities, "afterNext": rm_iter}
        ctx_rm.close()

        # ── Live web app checks in real headless Chromium ─────────────────────
        for app_url in LIVE_APPS:
            ctx_app = browser.new_context(viewport={"width": 1280, "height": 720})
            p_app = ctx_app.new_page()
            try:
                resp = p_app.goto(app_url, wait_until="domcontentloaded", timeout=25000)
                p_app.wait_for_timeout(2500)
                status = resp.status if resp else None
                title = p_app.title()
                body_text = p_app.evaluate("() => (document.body && document.body.innerText) ? document.body.innerText.trim() : ''")
                low = body_text.lower()
                bad_marker = any(
                    k in low
                    for k in [
                        "app has gone to sleep",
                        "zzz",
                        "wake this app",
                        "deployment_not_found",
                        "this deployment cannot be found",
                        "404: not_found",
                    ]
                )
                ok_live = status == 200 and len(body_text) > 20 and not bad_marker
                entry = {
                    "url": app_url,
                    "finalUrl": p_app.url,
                    "status": status,
                    "title": title,
                    "textLen": len(body_text),
                    "badMarker": bad_marker,
                    "sampleText": re.sub(r"\s+", " ", body_text)[:140],
                }
                report["liveAppsChromium"].append(entry)
                check(ok_live, f"Live app Chromium check {app_url} -> HTTP {status}, len={len(body_text)}, title='{title}'")
            except Exception as e:
                report["liveAppsChromium"].append({"url": app_url, "error": str(e)})
                check(False, f"Live app Chromium check {app_url} raised {e}")
            finally:
                ctx_app.close()

        browser.close()

    # 3. Exhaustive outbound HTTP link resolution from actual DOM hrefs
    external_urls = sorted({h for h in dom_hrefs if h.startswith("http://") or h.startswith("https://")})
    streamlit_dom = [h for h in dom_hrefs if "streamlit.app" in h.lower()]
    check(len(streamlit_dom) == 0, f"Zero streamlit.app URLs in rendered DOM (found={streamlit_dom})")
    report["outboundLinks"]["total"] = len(external_urls)

    print(f"\nResolving {len(external_urls)} DOM-extracted external HTTP URLs...")
    results = []
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(check_url_http, u): u for u in external_urls}
        for fut in as_completed(futs):
            results.append(fut.result())
    results.sort(key=lambda r: r["url"])
    report["outboundLinks"]["results"] = results

    ok_200 = 0
    for r in results:
        if r.get("status") == 200:
            ok_200 += 1
        elif "linkedin.com" in r["url"] and r.get("status") in (999, 403):
            msg = f"LinkedIn bot-check HTTP {r['status']} for {r['url']}"
            warn(msg)
            report["outboundLinks"]["warnings"].append(msg)
        else:
            msg = f"Outbound URL {r['url']} returned {r.get('status')} {r.get('error', '')}".strip()
            check(False, msg)
            report["outboundLinks"]["failures"].append(msg)
    report["outboundLinks"]["ok200"] = ok_200
    check(ok_200 + len(report["outboundLinks"]["warnings"]) == len(external_urls),
          f"Outbound URLs: {ok_200}/{len(external_urls)} HTTP 200, {len(report['outboundLinks']['warnings'])} LinkedIn bot-check warning(s)")

    check(len(console_errors) == 0, f"Zero console errors ({console_errors})")
    check(len(page_errors) == 0, f"Zero page errors ({page_errors})")
    check(len(bad_responses) == 0, f"Zero failed HTTP asset responses >=400 ({bad_responses})")

    report["failures"] = failures
    report["warnings"] = warnings
    out_json = SCRATCH_DIR / "pass4_audit_report.json"
    out_json.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"\nSaved audit report to {out_json}")
    print(f"SUMMARY: {len(failures)} failures, {len(warnings)} warnings")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
