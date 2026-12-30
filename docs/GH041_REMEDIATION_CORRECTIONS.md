# GH04.1 — Guided remediation corrections (30 December 2026)

**Development candidate; HOLD merge and deployment.** This candidate is based on PR #1's reviewed head `49486bee05b6a9c5807986bfe0d03d59838fc378`. The earlier review remains historical evidence. PR #2, PR #3, main and private desktop code are outside this change.

## Corrections

- Both EN/FR prototypes update document language and title, label controls, localise human-facing evidence descriptions, and use a short atomic status region instead of announcing entire results cards. The standalone knowledge view preserves the selected control across language switches.
- The integrated view preserves canonical schema validation but labels built-in fixtures separately from user-supplied, unverified imports (even when an imported source claims to be a fixture). Errors and status counts translate without exposing parser exceptions. Oversized imports are refused before reading; stale asynchronous imports cannot replace a newer user action. No network integration, storage, export or automatic remediation added.
- Both offline pages have a restrictive meta Content Security Policy with exact SHA-256 pins for their single inline script and style, no unsafe-inline/eval, and explicit connection, form, object and frame restrictions. Hashes are checked by regression tests. User-initiated HTTPS reference links remain available. Meta CSP is defence in depth, not a hosted security assessment; the hosting configuration and frame-ancestors HTTP header require separate review.
- DMARC knowledge includes current [RFC 9989](https://www.rfc-editor.org/info/rfc9989/), [RFC 9990 aggregate reporting](https://www.rfc-editor.org/info/rfc9990/), [RFC 9991 failure reporting](https://www.rfc-editor.org/info/rfc9991/). RFC 7489 is superseded. Clarified alignment and retained administrator authorisation, monitoring and change-control requirements. Replaced unverified CISA short link with [NIST small-business cybersecurity guidance](https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics), and used current MDN reference paths.
- Responsive controls, wrapping references, and explicit keyboard focus styling improve narrow-layout readiness. No claim of WCAG conformance.

## Evidence and limits

Fresh isolated local executions: 20 Node tests (6 original demo, 14 integrated/knowledge, 9 added), 5 Python assessor tests, all PASS; source parity and password gate static check, synthetic CLI JSON assertions, browser test JS syntax check all PASS. The first candidate commit kept existing workflow definitions unchanged. Follow-up: GitHub's Ubuntu 26.04 default image was unsupported by pinned Playwright 1.56.1 (run 52707931574, browser installation failed before tests). Pin only the Chromium workflow to Ubuntu 24.04; keep Playwright, the checks, and permissions unchanged. Actual browser acceptance remains dependent on the new run. Browser integration test expanded to cover both pages, three knowledge topics in both languages, status translation, invalid file handling, narrow viewport, keyboard activation, no unexpected HTTP(S) requests or page errors; real browser execution depends on CI because the local browser executable and PHP are unavailable. CI results are to be observed separately against the actual candidate head.

The pages remain experimental, offline, fictional/sample or locally supplied nonsensitive evidence only. Imported evidence is not authenticated; no live scan, credentials, automatic configuration changes, external AI or real NGO assessment. Full keyboard traversal, screen-reader experience, color contrast, 200% zoom, print, mobile/desktop browser matrix and host security review remain unqualified. GitHub Pages remains a separate approval decision. No merge, production rollout, desktop qualification or formal governance adoption authorized.

## Review sequence

Review this narrowly scoped candidate independently against the PR #1 baseline. Reconcile with existing PRs only after separate maintainer approval and rerun combined regression tests. GH04.2 remains full browser/mobile/accessibility qualification, not passed by static checks alone.
