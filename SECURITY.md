# Security policy — experimental software

GDTC/ADTC v0.1 is a **synthetic-data demonstration**, not an independently audited security product. No live scans or integrations are implemented. Do not use it for actual risk decisions, compliance attestations, live organisational security evaluations, or processing secrets.

## Product boundaries — 30 December 2026

Public v0.1.0 source remains synthetic-only. The [product status checkpoint](docs/PRODUCT_STATUS_2026-12-30.md) distinguishes the separate Gmail add-on and controlled desktop QA from this repository's software.

- **Email Guardian:** The Google Workspace Marketplace listing is publicly accessible. Review its product-specific permissions and privacy/support information. Guidance on selected email indicators is not an independent security verdict.
- **macOS:** Maintainer-reported signed/notarized arm64 private QA candidate; not a public distribution or independently audited release.
- **Windows:** Maintainer-reported private QA and packaging observations; release remains on HOLD. A private test signature is not publicly trusted publisher signing. Runtime compatibility, redistribution, publisher verification and final certification remain open.

Pilot safety expectations:
- External volunteer evaluation is browser-only with fictional data; no active scanning. Separately authorised internal QA is limited to the approved localhost scope; no third-party, public-IP, organisational or production scanning.
- Any separately authorised internal diagnostic requires pairing and explicit native confirmation for each run; browser pairing alone must not trigger a scan. Sharing aggregate evidence requires a separate decision.
- Never advise testers to disable operating-system security protections to run unsigned applications.
- Keep private credentials, pairing codes, raw Nmap XML, personal IP addresses, volunteer contact information and unredacted reports out of public issues/commits.
- A public copy of a downloaded file or signature is **not** proof of security; independently verify access controls and software supply chain.
- Review localhost bind/origin restrictions, pairing, CSRF, consent bypasses, scan parameter validation, download gating, data handling and denial cases before wider release.

See [internal acceptance checkpoint](docs/INTERNAL_ACCEPTANCE_2026-11-10.md) and [expanded preliminary threat model](docs/THREAT_MODEL.md). Report sensitive bugs privately, not in GitHub issues.

## Reporting security issues

Please **do not disclose exploit details, secrets or private data in public GitHub issues**. Use GitHub's **Private vulnerability reporting** feature once enabled for the repository. If unavailable, contact the repository maintainer through an established private channel; do not post sensitive exploit details publicly. We will publish a remediation note if appropriate after validation.

## Public-versus-private boundary

- Public GitHub repository: application source, synthetic demo, non-sensitive documentation and tests.
- Password-protected WordPress demonstration: access-controlled copy of the **same synthetic-only** prototype; WordPress controls the gate, not the demo itself.
- Private operations: contact lists, organisational consent records, individual pilot reports and credentials **must not** be committed to this repository.
- WordPress page passwords are **shared-secret access controls**, not user-specific logins. They are inadequate for storing real security assessments or authenticating multiple users with independent accountability.

## Known limitations

The app runs inline JavaScript and uses a CSP permitting inline scripts inside the sandboxed example; this is a demonstration architecture, not a hardened production application. The hosting WordPress site may load third-party analytics outside the isolated iframe. The synthetic demo contains no `fetch`, XHR or outbound integration and is designed to operate offline. This repository has not had an independent security audit, and statements about privacy are limited to this code and its stated environment. Review the [threat model](docs/THREAT_MODEL.md).

## Supported versions

This repository's public source release remains `0.1.0`; no supported production version of this demo is offered. Separate products are not covered by this source-release label. Issues affecting v0.1 may be fixed in subsequent experimental releases.