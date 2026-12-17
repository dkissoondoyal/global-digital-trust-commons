# GDTC SP-08 — Scoped internal acceptance
17 December 2026 | GDTC-REAL-05O.90U-01–26 | Class M: maintainer-supplied terminal transcripts and GUI confirmations reviewed. Not independent certification.

## Results
Development source on maintainer Mac: 242 desktop and 72 simulated browser regression tests passed (314 total); 13 selected pre/post fingerprints matched. Original signed ZIP unchanged at regression checkpoint. Nine native shutdown trials passed: idle/unpaired, paired without scan, and completed localhost scan, each using Command+Q, explicit Quit and red window close. All nine post-quit checks found no matching Companion or Nmap processes or listener on TCP 54329. Browser recovery after paired shutdown showed safe connection error and disabled scan property. Zero observed failures in this matrix, not a universal reliability claim.

Supplementary clipboard checks: initial nonempty result inconclusive because copying verification command could overwrite clipboard; pattern diagnostic NO_MATCH not proof of removal. Controlled launch followed by automatic post-quit check (.90U-25) showed empty text clipboard and no listener. Copy action maintainer-confirmed, not independently instrumented. Replacement with harmless sentinel (.90U-26) preserved unrelated text and no listener. No raw codes, tokens or scan reports included.

## Evidence continuity
Source SHA256 desktop_companion.py: 897564d132401c5649843461e39ed31b03774064f2314837f03a54e5762aafce
shutdown_lifecycle.py: 722146b9e8978b693b8c99f0ccfb4b0cfc02f45f00b1321410e6e13c90b19ec2
Original signed ZIP: d12c16f05afe3e3c73ffdfa39cfb69d59ccee83b50afcad42a7fc6c426ad26ae
Local regression evidence: backups/SP08-combined-regression (selected manifest and logs, not whole workspace). Prior SP07: [internal acceptance](GDTC_SP07_INTERNAL_ACCEPTANCE_2026-12-17.md).

## Limitations and decision
Historical intermittent shutdown root cause unconfirmed. Persistent GUI destruction failure has no fallback; some timer/clipboard cleanup exceptions are swallowed; bounded HTTP shutdown wait does not guarantee worker termination. Clipboard history/sync and abrupt termination not covered. No active Nmap termination test, independent clean-machine test or packaged SP08 validation. Disabled scan button visual distinction, stale native copy status and release version labels remain open. SP09 explicit-port summary accuracy and SP10 active scanner termination next. External desktop distribution HOLD; no research activation, main merge or production release authorised by this checkpoint.
