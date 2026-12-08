# GDTC-GITHUB-05 — Technical reproducibility and open-source readiness audit
8 December 2026 | Documentation-only review | Public v0.1.0

## Evidence
Main commit 2ae2438d25fb57bc033db355b153609a4080ff95. Retrieved README, SECURITY, ROADMAP, LICENSE, demo/index.html, docs/index.html, wordpress/adtc-secure-pilot/adtc-secure-pilot.php, tests/demo.test.mjs and scripts/check_source_sync.py. Reads used main; commit resolved during review, not an atomic checkout.
Both HTML files share Git blob db2679a6027a25a47a0a2204f9f3dbce3d947163. Fresh comparison of retrieved text confirmed trimmed standalone and Pages equality and trimmed embedded PHP heredoc equality. Plugin blob 03ebaf6c8ff6540a5cdb07dae9b302a843a66e9e. Four static checks passed: password-required call, published-page gate, nonempty password gate and sandbox attribute. No fetch/XMLHttpRequest/WebSocket call patterns or HTTP(S) src/href attributes found by limited regex checks; not exhaustive network analysis or runtime proof.

## CI evidence
GitHub returned two successful push runs for main commit: 48072921368 and 47990018462. [Run 48072921368](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/48072921368), job 147500244397: checkout, Node setup, Python setup, source parity/password gate, JavaScript behaviour tests and PHP syntax steps all successful. No new workflow triggered; raw logs not reviewed. Six test definitions cover default six findings, French parity, extra missing control, zero findings with disclaimer, reset and JSON synthetic/no-network flags. DOM harness is not a real browser test.

## Reproduction instructions
On a clean machine with Git, modern browser, Node 20+, Python 3.10+, PHP 7.4+ (documented minimums; use supported versions):
    git clone https://github.com/dkissoondoyal/global-digital-trust-commons.git
    cd global-digital-trust-commons
    git checkout --detach 2ae2438d25fb57bc033db355b153609a4080ff95
    node --test tests/demo.test.mjs
    python3 scripts/check_source_sync.py
    php -l wordpress/adtc-secure-pilot/adtc-secure-pilot.php
Expected six passing tests, parity PASS and no PHP syntax errors. Open demo/index.html offline; generate default six observations, switch FR/EN, export fictional JSON. Record OS/browser/tool versions, commit, exit codes and redacted outputs. Do not deploy WordPress or use real data for this reproduction. No third-party Node packages required by inspected harness. Full dependency inventory and workflow action pinning review outstanding.

## Readiness gaps
- Public Pages deployment and tagged release assets not verified; no binary integrity claim.
- README historical shared-password instructions need explicit historical label versus current individual registration; no changes to live portal.
- GPL v2 licence text present and README declares GPL-2.0-or-later; complete third-party rights inventory pending.
- CI uses action major-version references observed in job steps; review immutable pinning and permissions before release.
- Browser accessibility, offline network observation, WordPress integration and negative-path tests pending.
- Private desktop/portal QA builds are not public v0.1; version-matched source, dependency inventory, build recipe, signed release integrity, clean-machine tests and independent review required before distribution.
- Email Guardian active archive validation documented separately; exact Google deployment equivalence and OAuth reconciliation pending. No source publication or release.
- Independent reviewer should reproduce pinned commit, record environment/results, inspect trust boundaries, report privately and verify fixes. No audit certification or measured security impact.

## Decision
Public v0.1 has verified source parity and successful recorded CI. Full clean-machine reproducibility and supply-chain/security review remain incomplete. No local test execution claimed in this review. No production changes, releases, workflow reruns or main merge. Documentation branch only.
