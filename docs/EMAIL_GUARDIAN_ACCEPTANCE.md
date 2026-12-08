# Email Guardian v0.3.0 — acceptance evidence register

8 December 2026. Preliminary register; screenshots and source have not been independently re-inspected in this documentation run.

| Check | Evidence status |
|---|---|
| English urgency/payment synthetic example | Previously reported functional demonstration |
| French identity/banking synthetic example | Previously reported functional demonstration |
| Unknown SPF/DKIM/DMARC presented as inconclusive | Previously reported interface behaviour |
| Google branding verification | Maintainer reported verified |
| Marketplace submission | Maintainer reported submitted |
| Marketplace approval / OAuth scope approval | Pending confirmation |
| Exact manifest and deployed source match | Not verified |
| No external message transmission, logging or persistent storage | Requires code and runtime review |
| Error handling, empty messages, multilingual edge cases | Tests pending |
| Accessibility and independent security review | Pending |

## Acceptance procedure
Use only authorised accounts and fictional messages. Record version, language, fixture ID, expected result, observed result and evidence reference. Test benign messages, urgent payment requests, sensitive-data requests, absent authentication headers, malformed input, language switching and permission denial. Inspect network and storage behaviour within authorised test boundaries. Do not open suspicious links or attachments. Record false positives and false negatives; do not claim detection accuracy without a defined corpus and measured results.

Release gate: resolve material privacy/security defects, confirm version-matched source and exact scopes, verify public support pages, obtain Google approval and maintainer release authorisation. No production changes are authorised by this register.
