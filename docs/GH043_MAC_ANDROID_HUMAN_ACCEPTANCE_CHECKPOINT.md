# GH04.3 — Mac and Android human acceptance checkpoint
30 December 2026 | Documentation only | Release HOLD

## Scope and evidence

The tested offline QA package is GH04.3, with exact application source from PR #5 head `28c597969e6d9645cd33db05ede83c6ad77ed217`; its review instructions and fixtures are in draft PR #6 head `285961596b4026ab9bfe99eeab55d09cee7bda8b`.
Package SHA-256: `a34a7b8cfac32be0276cafc7a467039d284b330bcaef38011f5d73c5a24d7f65`.
These observations reflect maintainer-reported checklist results and review of supplied screenshots/PDF text, not independent laboratory testing. Exact hardware models (except MacBook Air family), OS builds, browser versions and assistive technology versions were not collected; no version-specific qualification is implied. Raw screenshots, PDF exports, local paths and personal data are intentionally not committed.

| Stage | Platform | Evidence and outcome |
|---|---|---|
| A | Mac Safari | User reported all 11 manifest entries OK; screenshot confirms local launch, English initial HSTS and synthetic warning. |
| B | Mac Safari | 7/7 reported: three guidance topics, EN/FR switching, selection retention. |
| C | Mac Safari | 7/7 reported keyboard checks. Initially Tab skipped Show guidance; after guidance to enable Safari full webpage Tab navigation, user confirmed it worked and completed checklist. Environment observation; no app code change. |
| D | Mac Safari / VoiceOver | 7/7 reported: heading, labels, controls, activation, status, guidance and understandable French. |
| E | Mac Safari | 7/7 reported at 200% page zoom; not a separate text-only zoom qualification. |
| F.1–F.2 | Mac Safari | Screenshots show initial EN/FR integrated views and visible focus; both three-page PDF exports contain three fictional observations, guidance and warnings. Text extraction reviewed, not full visual clipping/pagination acceptance. |
| F.3 | Mac Safari | 5/5 reported: valid, invalid schema, empty, long source, oversized fixtures (64 KiB rejection). |
| G | Mac Safari / VoiceOver | 7/7 reported integrated keyboard, status/error announcements, recovery, 200% readability and language switching. |
| H.1–H.2 | Physical Android | Screenshot shows local content URI and readable portrait initial view; 7/7 reported topic functionality, EN/FR, touch, portrait and landscape. Chrome was the intended browser; exact browser/version not independently established. |
| H.3 | Physical Android / TalkBack | 7/7 reported heading, labels, control activation, status, guidance and understandable French. |
| H.4 | Physical Android / TalkBack | 7/7 reported integrated launch, sample/provenance, language retention, layout and spoken guidance/status. |
| H.5 | Physical Android | 5/5 reported same synthetic fixture profiles and expected outcomes. |

There are 40 Mac and 26 Android checklist confirmations (66 reported checks; excludes initial screenshots/integrity and PDF review, not necessarily distinct WCAG criteria). No local or hosted scans, production data, network target or live remediation were requested in this test stage. Fictional input only.

## Prior automated evidence

GH04.2: [matrix run 52708738919](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/52708738919), six tests across Chromium/Firefox/WebKit, 36 automated audit states with no violations detected by selected axe rules. 25 source regression tests previously passed. Automated viewport testing is not physical Safari or Android acceptance.

## Remaining gates and recommendations

- Physical iPhone/iPad Safari and VoiceOver: NOT_RUN, local file execution may be blocked; do not weaken safeguards or publish merely to test.
- Browser/OS/AT version evidence and independent human review: OPEN. Text-only enlargement at 200%, Android text enlargement and complete print visual review have not been separately confirmed; record as NOT_RUN, not inferred from previous checks.
- Editorial: GH04.3 E-FR-01–04 open, including differences in French detail for HSTS, DMARC and integrated instructions. Android/Mac native file-picker chrome can remain English despite French app labels (observed in Mac screenshot/PDF); platform UI is not translated by app; assess user experience.
- Hosted staging security/headers/framing and privacy review: NOT_RUN. No deployment or GitHub Pages enablement. 
- Full WCAG conformance, public release, Windows MSIX release, native scanning and governance adoption: HOLD.

No app changes in this checkpoint. Retain all earlier review artifacts and complete pending assessments before any approval to merge or deploy.
