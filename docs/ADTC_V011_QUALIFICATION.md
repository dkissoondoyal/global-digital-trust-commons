# ADTC v0.1.1 qualification

Status: HOLD — candidate only; no merge or deployment.

## Verified automated evidence

Candidate commit `e03d117ea1508841fcfa114953d3e4ae98282a85`, [CI run 145](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/51450339817), 23 December 2026 UTC. Logs: eight tests passed, zero failed; source parity and WordPress password-gate checks passed; PHP syntax passed. DOM harness tests are not real-browser tests.

## Browser acceptance protocol (pending)

Use the candidate HTML locally with fictional data only. Test desktop Chrome, Safari and Firefox where available, plus mobile Safari and Chrome. Record browser/version, viewport, date and result. Verify six default observations, translated severity labels, live refresh, French reset, JSON timestamp and locale, canonical severity codes, print preview, keyboard focus and operation, 200% zoom, narrow viewport without horizontal overflow, and text contrast against actual backgrounds. Check network and storage panels for unexpected activity. Test screen reader announcements separately; record any unavailable platform as not tested. Do not use real credentials or scan real systems.

## Remaining release gates

Verify public demonstration URL before documenting it; do not expose private pilot. Complete browser acceptance, review any defects, obtain maintainer release approval. Independent review PDF publication requires author consent. No desktop execution or download authorization is implied.

## Maintainer decision — 24 December 2026

Comprehensive real-browser, mobile and accessibility acceptance is deferred to a future enhancement milestone with maintainer agreement. These checks remain unexecuted, not passed or waived. Consolidate v0.1.1 as an automated-regression-qualified development checkpoint. Public demonstration URL verification remains outstanding. Keep the draft pull request unmerged and production deployment on HOLD pending separate release authorization. Existing desktop security gates and reviewer publication consent requirements are unchanged.
