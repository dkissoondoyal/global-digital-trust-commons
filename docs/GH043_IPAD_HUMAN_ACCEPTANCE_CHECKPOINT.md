# GH04.3L — Physical iPad acceptance and consolidated checkpoint

1 January 2027 (Mauritius) | Documentation only | Release HOLD

## Scope

Follow-on to [iPhone and private HTTPS QA evidence](GH043_IPHONE_HOSTED_QA_CHECKPOINT.md) in draft PR #10 (head `8b412c9ed1d741c0481f9224009d488caa494ebf`). The same GH04.2 PR #5 candidate, commit `28c597969e6d9645cd33db05ede83c6ad77ed217`, was used through the previously verified access-controlled HTTPS QA environment. No source, build, workflow or production changes are proposed.

The maintainer supplied an initial screenshot showing the actual iPad Safari browser, English initial HSTS selection, populated selector, fictional warning and guidance. L.1 is initial execution evidence only and is excluded from the numerical count. The maintainer separately confirmed each checklist below. Exact iPad model, iPadOS/Safari version and VoiceOver configuration were not collected. Raw screenshots, credentials, private hosting identifiers and unrelated personal context are excluded from the public repository.

| Stage | Maintainer-reported result | Scope |
|---|---:|---|
| L.2 | 7/7 | EN/FR HSTS, DMARC and administrator MFA guidance; translation of interface and warning. |
| L.3 | 7/7 | VoiceOver heading, warning, language and observation selectors, button, guidance status/results and French navigation/readability. No separate pronunciation measurement. |
| L.4 | 7/7 | Integrated evidence heading/warning, initial no cards, fictional sample, three observations, VoiceOver status/card navigation, French retention, accessible local file selection. |
| L.5 | 5/5 | Synthetic valid report (three observations and unverified provenance), invalid schema, empty findings, long source wrapping and oversized rejection. No separately logged recovery trace. |
| L.6 | 7/7 | Both prototypes in portrait and landscape; no unnecessary horizontal scrolling at 100%; 200% Safari page zoom in EN and FR on both pages. Not separately verified text-only resizing. |

iPad total: **33/33 checklist confirmations**.

## Consolidated physical-device evidence

| Platform | Confirmed checks |
|---|---:|
| Mac Safari / VoiceOver | 40/40 |
| Android / TalkBack | 26/26 |
| Windows Edge / Narrator | 40/40 |
| iPhone Safari / VoiceOver (private HTTPS) | 33/33 |
| iPad Safari / VoiceOver (private HTTPS) | 33/33 |
| Total | **172/172** |

All five planned physical platform checklists are now reported complete. Earlier device outcomes are carried forward, not newly executed. These counts are human-reported checklist confirmations, not unique accessibility requirements, independent audit results, universal compatibility, or formal WCAG conformance.

## Remaining gates and closeout

- Collect device model and OS/browser/assistive technology versions where available; do not request serial numbers or other unique device identifiers.
- English/French editorial corrections E-FR-01–04, independent accessibility review, separate text-only resizing where supported, Android text enlargement, complete print visual acceptance and file-picker language nuances remain OPEN.
- Retest affected workflows after editorial or application changes. Preserve the exact tested candidate and earlier draft review chain.
- Private HTTPS QA results are documented in PR #10; no new independent hosting verification or production security assurance is claimed by this iPad checkpoint. Staging lifecycle/closeout and residual security/privacy verification remain OPEN. Maintain private authentication or close the route until needed; retire the temporary files and credentials after acceptance.
- No real evidence, website/network scanning, telemetry or system remediation was authorized. Public deployment, formal WCAG certification, native scanning authorization, Windows public MSIX release/publisher/dependency/licensing review and merge approvals remain HOLD.
