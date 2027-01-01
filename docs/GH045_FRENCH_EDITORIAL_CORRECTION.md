# GH04.5 — French editorial correction candidate

1 January 2027 | Draft | Release HOLD

Base: GH04.3L draft PR #11; physical checklist baseline **172/172**, tied to earlier candidate `28c597969e6d9645cd33db05ede83c6ad77ed217`. Do not transfer physical PASS to this changed candidate automatically.

| Finding | Candidate correction | Acceptance |
|---|---|---|
| E-FR-01 | Restore HSTS subdomain and rollback nuance; controlled deployment and explicit navigation/redirect verification in French. | Implemented; regression and human review pending. |
| E-FR-02 | Explicitly validate legitimate email flows before tightening DMARC; review aggregate reports over time. | Implemented; regression and human review pending. |
| E-FR-03 | Specify offline HTTP header assessor and browser session in French import instructions. | Implemented; regression and human review pending. |
| E-FR-04 | Bilingual terminology and plain-language equivalence. | OPEN — independent bilingual human review required. |

No runtime logic, English text, CSS, schema, safety scope, external links or dependencies changed. Only the listed French strings, matching inline script hashes in meta CSP, and browser test assertions were updated. Local script and test syntax and inline script/style hash matching passed; automated browser CI and human regression outcomes not yet established.

SHA-256 for candidate HTML:
- index.html: `cf832d19303f0c610b241ae1b8fe12ec61aa2c92c25c79b4d798c45e8ffa4fc5`
- integrated.html: `982a3541a220feb065681c43b54199767fd87a444673fb8318fd52a63f90ac78`

New inline script CSP SHA-256 (base64):
- index.html: `ifdr/4iO5L980GGhiwccFsoXl/m2jHW3s2ZRZEqTSd0=`
- integrated.html: `e+wbhAzgiPK/Bx30aHxcjoTmR/Fcs70LJiCy5m8R0O8=`

Do not overwrite the hosted previous baseline before a separate, scoped approval and successful CI. If hosting this candidate for retest, update the corresponding HTTP CSP script hashes simultaneously with verified HTML bytes; preserve authentication, no-store, other controls and rollback. No live scanning, sensitive data or public release.

Next: automated three-engine browser regression; bilingual review covering HSTS, DMARC and integrated instructions; focused affected-area physical reflow/zoom and VoiceOver/TalkBack/Narrator checks, including the longer French strings. Complete outstanding print/text-only resizing, independent review and private QA closeout. Preserve earlier evidence and all release holds.
