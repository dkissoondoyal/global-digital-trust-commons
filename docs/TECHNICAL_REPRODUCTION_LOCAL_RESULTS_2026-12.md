# GDTC-VALIDATION-02 — Local reproduction addendum
8 December 2026. Supersedes missing archive and fresh execution gaps in TECHNICAL_REPRODUCTION_VALIDATION_2026-12.md.
Maintainer supplied ZIP for commit 2ae2438d25fb57bc033db355b153609a4080ff95. ZIP CRC passed; SHA256 71a1a020eedc6250e4e80f11fdb9700c72216db93bcd805264a16035cd22aea7. Five Git blob hashes independently computed locally and matched pinned connector records:
demo/index.html and docs/index.html db2679a6027a25a47a0a2204f9f3dbce3d947163
wordpress/adtc-secure-pilot/adtc-secure-pilot.php 03ebaf6c8ff6540a5cdb07dae9b302a843a66e9e
tests/demo.test.mjs 08b3713ab753e6719c899fd2c1be6a8867e0bee9
scripts/check_source_sync.py d087b655b15fba95d6e688f9c36b0fdfac4c298b
Not a full tree verification.
## Fresh execution
Node v22.16.0: node --test tests/demo.test.mjs exit 0, six tests passed, zero failed, skipped or cancelled, duration 113.225376 ms. Default six, French six, extra missing control seven, zero with disclaimer, reset, JSON flags all pass.
Python 3.13.5: python3 scripts/check_source_sync.py exit 0; PASS: source-sync and WordPress password-gate static checks.
PHP 8.4.24 CLI: php -l wordpress/adtc-secure-pilot/adtc-secure-pilot.php exit 0; No syntax errors detected.
## Browser rehearsal
Chromium 144.0.7559.96, Playwright offline context. Attempt to navigate to extracted file URL failed with net::ERR_BLOCKED_BY_ADMINISTRATOR before page load. No browser assertions, screenshots, download or network observation completed. Do not bypass administrator policy. Rehearse on authorised workstation using original file, fictional data only. Record browser version, actual counts, JSON flags and network observation.
## Decision
Fresh automated reproduction PASS; browser rehearsal NOT TESTED (environment blocker). P02 substantially advanced but remains open for browser rehearsal. Not independent external audit, WordPress integration, deployment equivalence or security certification. No production changes, release, spending or main merge.
