# GDTC-EG-DOC-04 — Active source validation addendum
8 December 2026. Maintainer-supplied archive GDTC_Email_Guardian_v0.3 ACTIVE.zip. CRC check passed. macOS metadata excluded. Original application bytes unchanged.

## SHA-256 baseline
| File | Bytes | SHA-256 |
|---|---:|---|
| Code.gs | 12537 | e1bf535d99ed9538902182e1759dad14afc5a426d8f671779f44c7497e07c746 |
| Engine.gs | 5784 | 5f870b4eed879185a95d3b1ef027117c0b27958f1441e1ab0a858049609db973 |
| appsscript.json | 585 | dff7d8640bb6168259b31dd15c84a27edc04ef2af80b4027347e581f03493c0e |

## Manifest
V8; Indian/Mauritius; exceptionLogging NONE; contextual trigger onMessageOpen. Exactly two declared scopes: https://www.googleapis.com/auth/gmail.addons.execute and https://www.googleapis.com/auth/gmail.addons.current.message.action. No broad mailbox, sending, Drive or external-request scope declared. Manifest uses a Google-hosted generic security icon; reconcile with submitted branding without modifying current deployment. Platform logging and exact Cloud/Marketplace scope equivalence remain unverified.

## Source review
User-triggered contextual token and selected message ID; five fields read (From, Reply-To, Subject, Authentication-Results, plain body). Fixed bilingual card text and deterministic heuristics. No explicit external fetch, persistent storage, message mutation, attachment access or URL navigation observed. Analysis limits applied after retrieval. Header provenance not established. No independent audit.

## Fresh local tests
Node v22.16.0; direct require of extracted Engine.gs. All 15 assertions passed: benign meeting (zero warnings/advisories); urgent payment EN and FR (urgentRequest); sensitive document/bank requests EN and FR (two advisories each); absent authentication (three unknown); three reported passes; conflicting SPF pass/fail (warning); Reply-To mismatch; body 100001, subject 2001, header 16001 (limited flag each); documentation IP URL (linkPattern); account suspension pressure (accountPressure); minimal input with sender baseline (version 0.3.0). These are newly executed synthetic engine checks, not Gmail integration tests or detection accuracy measurements.

## Remaining evidence
Archive is maintainer-designated active source; independent equivalence to Google's immutable submitted deployment is not established. Compare exact versioned export hashes and redacted OAuth/Marketplace configuration, including any additional identity scopes. Confirm review status, runtime isolation, revoked consent, accessibility, platform logging and privacy-policy alignment. No production change, source publication or release performed. This addendum supersedes the missing-manifest and missing-fresh-test gaps in the preliminary source review.
