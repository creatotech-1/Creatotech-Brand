# CreatoAI™ Demo — amfaith.com (American Faith Academy)

## Status: Delivered & Live-Tested (2026-12-28, verified 2026-12-29)

### Files
- **Userscript:** `~/.openclaw/workspace-cio/creatoai/creatoai-amfaith.user.js` (28,120 bytes, 631 lines)
- **Install page:** `~/.openclaw/workspace-cio/creatoai/index.html` (5,330 bytes)
- **Served at:** http://localhost:8765/ (python3 http.server, pid 224040, still running)

### Architecture
- 6 visitor personas mapped 1:1 to amfaith.com's six finder pathways:
  - `learner` → families-who-love-to-learn
  - `support` → unique-learning-needs (SOAR)
  - `military` → military-and-mobile
  - `flexible` → families-needing-flexibility
  - `college` → college-bound
  - `career` → career-focused
- Engine adapts homepage only (9 body-level sections: hero, soar-push, morning, iron-academy-feature, conviction, pillars, rhythm, for-your-family, view-of-ai, story, begin)
- Persistence: localStorage + sessionStorage, key `creatoai-amfaith-persona`

### Features Verified (live Chrome via extension relay, 2026-12-29)
- ✅ Boot: panel renders, 6 persona buttons, boot flag set
- ✅ Persona switching: military persona applies hero text, banner, sticky CTA
- ✅ Scroll-depth signals: 30%, 60%, 90% buckets fire
- ✅ Exit-intent: synthetic mouseout at clientY≤0 shows overlay with persona content
- ✅ Hover-dwell: mouseover/mouseout on nav links triggers signal accumulation
- ✅ Static toggle: restores original hero, removes banner/sticky, restores section order
- ✅ Reset visitor: clears signals, persona, exit state
- ✅ localStorage persistence: survives page reload (tested 2026-12-28)
- ✅ Demo visitor sequence: signals accumulate via scripted scroll/CTA steps

### Untested Caveats (by design or scope)
- **Inner pages:** Engine adapts homepage only; /soar, /programs, /admissions untested
- **Tampermonkey execution path:** Chrome may require "Allow user scripts" at chrome://extensions; userscript injection via CDP/relay verified, Tampermonkey not tested
- **Mobile widths:** Untested
- **Checkout/order flows:** Untested
- **Persona match threshold:** Heuristic requires total signal weight ≥ 4; demo visitor sequence scrolls/CTAs but doesn't generate enough hover-dwell signals on persona-specific nav links to trigger auto-match (working as designed — conservative heuristic)

### Injection Method
- **Working path:** Chunked base64 via CDP `Runtime.evaluate` (37,496 bytes base64, 8KB chunks)
- **Failed path:** `fetch('http://127.0.0.1:8765/...')` from https://amfaith.com → mixed-content block (TypeError: Failed to fetch)
- **No CSP:** amfaith.com has no Content-Security-Policy header; mixed-content is the blocker

### Prior Demos (from Claude share thread, reviewed 2026-12-28)
- bombashbotanical.com, pittckleball.com, teleplexinc.com, staging.ascalonx.com, boujibites.biz, Apple iPhone page
- Prior userscripts never persisted to disk; engine rebuilt fresh each time
- This demo: amfaith.com (no Claude artifact; install page served locally)

## Installation Instructions (for end users)
1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Safari, Firefox) or [Violentmonkey](https://violentmonkey.github.io/) (Chrome, Firefox)
2. Open http://localhost:8765/ in your browser
3. Click "Download userscript"
4. Import into your userscript manager
5. Visit https://amfaith.com/ — the demo panel appears bottom-right

### Tampermonkey Caveat
Chrome may require "Allow user scripts" enabled per-extension at `chrome://extensions`. If the script doesn't execute, check Tampermonkey's dashboard → Settings → allow user scripts for the site.

## Related Files
- Audit history: `~/.openclaw/workspace-cio/audits/2026-12-23-infrastructure-audit.md`, `~/.openclaw/workspace-cio/audits/2026-12-26-website-development-infrastructure.md`
- Chrome extension relay: profile `chrome`, port 18799 (relay), 18800 (CDP)
- Gateway ports: 18789 (gateway), 8765 (install page), 8766 (duplicate server, same cwd)

## Next Steps (if requested)
1. Extend engine to inner pages (/soar, /programs, /admissions) if scope expands
2. Test Tampermonkey execution path (requires "Allow user scripts" in Chrome extension settings)
3. Create shareable install page via Claude artifact (if user wants to publish)
4. Adjust signal threshold if persona auto-match should be more aggressive
