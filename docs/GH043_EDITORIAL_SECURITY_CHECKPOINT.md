# GH04.3 — Editorial and pre-publication review checkpoint
30 December 2026 | GH04.2 source head 28c597969e6d9645cd33db05ede83c6ad77ed217 | HOLD

## Verified automated baseline
GH04.2 matrix: https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/52708738919 — three engines, six tests, 36 automated accessibility audit states; zero detected violations of the selected rules. Not a physical device, screen-reader, human or full WCAG conformance test. Other runs: 52708738596, 52708738608, 52708738577, 52708733414 passed. Do not convert this evidence to a manual PASS.

## EN/FR editorial review (source text, not spoken delivery)
The two pages contain equivalent experimental-only scope, no scan/upload/remediation, no audit, source provenance and human approval. All three knowledge topics and all three imported header controls have content in both languages. Labels, counts and error states are localized. English URLs are valid reference identifiers; translations do not imply translated external pages.

Open editorial findings for a narrowly scoped next correction after human observations:
- E-FR-01: HSTS standalone guidance EN explicitly includes checking navigation and redirections after controlled deployment; FR only says to test in a controlled environment. Restore the explicit checks and rollback nuance in French.
- E-FR-02: DMARC EN explicitly says validation of legitimate mail flows before tightening and aggregate review over time; FR abbreviates both. Expand French to retain these safeguards.
- E-FR-03: Integrated import instructions EN explicitly identify the GDTC offline HTTP header assessor; FR refers only to the local JSON from the GDTC tool. Specify offline HTTP header assessor in French.
- E-FR-04: Some English/French terminology differs (e.g. observation/assessment and evidence/preuves). Have a bilingual human reviewer confirm readability and plain-language consistency; do not assume machine comparison establishes equivalence.

No application changes in this documentation/fixture stage. Preserve exact source bytes for human observations. Findings remain open, not editorial acceptance.

## Source-only security review and gates
Observed in the pinned local HTML: exact SHA-256 script/style meta policies, no external runtime assets, local JSON size limit 64 KiB, validation of schema/control/status/evidence type, source length and duplicate control rejection; rendering uses textContent rather than HTML injection. Source label is user supplied, never independent proof. Reference links are user initiated; no live scan, credential use, report upload or automatic remediation. Automated browser tests previously found no HTTP(S) request attempts or page errors in tested states. These observations are not a penetration test.

Open before publication:
1. Establish approved staging host/path and explicit consent for hosted review; no GitHub Pages enablement or WordPress change here.
2. Validate HTTPS, response content types, **HTTP** CSP including frame-ancestors (not supported in a meta policy), Referrer-Policy, nosniff, and appropriate cache policy using only authorized staging targets. Match inline hashes to exact deployed bytes; don't loosen CSP for test tools. Determine framing requirements before configuring.
3. Confirm anonymous access policy, privacy notice, data minimization, no third-party scripts or telemetry, test evidence not disclosed, version/license attribution and rollback. No user records in this kit.
4. Independent human review of keyboard, actual VoiceOver/TalkBack, physical Safari/Chrome, zoom/print and EN/FR parity. Resolve failures and repeat relevant tests on final candidate.
5. Governance approval and release decision; Windows MSIX and native execution remain separately on HOLD.

References: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors ; https://www.w3.org/WAI/test-evaluate/preliminary/ .

## Status
Manual observations: NOT_RUN. Editorial findings: OPEN. Hosted security: NOT_RUN. Merge, deployment, GitHub Pages, Store submission and Windows release: HOLD. This checkpoint cannot authorize any production action.
