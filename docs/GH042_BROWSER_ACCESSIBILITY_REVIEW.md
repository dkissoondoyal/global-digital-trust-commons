# GH04.2 — browser and accessibility assurance candidate (30 December 2026)

Base: GH04.1 draft PR #4, exact head `20adde9be3256785c2c29c39375c5c7724261252`. This stacked corrective candidate is not a merge or deployment approval. Earlier review drafts and main remain unchanged.

## Test scope

- Playwright 1.56.1; independent Chromium, Firefox and WebKit Linux headless jobs, Ubuntu 24.04. Test packages are not shipped in the app. The separate original Chromium integration check remains intact. No user data, remote targets, external automation, production secrets, or real scanning.
- Both public experimental pages: English/French, all three knowledge topics, three header findings, built-in sample and local synthetic import, invalid and oversized reports, provenance, language and labelled region, heading and status semantics, keyboard Tab/Shift+Tab/Enter and visible focus.
- Reflow at 320, 390, 768 and 1280 CSS px; long source string boundary; no horizontal overflow. These are desktop browser viewport simulations, not physical mobile acceptance, touch, or browser zoom qualification.
- axe-core 4.10.3, WCAG 2.x A/AA and best-practice tagged rules supported by that version; all detected violations fail, incomplete results recorded for human review. No excluded elements or disabled rules, no CSP bypass, no changes to application network permissions. axe is injected only by the test runner. Request interception blocks and records unexpected HTTP(S) attempts.
- Two limited fixes: named control regions and wrapping unbroken imported text. Updated exact inline style CSP pins. No changes to schema, content policy, scanning or release gates.

## Acceptance and limits

Tests must execute successfully on the actual candidate head; see linked workflow runs on the draft PR. Automated checks are not WCAG conformance, a screen-reader test, a security audit, actual iOS Safari/Android Chrome qualification, or a licence/redistribution approval. Human screen-reader listening (VoiceOver/NVDA), keyboard-only independent review, physical phone testing, 200% browser zoom/text resizing, print, and bilingual editorial review remain open; host HTTP security headers and framing policy remain separate pre-publication work. No app installation or publication.

**HOLD**: all merge/deployment/publication decisions, Windows MSIX release, native scanning and governance adoption remain outside this stage.
