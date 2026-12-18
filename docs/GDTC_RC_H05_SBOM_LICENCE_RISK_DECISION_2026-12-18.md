# E21 — RC-H05E/F SBOM, licence and residual risk decision
Date: 18 December 2026. Evidence class M: maintainer terminal outputs and explicit approval in conversation ("Approved and please document. Thank you"). Scope: GDTC Mac Companion 0.4.4-rc1 arm64 internal candidate only.

## Evidence
- RC-H05E-01/02: 394 packaged file fingerprints, 53/53 native files uniquely classified, 10 named runtime components, 404 CycloneDX component records (excluding metadata application). Known dependency graph partial. Local evidence: RC-H05-consolidated-sbom.HAX1Ml0M and RC-H05-reconciled-sbom.4QbV6ZoS.
- RC-H05E-03: 86 licence-related documents (14 native, 72 build environment), 88 evidence files including reports; RC-H05-consolidated-notices.pENNn7g7. Name-based embedded module search is not proof of absence of vendored code.
- RC-H05E-04/05: seven PyInstaller loader/bootstrap/hook modules reviewed; GPL bootloader exception and Apache-2.0 hooks distinguished. XZ upstream COPYING confirms liblzma 0BSD. OpenSSL AUTHORS and LICENSE fingerprints verified. Cross-reference extraction parsed 410 records but omitted reverse imported-by relationships; static imports do not establish execution.
- RC-H05E-06: release notice candidate 17/17 hashes verified, 16 licence/attribution files plus notice; RC-H05-release-notices.Fn0LDf8Q. Final attribution completeness and redistribution compliance remain open.
- RC-H05F-01: CycloneDX 1.6 schema validation PASS, 404 records, zero errors; five evidence files verified; RC-H05-schema-validation.stQz7AlD. jsonschema 4.26.0 installed in temporary separate environment. Structural validation is not SBOM completeness or security certification. Local evidence directories are references, not uploaded artifacts.

## RC-H05F-02 — maintainer-approved conditional internal acceptance
Both CVE-2026-147483 (http.client.HTTPResponse.begin) and CVE-2026-19552 (ssl.get_server_certificate) remain unresolved residual risks in CPython 3.14.11. Affected modules are packaged; earlier static review found no direct targeted calls among 673 application call sites. Indirect reachability has not been conclusively excluded. Neither vulnerability is patched or classified NOT_AFFECTED.
Decision: retain Python 3.14.11 provisionally for internal candidate only. Monitor upstream security releases; require targeted runtime verification before external distribution; reassess both issues before approving nine-volunteer deployment; rebuild and requalify if a necessary patch becomes available. This is not independent risk certification or permission to sign, notarize or distribute.

## Remaining gates
Final redistribution compliance and dependency completeness review; living technical runbook update; final release freeze and regression; explicit signing authorization, Developer ID signing, notarization, Gatekeeper, packaged runtime and independent clean Mac qualification; protected downloads and bilingual instructions; controlled volunteer distribution. External distribution and formal research HOLD. P02/P09 advanced, not closed. No production changes or main merge. Earlier E01–E20 evidence and limitations remain intact.
