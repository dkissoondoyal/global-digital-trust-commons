# GH04.5 — Corrected French candidate regression and hosted QA checkpoint

1 January 2027 (Mauritius) | Documentation only | Release HOLD

## Candidate and baseline

GH04.5 editorial draft PR #12, head `15e1b5d424f844de78165d8038da42d01dba2223`. See [editorial corrections](GH045_FRENCH_EDITORIAL_CORRECTION.md). The original five-platform physical evidence (172/172, PR #11) remains pinned to `28c597969e6d9645cd33db05ede83c6ad77ed217`. Do not treat the earlier physical checklist confirmations as new-candidate runs or combine counts into a single candidate certification.

## Automated regression

GitHub Actions workflow runs for the exact PR #12 head were verified successful:

- [Three-engine browser and automated accessibility matrix](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/53167515620): Chromium, Firefox and WebKit jobs all successful, including French editorial assertions.
- [Chromium integration](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/53167515557): success.
- [v0.2 experimental verification](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/53167515646): success.
- [v0.1 checks](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/53167515548): success.

These are automated results, not independent accessibility qualification.

## Hosted QA (redacted)

Maintainer terminal output confirms installation in a separate protected QA subdirectory, source SHA-256 matches before installation and after authenticated HTTPS download, HTTP 200 for each candidate with SSL verification result 0, text/html content types, and HTTP 401 anonymous responses both before and after authorized downloads. Exact updated script/style hashes in per-page HTTP CSP matched the candidate, including frame-ancestors none. Cache-Control private/no-store/max-age=0, CDN DYNAMIC status, noindex/nofollow/noarchive, nosniff, no-referrer and frame denial were observed on both responses. Prior baseline files were not overwritten by the supplied procedure. No direct independent origin TLS, host-wide privacy controls or new subdirectory HTTP/alternate-host test is asserted. Keep both staging routes private. No credentials, private host/path, account or personal identifiers in this public documentation.

Candidate SHA-256:
- index.html: `cf832d19303f0c610b241ae1b8fe12ec61aa2c92c25c79b4d798c45e8ffa4fc5`
- integrated.html: `982a3541a220feb065681c43b54199767fd87a444673fb8318fd52a63f90ac78`

## Maintainer-confirmed focused physical regression

| Stage | Result | Evidence scope |
|---|---:|---|
| GH04.5C | 7/7 | HSTS subdomain/rollback and navigation/redirect wording; DMARC legitimate flow validation and aggregate review over time; offline HTTP header assessor and browser-session instructions; bilingual functionality. Device not explicitly reported for this stage. |
| GH04.5D | 7/7 | Mac: French HSTS/DMARC and integrated instruction readability; both pages at 200% page zoom; screen-reader announcement/navigation and control activation. Exact browser and AT versions not reported. |
| GH04.5E | 4/4 | Mac print preview: both pages in both languages, guided content and three fictional observations legible without clipping. No physical printing claimed. |
| GH04.5F | 4/4 | Mac Firefox: separate 200% text-only enlargement, both pages in both languages; readable and operable per maintainer report. |

**Corrected candidate: 22/22 human checklist confirmations.** Earlier candidate: 172/172 (separate). All checks are maintainer-confirmed, not independently observed measurements. E-FR-01–03 implemented and maintainer regression accepted; E-FR-04 independent bilingual terminology/clarity review remains OPEN.

## Remaining release gates

- Focused new-candidate physical reflow/AT regression on Windows, Android, iPhone and iPad as needed; Android text enlargement and device/browser/AT version records remain open, as do any unresolved platform file-picker language nuances.
- Independent bilingual and accessibility review; no formal WCAG compliance claim.
- Hosted lifecycle/cleanup and residual security/privacy verification. Retest new subdirectory plain HTTP and alternate hostname restrictions, then close or retire staging when no longer needed.
- Review draft chain and resolve outstanding approval gates before any merge or publication. No source/build/workflow changes in this checkpoint; no public deployment, native scanning, Windows public MSIX release or security certification authorized.
