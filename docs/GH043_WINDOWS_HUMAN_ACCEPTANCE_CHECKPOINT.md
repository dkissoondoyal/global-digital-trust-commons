# GH04.3 — Windows human acceptance checkpoint
30 December 2026 | Documentation only | Release HOLD

## Scope

Follow-on to [Mac and Android human acceptance](GH043_MAC_ANDROID_HUMAN_ACCEPTANCE_CHECKPOINT.md) in draft PR #7, head `b73dfdde82ca5698f11b09658471d46ea90d16b4`. The intended test material is the same GH04.3 offline EN/FR prototype and synthetic fixtures; application source pinned in PR #5 and instructions in PR #6. Reference QA ZIP SHA-256: `a34a7b8cfac32be0276cafc7a467039d284b330bcaef38011f5d73c5a24d7f65`. This is the previously verified package pin, not a newly observed Windows hash.

The maintainer supplied a screenshot of the initial local Windows Edge page and separately confirmed the six checklists below. Exact Windows version/build, Edge version, Narrator version and hardware were not collected. Results are human-reported acceptance, not independent lab tests or evidence of full WCAG conformance. Raw screenshots, personal information and local filesystem paths are excluded.

| Stage | Reported result | Scope |
|---|---:|---|
| J.1 | Initial view observed | Local Guided Remediation page, English initial HSTS, language and observation selectors, warning and guidance button. Excluded from count. |
| J.2 | 7/7 | HSTS, DMARC and MFA guidance; EN/FR switching and warning. |
| J.3 | 7/7 | Keyboard navigation, visible focus, language and observation controls, activation, backwards navigation and absence of observed traps. |
| J.4 | 7/7 | Edge 200% page zoom: readable warning, controls and guidance in both languages; no reported clipping, overlap or unnecessary horizontal scrolling. Not text-only enlargement. |
| K | 7/7 | Narrator: heading, warning, language and observation controls, button, guidance/status and French navigation/readability. No independently verified pronunciation or voice configuration. |
| K.2 | 7/7 | Integrated evidence: heading, warning, language, fictional report, results, local file picker, evidence retention on language switch and 200% zoom access. |
| K.3 | 5/5 | Physical Windows synthetic JSON profiles: valid, invalid schema, empty findings, long source and oversized. Maintainer confirmed all five tests; no raw JSON output or separately logged recovery trace supplied. |

Windows total: **40/40 checklist confirmations**.

## Consolidated physical-device count

| Platform | Reported checks |
|---|---:|
| Mac Safari / VoiceOver | 40/40 |
| Android / TalkBack (browser version unverified) | 26/26 |
| Windows Edge / Narrator | 40/40 |
| Total | 106/106 |

Counts are checklist confirmations, not unique accessibility requirements, independent certification, or evidence that every browser and device is compatible. Automated evidence is described in the preceding checkpoint; no new automated test results are asserted here.

## Remaining release gates

- Physical iPhone Safari/VoiceOver (GH04.3I) and iPad: NOT_RUN. If local execution is blocked, document it; do not weaken security settings or publish just to enable testing.
- Device/browser/assistive technology versions, independent accessibility review, separate text-only enlargement, Android text enlargement, complete print visual acceptance: OPEN.
- Prior EN/FR editorial corrections (E-FR-01–04), platform file picker language nuances and hosted staging privacy/security checks: OPEN.
- Full WCAG conformance, public deployment, native scanning authorization and Windows MSIX public release: HOLD. Publisher verification and Windows dependency/licensing/compatibility qualification remain separate processes.
- No personal data, real security reports, live network targets, scanner execution or automated remediation requested in these test checklists. No application, build or workflow changes are part of this checkpoint.

Preserve earlier draft reviews. Merge, public deployment, GitHub Pages activation and native execution remain outside this documentation-only checkpoint.
