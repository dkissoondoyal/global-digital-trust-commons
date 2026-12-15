# GDTC internal acceptance checkpoint — 2026-12-15

Maintainer-operated test, not independent certification. Mac Companion v0.4.3b, ARM64 only, 11 MB ZIP. Maintainer terminal output reports successful Developer ID signing, notarisation, stapling, Gatekeeper and checksum verification. ZIP SHA-256: `d12c16f05afe3e3c73ffdfa39cfb69d59ccee83b50afcad42a7fc6c426ad26ae`.

## Functional evidence
Chrome automation permission enabled; portal navigation succeeded. Explicit internal tester permission granted to one authorised maintainer account only and read back. Native target-specific consent dialog observed. JSON and PDF exports reviewed: local-companion source, one loopback host, six TCP port observations (22, 80, 443, 445, 3389, 8080), all closed, scan duration two seconds. Scan UTC 16:06:28–16:06:30. No claim of general security or vulnerability absence.

Redacted re-export retained all six observations and timestamps, with public/private IP fields null and all host labels redacted. PDF likewise redacted. Original IP-bearing reports are not published. Report assertion of no raw XML upload is not independently verified by network trace.

## Open issue
JSON `port_state_summary` is empty despite six closed records. Investigate aggregation semantics before patching; expected individual-record aggregate is closed: 6. Preserve privacy and consent gates.

## Runbook continuation
1. Read-only reporting source audit; reproduce summary issue and test correction in isolation.
2. Negative tests: incorrect consent phrase, cancellation, unauthorised target, invalid pairing; verify no scan on rejection.
3. Verify network privacy with controlled trace, independent clean-machine Mac installation, Windows acceptance, architecture compatibility.
4. Verify protected package delivery and bilingual instructions, including Chrome automation and Nmap dependency.
5. Independent security/privacy review and explicit release decision before external scanner testing. Ordinary volunteer synthetic pilot remains separate.

GO: internal QA and documentation. HOLD: external desktop scanner distribution and formal research activation. No production source changes authorised by this checkpoint.
