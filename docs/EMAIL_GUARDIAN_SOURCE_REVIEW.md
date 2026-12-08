# GDTC-EG-DOC-04 — Source, OAuth and deployment verification
8 December 2026 | Partial completion; recovered candidate source reviewed, deployment identity unverified.

## Evidence
Full recovered Code.gs and Engine.gs reviewed from project library. READINESS.md reviewed as historical maintainer evidence. Exact manifest and versioned deployment export not recovered. Multiple Code.gs copies exist; reviewed copy not established as authoritative. No byte hashes or new regression execution claimed.

## Static observations
Code.gs onMessageOpen renders a card; analyzeCurrent checks contextual accessToken and messageId, sets current-message token and retrieves selected message by ID. Reads From, Reply-To, Subject, Authentication-Results and plain body. Errors are caught and generic message displayed. No explicit outbound fetch, persistence, logging, email mutation, attachment read or link navigation observed in the two files. Card text is generated from fixed translations, finding identifiers and counts rather than raw email text. Engine.gs uses deterministic regular expressions and fixed findings; no external AI call observed. Both files declare GPL-2.0-or-later.

Engine limits body to 100000 characters, subject 2000 and auth header 16000 after retrieval; limited flag rendered in card. This is an analysis limit, not a retrieval limit. Authentication header claims are untrusted; conflicting values and absent values are handled conservatively, but header provenance is not established. URL checks cover selected visible HTTP(S) patterns only; no destination validation. Keyword co-occurrence can misclassify legitimate messages and miss threats. French and English strings present; accessibility and parity require runtime tests. Language switch resets result; language persistence across messages not established. Generic catch avoids explicit content logging but platform logs remain unverified.

## OAuth reconciliation
Historical READINESS.md reports gmail.addons.execute and gmail.addons.current.message.action. Actual manifest and Marketplace/OAuth configurations must be compared; do not assume these are the complete scope set. Record exact URI, justification, API use and verification status for each scope. No OAuth approval claimed.

## Test evidence
Historical READINESS.md reports 15/15 local regression scenarios and four live fictional examples (001,003,004,005). Not independently rerun or screenshot-verified in this review. Formal V01–V14 protocol remains pending actual evidence.

## Remaining gate
Obtain read-only export of exact submitted version, manifest, Code.gs, Engine.gs and any additional files/dependencies. Record version identifier and SHA-256 of original bytes privately; compare candidate and deployment. Obtain redacted OAuth and Marketplace scope configuration evidence. Review runtime logs/storage and contextual isolation using authorised fictional fixtures. Do not redeploy or change permissions. Keep credentials and deployment secrets out of public repository.

## Decision
Static candidate review completed; full source/OAuth/deployment verification remains blocked on authoritative export and configuration evidence. No security certification or release approval. No source or production changes made.
