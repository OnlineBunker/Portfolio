#!/usr/bin/env python3
"""End-to-end automated audit for Yash Dhankhar // Portfolio OS v2.0.

Proves every acceptance criterion across 390x844, 768x1024, and 1440x900.
"""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = 3105
BASE_URL = f"http://127.0.0.1:{PORT}"
SHOT_DIR = ROOT / ".audit-screenshots"


def wait_for_server(timeout_s: float = 20.0) -> None:
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(f"{BASE_URL}/", timeout=2) as res:
                if res.status == 200:
                    return
        except Exception:
            time.sleep(0.35)
    raise RuntimeError(f"Server at {BASE_URL} did not start within {timeout_s}s")


def main() -> int:
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    failures: list[str] = []

    def check(cond: bool, label: str) -> None:
        if cond:
            print(f"PASS  {label}")
        else:
            print(f"FAIL  {label}")
            failures.append(label)

    # 1. Static & Data Invariants (Issues 01-04, 10)
    tokens_css = (ROOT / "styles/tokens.css").read_text(encoding="utf-8")
    for skin in ("warm", "dark", "neon", "mono"):
        check(f"[data-skin='{skin}']" in tokens_css, f"tokens.css defines skin '{skin}'")

    pkg = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    check("groq-sdk" not in pkg.get("dependencies", {}), "groq-sdk removed from package.json")

    data_ts = (ROOT / "lib/portfolioData.ts").read_text(encoding="utf-8")
    check("Source:" not in data_ts, "Zero clinical 'Source:' footnotes in portfolioData.ts")

    resume_pdf = ROOT / "public/resume.pdf"
    check(resume_pdf.exists() and resume_pdf.stat().st_size == 99040, "public/resume.pdf is exact updated resume PDF (99,040 bytes)")

    for legacy in ("components/Terminal.tsx", "lib/commands.ts", "lib/systemPromt.ts"):
        check(not (ROOT / legacy).exists(), f"Legacy file deleted: {legacy}")

    # Start clean production server
    server = subprocess.Popen(
        ["npx", "next", "start", "-H", "127.0.0.1", "-p", str(PORT)],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    try:
        wait_for_server()

        # 2. HTTP & Streaming /api/chat Invariants
        with urllib.request.urlopen(f"{BASE_URL}/resume.pdf", timeout=10) as r:
            body = r.read()
            check(
                r.status == 200 and "pdf" in r.headers.get("Content-Type", "").lower() and len(body) == 99040,
                "GET /resume.pdf returns HTTP 200 application/pdf (99,040 bytes)",
            )

        for mode in ("casual", "tech"):
            req = urllib.request.Request(
                f"{BASE_URL}/api/chat",
                method="POST",
                headers={"Content-Type": "application/json"},
                data=json.dumps(
                    {
                        "messages": [{"role": "user", "content": "Tell me about LLM Engine and hobbies"}],
                        "mode": mode,
                        "mountedProjectId": "llm-inference-engine",
                    }
                ).encode("utf-8"),
            )
            with urllib.request.urlopen(req, timeout=15) as r:
                reply = r.read().decode("utf-8", errors="replace").strip()
                check(
                    r.status == 200 and len(reply) > 30 and "GROQ_API_KEY" not in reply,
                    f"POST /api/chat ({mode}) streams valid Yash reply ({len(reply)} chars)",
                )

        console_errors: list[str] = []
        page_errors: list[str] = []
        bad_assets: list[str] = []

        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True)

            def monitor(page) -> None:
                page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: page_errors.append(str(e)))
                page.on("response", lambda r: bad_assets.append(f"{r.status} {r.url}") if r.status >= 400 else None)

            # 3. Viewport Proof at 1440x900 (Desktop Console)
            ctx1440 = browser.new_context(viewport={"width": 1440, "height": 900})
            p1440 = ctx1440.new_page()
            monitor(p1440)
            p1440.goto(f"{BASE_URL}/", wait_until="networkidle")
            p1440.wait_for_timeout(650)

            ovf_1440 = p1440.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            check(not ovf_1440, "1440px: zero horizontal overflow")
            check(p1440.url.rstrip("/") == BASE_URL.rstrip("/"), "1440px: root URL does not redirect")

            # Verify 4 SKIN color-index changes transform chassis RGB
            seen_chassis_bgs: set[str] = set()
            for skin_id in ("warm", "dark", "neon", "mono"):
                p1440.get_by_test_id(f"skin-btn-{skin_id}").click()
                p1440.wait_for_timeout(120)
                attr = p1440.evaluate("() => document.documentElement.dataset.skin")
                bg = p1440.evaluate(
                    "() => getComputedStyle(document.querySelector('[data-testid=\"hero-console-chassis\"]')).backgroundColor"
                )
                seen_chassis_bgs.add(bg)
                check(attr == skin_id, f"1440px: SKIN '{skin_id}' sets data-skin & chassis RGB ({bg})")
                p1440.screenshot(path=str(SHOT_DIR / f"audit_1440_{skin_id}.png"))

            check(len(seen_chassis_bgs) == 4, "1440px: all 4 skins produce distinct chassis background colors")

            # Rotate SKIN knob back to warm
            p1440.get_by_test_id("skin-knob").click()
            p1440.wait_for_timeout(100)
            check(
                p1440.evaluate("() => document.documentElement.dataset.skin") == "warm",
                "1440px: SKIN rotary knob cycles skin cleanly back to 'warm'",
            )

            # Press 3D title keycap
            p1440.get_by_test_id("title-keycap-r1-s").click()
            check(
                p1440.get_by_test_id("hero-subtitle").inner_text().strip() == "CREATIVE ENGINEER & AI ARCHITECT",
                "1440px: 3D keycaps & exact subtitle rendered",
            )

            # Cartridge body click -> opens detail drawer showing LLM Engine numbers (no teaching scrubber)
            p1440.get_by_test_id("cartridge-card-llm-inference-engine").click()
            p1440.wait_for_timeout(160)
            drawer_text = p1440.get_by_test_id("cartridge-drawer").inner_text()
            check(
                "47.03x" in drawer_text and "12.75x" in drawer_text and "0.000e+00" in drawer_text,
                "1440px: LLM Engine cartridge opens drawer with verified benchmark numbers",
            )
            p1440.get_by_test_id("drawer-close-btn").click()
            p1440.wait_for_timeout(120)
            check(p1440.locator('[data-testid="cartridge-drawer"]').count() == 0, "1440px: cartridge drawer closes")

            # Cartridge mini switch -> mounts project into ASK YASH terminal without opening drawer
            p1440.get_by_test_id("cartridge-switch-llm-inference-engine").click()
            p1440.wait_for_timeout(120)
            readout = p1440.get_by_test_id("terminal-mode-readout").inner_text()
            check(
                "LLM ENGINE" in readout and p1440.locator('[data-testid="cartridge-drawer"]').count() == 0,
                f"1440px: mini toggle switch mounts cartridge in terminal ({readout})",
            )

            # Terminal MODE knob, TINT knob, live question & SEND keycap
            p1440.get_by_test_id("terminal-mode-knob").click()
            p1440.wait_for_timeout(80)
            check("TECH" in p1440.get_by_test_id("terminal-mode-readout").inner_text(), "1440px: MODE knob switches to TECH")
            p1440.get_by_test_id("terminal-tint-knob").click()
            p1440.wait_for_timeout(80)
            check(
                p1440.get_by_test_id("crt-screen").get_attribute("data-tint") == "green",
                "1440px: TINT knob cycles CRT phosphor to green",
            )

            p1440.get_by_test_id("terminal-input").fill("Tell me about yoga and baseball")
            p1440.get_by_test_id("terminal-send-btn").click()
            p1440.wait_for_timeout(900)
            crt_txt = p1440.get_by_test_id("crt-screen").inner_text().lower()
            check("yoga" in crt_txt and "baseball" in crt_txt, "1440px: ASK YASH terminal answers personal question live")

            # Inline RESUME spring latch opens modal on same page (zero new tab)
            p1440.get_by_test_id("resume-clip-btn").click()
            p1440.wait_for_timeout(180)
            modal_txt = p1440.get_by_test_id("resume-modal").inner_text()
            check(
                "From-Scratch LLM Inference" in modal_txt and "40 Merged Pull Requests" in modal_txt,
                "1440px: spring RESUME latch opens inline paper dossier with LLM Engine & 40 PRs",
            )
            p1440.screenshot(path=str(SHOT_DIR / "audit_1440_resume.png"))
            p1440.keyboard.press("Escape")
            p1440.wait_for_timeout(120)
            check(p1440.locator('[data-testid="resume-modal"]').count() == 0, "1440px: Escape closes inline resume modal")

            # Lower Scroll Racks: 036 mechanical trophy + expandable 36-PR ledger + Copy Email
            check("040" in p1440.get_by_test_id("oss-drum-counter").inner_text().replace("\n", ""), "1440px: OSS mechanical drum counter displays 040")
            p1440.get_by_test_id("oss-ledger-toggle").click()
            p1440.wait_for_timeout(120)
            check(p1440.locator('[data-testid="oss-pr-link"]').count() == 40, "1440px: OSS ledger renders all 40 external PR links")
            p1440.get_by_test_id("oss-lang-javascript").click()
            p1440.wait_for_timeout(100)
            check(p1440.locator('[data-testid="oss-pr-link"]').count() == 4, "1440px: OSS JavaScript filter -> 4 PRs")
            p1440.get_by_test_id("oss-lang-all").click()
            p1440.wait_for_timeout(100)
            p1440.get_by_test_id("oss-ledger-toggle").click()
            p1440.wait_for_timeout(100)

            p1440.get_by_test_id("copy-email-btn").click()
            p1440.wait_for_timeout(100)
            check("COPIED" in p1440.get_by_test_id("copy-email-btn").inner_text(), "1440px: 1-click Copy Email confirms COPIED")
            ctx1440.close()

            # 4. Viewport Proof at 768x1024 (iPad / Tablet Touch)
            ctx768 = browser.new_context(viewport={"width": 768, "height": 1024}, has_touch=True)
            p768 = ctx768.new_page()
            monitor(p768)
            p768.goto(f"{BASE_URL}/", wait_until="networkidle")
            p768.wait_for_timeout(350)
            ovf_768 = p768.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            check(not ovf_768, "768px: zero horizontal overflow")
            p768.screenshot(path=str(SHOT_DIR / "audit_768_warm.png"))
            ctx768.close()

            # 5. Viewport Proof at 390x844 (Mobile Touch)
            ctx390 = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
            p390 = ctx390.new_page()
            monitor(p390)
            p390.goto(f"{BASE_URL}/", wait_until="networkidle")
            p390.wait_for_timeout(350)
            ovf_390 = p390.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            check(not ovf_390, "390px: zero horizontal overflow")
            check(p390.url.rstrip("/") == BASE_URL.rstrip("/"), "390px: mobile stays on / (no /projects redirect)")

            # Touch hit-target height check (>= 44px) on primary mobile controls
            for tid in ("skin-knob", "resume-clip-btn", "nav-pill-work", "sfx-mute-btn", "terminal-input", "terminal-send-btn"):
                box = p390.get_by_test_id(tid).bounding_box()
                check(bool(box and box["height"] >= 43.5), f"390px: touch target '{tid}' height >= 44px ({box})")

            p390.screenshot(path=str(SHOT_DIR / "audit_390_warm.png"))
            ctx390.close()

            # 6. Reduced Motion Proof
            ctx_rm = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
            p_rm = ctx_rm.new_page()
            monitor(p_rm)
            p_rm.goto(f"{BASE_URL}/", wait_until="networkidle")
            dur_press = p_rm.evaluate("() => getComputedStyle(document.documentElement).getPropertyValue('--dur-press').trim()")
            check(dur_press == "0ms", f"prefers-reduced-motion: --dur-press is 0ms (got {dur_press})")
            ctx_rm.close()

            browser.close()

        check(len(console_errors) == 0, f"Zero browser console errors ({console_errors})")
        check(len(page_errors) == 0, f"Zero uncaught page errors ({page_errors})")
        check(len(bad_assets) == 0, f"Zero HTTP >= 400 asset responses ({bad_assets})")

    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()

    if failures:
        print(f"\nAUDIT FAILED ({len(failures)} failures):", file=sys.stderr)
        for item in failures:
            print(f"  - {item}", file=sys.stderr)
        return 1

    print("\nALL_AUDIT_CHECKS_PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
