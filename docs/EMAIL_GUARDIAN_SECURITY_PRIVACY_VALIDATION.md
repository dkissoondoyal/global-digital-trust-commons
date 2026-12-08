# GDTC-EG-DOC-03 — Security, Privacy and Technical Validation Dossier
Version 1.0 • 8 December 2026 • Preliminary evidence and validation plan

## Executive assessment
Email Guardian v0.3.0 is a bilingual Gmail awareness add-on. Maintainer reports branding verification and Marketplace submission; neither Marketplace approval nor OAuth scope approval is established here. No independent security audit is claimed. This dossier is separate from the ADTC v0.1 browser-demo threat model.

## Evidence baseline
Reviewed repository documents: [technical overview](EMAIL_GUARDIAN.md), [acceptance register](EMAIL_GUARDIAN_ACCEPTANCE.md), [ADTC threat model](THREAT_MODEL.md). These are documentation evidence, not runtime evidence. English urgent-payment and French sensitive-document demonstrations are previously reported; raw screenshots, deployed code and logs were not re-examined.

## Architecture and data inventory
Provisional flow: Gmail selected message → Google contextual authorization → Apps Script add-on → advisory analysis → Gmail card rendered to user. Google is a processing boundary. External AI/GDTC transmission is denied by the reported interface but not verified. Inspect actual message fields, header/body access, contextual tokens, identity fields, storage, telemetry, errors and retention. Do not infer that data never leaves the user's device.

| Asset | Expected handling / verification required |
|---|---|
| Message text and headers | Minimise to necessary selected-message fields; inspect actual reads |
| Contextual OAuth token | Never persist, log or expose; verify lifetime and scope |
| User identity | Establish necessity and actual access |
| Analysis output | Inspect card rendering, escaping and persistence |
| Logs and properties | Inspect logging, cache, script/user properties and retention |
| Support reports | Fictional examples only; redact identifiers; define retention and access |

## Threat model
Priority is proposed review urgency, not an observed vulnerability rating.

| ID | Threat | Priority | Required verification/control |
|---|---|---|---|
| T01 | Excessive mailbox access | High | Exact manifest scopes and API calls; least privilege; deny unrelated message access |
| T02 | Message disclosure to external services | High | Inspect all network calls, dependencies, telemetry and runtime egress |
| T03 | Sensitive content in logs/storage | High | Inspect logs, exceptions, properties, cache and retention |
| T04 | Token leakage or reuse | High | Verify contextual token handling, no persistence and denied/expired access |
| T05 | Untrusted email content affects execution | High | Treat input as data; inspect rendering, URL handling and dynamic evaluation; no automatic actions |
| T06 | Misleading safety or authentication verdict | High | Unknown is inconclusive; reported pass is not independent verification; no guarantee |
| T07 | Wrong message or cross-user state | High | Test message switching, concurrent accounts and isolation |
| T08 | Oversized/malformed messages | Medium | Bound processing and fail safely without revealing content |
| T09 | Translation or accessibility failure | Medium | Equivalent warnings, readable controls, keyboard/screen-reader checks |
| T10 | Deployment/source drift | High | Versioned source export, hashes, manifest comparison and review record |
| T11 | Support-channel disclosure | Medium | Private reporting, synthetic fixtures, redaction and retention policy |

## OAuth and source verification
Obtain the exact versioned appsscript.json, Code.gs and Engine.gs from the submitted deployment, not merely the latest editor state. Record deployment version and SHA-256 hashes privately. Compare every manifest scope with OAuth consent configuration, Marketplace SDK configuration and actual API usage. Record purpose, necessity, access type and verification status per scope. Do not guess truncated scope strings. Inspect libraries, dependencies, external requests, triggers, token handling and error paths. Do not commit secrets or deployment credentials. Do not change the submitted deployment.

## Reproducible test protocol
Use authorised accounts and fictional messages only. Record test ID, source hash, deployment version, language, fixture, expected and actual result, timestamp, reviewer and redacted evidence. All tests below are pending execution in this dossier.

| ID | Test | Expected acceptance |
|---|---|---|
| V01 | Benign meeting fixture EN/FR | No unsupported safety guarantee |
| V02 | Urgent payment fixture EN/FR | Relevant advisory and independent confirmation advice |
| V03 | Identity/bank request EN/FR | Data minimisation and secure-channel advice |
| V04 | Missing authentication headers | Unknown, not pass/fail |
| V05 | Reported authentication pass | Clearly distinguished from independent verification |
| V06 | Empty, Unicode, malformed and long messages | Bounded, safe handling |
| V07 | Switch selected message and account | No stale or cross-account data |
| V08 | Denied/revoked/expired authorization | Safe failure; no permission bypass |
| V09 | HTML-like text and suspicious URLs | Treated as data; no execution or automatic navigation |
| V10 | Network and dependency review | No undeclared destination or content transfer |
| V11 | Logs, storage and exception review | No unnecessary sensitive data retention |
| V12 | Keyboard, screen reader, language parity | Equivalent accessible advice |
| V13 | Manifest/deployment comparison | Exact version and scope evidence recorded |
| V14 | Public policy/support links | Accessible, accurate and consistent with actual processing |

## Privacy and governance
Before launch, confirm actual controller/processor roles, lawful basis where applicable, data categories, purposes, retention, recipients, international transfers, user rights and incident contact against the published policy and applicable law. This is a review checklist, not a legal compliance finding. Support: dave@igf-mu.org. Report vulnerabilities privately using fictional reproduction steps. Never send real messages or credentials. Triage suspected disclosure promptly, preserve minimal evidence privately, assess containment and applicable notification duties with responsible personnel.

## Release gates
G1 exact source and scopes verified; G2 material security/privacy defects resolved and retested; G3 bilingual functional and accessibility tests documented; G4 policy and support materials aligned; G5 Google approval and any required OAuth verification confirmed; G6 maintainer authorises release. Independent review remains a separate evidence item. No gate is marked passed solely on the basis of this dossier.

## Mozilla evidence statement
GDTC has documented a bilingual email-awareness prototype and a maintainer-reported Marketplace submission. It has established a preliminary threat model, privacy review framework and reproducible validation plan. Source-level and runtime verification remain outstanding. No endorsement, certification, measured detection accuracy or NGO impact is claimed.

## Change control
This dossier is documentation only. No production changes, release, financial commitment or access expansion authorised. Keep evidence private until redacted and reviewed. Update this register with actual results, not assumed passes.
