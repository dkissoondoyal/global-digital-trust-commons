# GDTC Email Guardian v0.3.0 — technical overview

Status checkpoint: 8 December 2026. Maintainer reports Google branding verification and Marketplace submission. Marketplace approval and OAuth scope verification remain unconfirmed. This document is not a release announcement.

## Purpose
A bilingual English/French Gmail add-on supporting email-security awareness and data-protection decisions. It presents advisory indicators, not a determination that a message is safe or malicious.

## Reported workflow
Open a message, open the add-on, select the analysis action, and review observations and recommended actions. Synthetic examples demonstrated urgency/payment requests and requests for identity and banking information. Reported SPF, DKIM and DMARC results must not be treated as independently verified; unavailable evidence is inconclusive.

## Trust boundaries
The reported design uses Gmail contextual access and Apps Script. The interface states that message content is not sent to external AI or GDTC servers. These statements require source and data-flow verification before being asserted as audited properties. Google infrastructure is a separate processing boundary. No claim of independent security certification is made.

## Release evidence gate
Obtain the exact submitted appsscript.json, Code.gs and Engine.gs; compare to the versioned deployment; inspect permissions, network calls, logs, storage, error paths and dependencies; record source hashes and test results. Do not publish secrets, tokens, personal email content or deployment credentials. Confirm license and version provenance before publishing source. Preserve the submitted deployment.

## Support
https://igf-mu.org/gdtc-email-guardian/
https://igf-mu.org/gdtc-email-guardian-privacy/
https://igf-mu.org/gdtc-email-guardian-terms/

Support: dave@igf-mu.org. Report issues privately using fictional examples, version, language and reproduction steps. Do not send credentials or real messages.
