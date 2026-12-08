# GDTC-GITHUB-06 — Independent technical and security review package
Version 1.0 | 8 December 2026 | Proposed reviewer charter; not an audit result or permission to test live systems.

## 1. Purpose and independence
Assess reproducibility, privacy, security, accessibility and accuracy of claims. Reviewer should disclose financial, organisational, development and personal conflicts, relevant expertise and limitations. Maintainer provides evidence but does not determine reviewer conclusions. AI-assisted development and documentation must be disclosed. Reviewer may decline or stop. No endorsement, payment or certification implied.

## 2. Scope and authorisation
A: Public ADTC v0.1 source at commit 2ae2438d25fb57bc033db355b153609a4080ff95; offline synthetic demonstration and local tests only. B: historical WordPress plugin in isolated disposable local environment only, with separately agreed setup. C: newer private portal and desktop candidates require separate written authorisation, exact source/build inventory and isolated internal QA environment; external volunteers remain browser-only. D: Email Guardian v0.3.0 maintainer-designated archive, source review and synthetic engine tests; Gmail integration only with separately authorised test deployment/account and fictional messages. No production testing, real mail, real credentials, external scanning, third-party systems, live portal probing, or bypassing OS security. Stop on unexpected data or scope uncertainty. This document does not grant access to private components.

## 3. Evidence supplied
Read [security policy](../SECURITY.md), [threat model](THREAT_MODEL.md), [reproducibility audit](TECHNICAL_REPRODUCIBILITY_AUDIT_2026-12.md), [active source validation](EMAIL_GUARDIAN_ACTIVE_SOURCE_VALIDATION.md), [research protocol](NGO_RESEARCH_EVALUATION_FRAMEWORK_EN_FR.md). Public baseline has recorded successful CI and matching demo sources; no independent reproduction yet. Email Guardian report records 15 synthetic assertions, two declared scopes and archive hashes; deployment equivalence pending. Private desktop QA reported, not independently verified. Threat model historical shared-password section differs from current individual registration; external testing is browser-only.

## 4. Reviewer procedure
Record scope, authorisation, commit/archive hashes, OS/browser/tool versions, date and reviewer conflict declaration. For A clone public repository, detach at pinned commit, run node --test tests/demo.test.mjs, python3 scripts/check_source_sync.py, php -l wordpress/adtc-secure-pilot/adtc-secure-pilot.php. Expect six behavioural tests, source parity and successful lint. Record exit codes and redacted output; independently inspect offline browser behavior, bilingual labels, export and reset. Review dependencies, licence notices, CI permissions and action pinning. Do not treat CI as independent assurance.

## 5. Acceptance matrix
ID | Scope | Expected control / evidence
---|---|---
A01 | Public | Exact commit and source parity independently reproduced
A02 | Public | Six tests and PHP lint pass; actual environment recorded
A03 | Public | No unintended network transmission in isolated browser observation; document limitations
A04 | Public | Fictional labels rendered safely; exports retain limitations; no real security verdict
A05 | Public | Keyboard access, focus, language, contrast, screen reader and understandable EN/FR warnings
A06 | Public | Dependency/licence inventory and CI supply-chain review
B01 | Local historical plugin | Unauthorised or unpublished access denied; cache and sandbox behavior verified locally
C01 | Private, separately authorised | Individual approval, expiry, recovery, revocation and download access controls validated in isolated environment
C02 | Private, separately authorised | Local service origin/bind, pairing lifecycle and explicit consent controls reviewed; no scope expansion
C03 | Private, separately authorised | Version-matched build, signing, integrity, clean-machine tests, redaction and local data handling
D01 | Email Guardian | Archive hashes, manifest, source and exact versioned deployment reconciled; Cloud/Marketplace scopes compared
D02 | Email Guardian | Synthetic engine tests reproduced; authentication unknown/conflict and false reassurance assessed
D03 | Email Guardian | Contextual message boundary, consent revocation, data minimisation, logging and privacy notice checked in authorised fictional test environment
D04 | Email Guardian | EN/FR accessibility, limitations, error handling and no unintended external transmission assessed
R01 | Research | Consent, lawful basis, storage, withdrawal and anonymisation reviewed before collection

For each record PASS / FAIL / NOT TESTED / NOT APPLICABLE, evidence ID, environment, limitation and reviewer. A pass requires observed evidence; not tested is never a pass. Separate source, runtime and deployment findings. No private access assumed.

## 6. Private reporting and triage
Use established private maintainer channel dave@igf-mu.org or GitHub private vulnerability reporting if enabled (not verified). Initial message should contain only non-sensitive summary and request for secure transfer; never send credentials, real messages, personal data or raw exploit evidence in ordinary email or public issues. Stop if unexpected sensitive data appears; minimise retention and notify privately. Coordinate disclosure and remediation; no promise of legal safe harbour or confidentiality beyond agreed arrangements.
Proposed service targets, subject to maintainer capacity: acknowledge within 3 business days; initial triage within 7 business days; urgent credible risk prioritised immediately. Severity critical/high/medium/low/informational based on impact, likelihood, exposure and uncertainty; record rationale, not automatic score. Critical/high unresolved issues block affected release. Other findings require documented disposition, owner and retest or explicit risk acceptance. No automatic release after review.

## 7. Private finding and remediation template
Finding ID; date; reviewer; component/version; scope authorisation; concise description; affected control; impact and likelihood; severity rationale; redacted evidence reference; reproduction conditions (private only); proposed mitigation; owner; target date; status (new/triaged/fix proposed/fixed/retest pending/closed/risk accepted); fix commit; independent retest evidence; residual risk; disclosure decision. Keep detailed register restricted. Public summary only after review and redaction.

## 8. Final independent report template
Reviewer and independence declaration; dates; scope and exclusions; exact versions and hashes; methods and environment; test matrix results with denominators; findings by severity; limitations and untested areas; remediation/retest status; residual risks; recommendation (ready for specified limited use / conditional / not ready / insufficient evidence); reviewer sign-off and maintainer response separately. No blanket certification or endorsement. Public summary requires reviewer agreement and privacy review.

## 9. Draft reviewer invitation (not sent)
Subject: Invitation to independently review the GDTC open-source prototype
Dear colleague, IGF Mauritius invites expressions of interest in an independent technical review of GDTC's public synthetic-data demonstration. We seek candid, evidence-based feedback on reproducibility, privacy, security and accessibility, including negative findings. The initial scope is offline public source only; any private component requires separate written agreement. No live systems or real participant data are in scope. Please indicate relevant expertise, availability, conflicts and any resource requirements. Participation is voluntary and does not imply endorsement. We will agree scope and secure reporting arrangements before work begins. Dave Kissoondoyal, President, IGF Mauritius.

## 10. Release gates and next steps
Agree reviewer and scope; freeze evidence; confirm secure reporting; reproduce public baseline; review findings; remediate and independently retest; record limitations and obtain separate maintainer release authorisation. Private builds additionally require version-matched source/build instructions, signing/distribution and clean-machine evidence. Email Guardian additionally requires exact deployment/scope reconciliation and applicable Google approval. Research activation remains separately gated. No reviewer appointed or contacted, no independent audit performed, no production changes, no financial commitment, no main merge. Proposed timelines and severity gates require maintainer confirmation before adoption.
