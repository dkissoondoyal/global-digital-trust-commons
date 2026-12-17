# GDTC SP09 — Reporting accuracy internal acceptance
17 December 2026 | Maintainer evidence reviewed (M) | Scoped internal PASS; external desktop distribution HOLD.

## Correction and regression
Explicit individual port observations now contribute to the combined port-state summary alongside Nmap aggregate observations; recognised states retained, unexpected explicit states mapped to unknown. EN/FR summary labels updated. Assumes distinct aggregate and explicit observations; not full schema or duplicate validation. Fresh separate suites: desktop 242/242 (7.317s), browser 72/72 (114.581208ms), Chrome parser 24/24; total 338/338, zero reported failures. PHP 8.6.0 and production-matching 8.3.37 CLI lint passed; lint alone is not runtime validation. Four selected SP09 hashes verified; seven predeployment manifest entries verified at 16:25 MUT. Evidence stored locally under backups/SP09-report-accuracy; not whole-workspace integrity.

## Controlled deployment
Maintainer downloaded production baseline and confirmed byte equality with recovery copy; explicit approval for network-evidence.php only, cPanel overwrite reported, fresh downloaded deployed source byte-identical and PHP lint passed. Original recovery hash reverified.
- Original SHA256: af05db30d7397869393b31c3afc7e0b611c97b371d1ae1b434615dcd7e7495ad
- Candidate/deployed SHA256: db9164ec61c329995750584b10c74181f155f829c4f5cfdad054cac85a21cec8
- Desktop source SHA256 before/after scan: 897564d132401c5649843461e39ed31b03774064f2314837f03a54e5762aafce
No other production changes authorised; no rollback indicated.

## Live acceptance
English fictional screenshot and JSON/PDF reviewed: 1 host, 3 explicit ports, 2 open/1 closed; shared import 12:37:03.193 UTC. French equivalent shared import 12:40:15.639 UTC; French labels/disclaimer, raw Nmap states retained. Both exports exclude IPs by default; all host fields redacted, JSON observed/manual IP null, inclusion false, synthetic-example provenance.
Real authorised localhost development Companion scan: 13:03:41–13:03:43 UTC, 1 host, 6 explicit closed ports; browser, JSON and PDF consistent, import 13:03:43.483 UTC, local-companion provenance, all six exported hosts redacted, IP fields null, inclusion false, PDF disclaimer and clean single page. Python launch initially failed because unversioned python unavailable; explicit Homebrew Python 3.14.11 and Tk 9.1.0 verified, scan succeeded. Post-completion Command+Q diagnostic at 17:06:19 MUT: no listener on 54329, no matching Companion or Nmap processes, desktop source hash unchanged.

## Boundaries
Evidence is maintainer-provided logs/screenshots and reviewed exports, not independent execution. UI no-upload claim not independent traffic verification in this run. Closed ports do not establish device security. Active scan termination SP10, packaged regression, independent clean-machine and Windows validation, protected distribution, accessibility/release-label reconciliation and independent security review remain open. No formal research activation, external desktop distribution, main merge or new release. P02/P09 advanced, not closed.
