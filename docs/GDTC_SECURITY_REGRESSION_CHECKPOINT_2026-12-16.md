# GDTC desktop and browser security checkpoint — 16 December 2026

Status: internal QA GO; external desktop distribution HOLD. SP-07 automated regression PASS; live integration and formal acceptance pending.

## Recorded evidence
Maintainer-supplied Terminal transcript, GDTC-REAL-05O.89J-8, records one combined execution in the isolated macOS v0.4.4-dev workspace. Transcript reviewed; not independently rerun by the documentation author.

| Suite | Result | Duration |
|---|---|---|
| Python desktop | 204/204 PASS | 7.164 s |
| Node browser simulation | 72/72 PASS; zero failed, skipped, cancelled or todo | 161.607 ms |
| Combined | 276/276 PASS | 7.641 s elapsed including integrity and checkpoint work |

All 17 selected protected fingerprints matched before and after regression. Original signed/notarised v0.4.3b ZIP unchanged. JavaScript syntax checks passed. Local recovery checkpoint: backups/SP07-browser-276-pass (selected source, manifest and regression logs; not a complete workspace backup).

Selected SHA256:
- Desktop companion: 92711baa1b74e21965ac4aa2d14e4c28566bec2f3f1bf457f5d4cfbad05ccc15
- Browser candidate: c9f7134064ee5864a7ea6f704b7897e101f9c263ee1bc7335e7db6b5c215fea1
- Browser regression: 575c8ff0291d4de845c47bd71e0ffa08807e7b57f5f8c5a41600ea039a555a1a
- Original signed ZIP: d12c16f05afe3e3c73ffdfa39cfb69d59ccee83b50afcad42a7fc6c426ad26ae

## Security work packages
SP-01 consent lifecycle, SP-02 rate limiting, SP-03 socket inactivity protection, SP-04 private temporary storage, SP-05 clipboard privacy and SP-06 error sanitisation: maintainer internal acceptance recorded; not independent certification.
SP-07: five-minute single-use pairing code, explicit local renewal, 30-minute session, generation revalidation, browser expiry and consent checks, DOM invalidation, sanitised importer errors, UTF-8 report size limit and request deadlines (15 seconds health/pairing, 300 seconds scan). Automated regression passed.
SP-08 shutdown reliability, SP-09 report consistency and SP-10 active scan termination remain pending.

## Limitations and next gate
Browser tests use simulated DOM, clocks and responses. They do not prove actual Chrome transport cancellation, native scanner termination or deployed portal equivalence. Consent checks cannot retract data already processed. Prior maintainer runtime checks observed localhost-only traffic in a limited test, not a comprehensive privacy audit. Independent review, clean-machine reproduction, Windows validation and release packaging remain outstanding. No claim of vulnerability-free software, detection accuracy, participant impact or Mozilla endorsement.

Resume at 89J-9: read-only portal markup/importer inspection; 89J-10 deployment and rollback proposal with separate approval; 89J-11 controlled Chrome/native integration; 89J-12 formal SP-07 acceptance if checks pass. Then SP-08–10 and release gates. No production deployment or external scanner access authorised by this checkpoint.

Historical records: [continuity checkpoint](GDTC_REAL_RESULTS_CONTINUITY_2026-12-15.md), [master evidence register](MASTER_EVIDENCE_REGISTER_CHECKPOINT_2026-12-15.md). Raw logs, credentials, participant identifiers and scan reports remain outside public documentation. This update does not change research activation gates or fellowship submissions.
