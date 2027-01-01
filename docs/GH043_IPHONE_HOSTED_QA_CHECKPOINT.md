# GH04.3I / GH04.4 — Physical iPhone and private HTTPS QA checkpoint

1 January 2027 (Mauritius) | Documentation only | Release HOLD

## Scope and evidence provenance

Follow-on to [Windows human acceptance](GH043_WINDOWS_HUMAN_ACCEPTANCE_CHECKPOINT.md), draft PR #8. Candidate remains GH04.2 draft PR #5, commit `28c597969e6d9645cd33db05ede83c6ad77ed217`; no application source, workflow, build or release changes are proposed. The maintainer supplied screenshots and explicitly confirmed each checklist below. The exact iPhone model, iOS/Safari version and VoiceOver configuration have not been recorded. These are human-reported acceptance observations, not independent lab measurements or WCAG certification.

The initial iOS Files preview displayed HTML but did not execute the prototype scripts: the observation selector was empty and changing the native language selection did not translate the page. Mark this local preview route **BLOCKED**, not an application failure, and do not count it. After the maintainer approved a scoped, access-controlled HTTPS QA environment, actual Safari displayed the populated observation selector, English HSTS status, French title/warning/status and retained HSTS selection. This initial screenshot evidence (I.1) is excluded from the counts. Screenshots, private staging hostname, credentials, server paths, IPs, account details and raw logs are deliberately excluded from this public repository.

## Physical iPhone Safari / VoiceOver

| Stage | Maintainer-reported result | Scope |
|---|---:|---|
| I.2 | 7/7 | Guidance for HSTS, DMARC and administrator MFA in EN and FR; language switch and warning. |
| I.3 | 7/7 | VoiceOver heading, warning, language and observation selectors, button activation, new status/results, French navigation/readability. No separate pronunciation measurement. |
| I.4 | 7/7 | Integrated heading/warning, initial empty results, sample load, three observations, VoiceOver result status and card navigation, FR retention, accessible local file picker. |
| I.5 | 5/5 | Synthetic valid report (three cards, unverified provenance), invalid schema, empty findings, long source, oversized file. Recovery was requested but not separately evidenced. |
| I.6 | 7/7 | Portrait and landscape on both pages, normal-width horizontal reflow, 200% Safari page zoom in both languages on both pages. Not separate text-only enlargement. |

iPhone total: **33/33 checklist confirmations**.

## Consolidated physical-device count

| Platform | Reported checks |
|---|---:|
| Mac Safari / VoiceOver | 40/40 |
| Android / TalkBack | 26/26 |
| Windows Edge / Narrator | 40/40 |
| iPhone Safari / VoiceOver (private HTTPS) | 33/33 |
| Total | 139/139 |

Counts are checklist confirmations, not unique accessibility requirements, full platform coverage, or independent conformance certification. Prior results are carried forward from PR #8, not retested here.

## GH04.4 — Hosted QA evidence (redacted)

Private test directory only; no production files changed in this work. A preliminary manual Basic Auth configuration returned an unexpected 404 for the anonymous challenge and then a 500 for authenticated access; safety rollback to denial was observed. The precise server-side cause was not established. The host's managed directory-authentication facility and scoped error handling were subsequently used successfully, without weakening the earlier password-file permissions.

| Check | Maintainer-reported result |
|---|---|
| HTTPS certificate verification from curl | SSL verification result 0; successful HTTPS responses. This validates the observed client-facing TLS path, not independent CDN-to-origin TLS policy. |
| Anonymous HTTPS | 401 with Basic Auth challenge |
| Plain HTTP | 403; no login challenge observed |
| Correct credentials | 200; probe content matched |
| Incorrect test password | 401 |
| Tested alternate www hostname | 403 |
| Cache controls | private, no-store, max-age=0; CDN response DYNAMIC; same probe URL returned 401 after authenticated 200. |
| Additional observed headers | X-Robots-Tag noindex/nofollow/noarchive; nosniff; no-referrer; frame denial. Directory listing disabled in configuration, not separately tested by directory request. |
| Candidate deployment | Downloaded exact pinned GitHub files to non-web staging; SHA-256 checks passed before installation and again on authenticated HTTPS downloads. |
| Per-page response CSP | Both exact candidate script/style hash policies observed, with default-src/connect-src/object-src/base-uri/form-action/frame-src restrictions and frame-ancestors none. |
| Anonymous requests to both hosted HTML files | 401 each, after authenticated downloads. |

Candidate file fingerprints (verified from GitHub blobs and maintainer's reported hosted output):

| File | SHA-256 |
|---|---|
| prototype/remediation/index.html | `ab301652f4407ee2084186c0d0c7503b4e351789d94f4bd5b3b06a7c48188353` |
| prototype/remediation/integrated.html | `756963f5028966b44fe78e46f11483a6169df37569b97054ddc46d05d14363d6` |

Observed controls qualify the tested private QA route for these synthetic workflows only. No site/network scanning, personal data, real evidence, telemetry or automated remediation was authorized. No public release or GitHub Pages activation is authorized. Host-wide security, all aliases, independent CDN/origin TLS configuration, logging/privacy, directory listing denial, and teardown/revocation are not certified by these results. Keep the staging route restricted; close or retire it after QA is finished.

## Remaining gates

- Physical iPad: NOT_RUN. Obtain device and OS/browser/AT versions where possible for all reported platforms.
- Independent accessibility review, separate text-only resize where supported, Android text enlargement, complete print visual acceptance, and platform file-picker nuances remain OPEN.
- EN/FR editorial corrections E-FR-01–04 remain OPEN. Retest affected areas after any modifications.
- Hosted QA lifecycle/cleanup and residual security/privacy verification remain OPEN; retain only necessary redacted evidence.
- Full WCAG conformance, public deployment, native scanning authorization, Windows public MSIX release, publisher/dependency/licensing review and merge approvals remain HOLD.

This checkpoint does not supersede earlier draft reviews or authorize any new release.
