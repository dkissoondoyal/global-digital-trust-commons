# GDTC SP07 — controlled internal acceptance

17 December 2026, 02:06 MUT (16 December 22:06 UTC). Maintainer-assisted live testing; not independent certification.

## Evidence
- Prior combined regression: desktop 204/204, browser 72/72; 17 pre/post fingerprints matched. See GDTC_SECURITY_REGRESSION_CHECKPOINT_2026-12-16.md.
- Maintainer replaced only the portal bridge asset and reported cache-busted served SHA256 c9f7134064ee5864a7ea6f704b7897e101f9c263ee1bc7335e7db6b5c215fea1, matching tested candidate. Rollback baseline SHA256 690e2c3d6c7e1aa8613010ac618475b10bd1e2a2f54c00e89fbf0cf47a000413 preserved locally.
- Development Companion launched; live Chrome localhost scan imported one host and six closed TCP port records. Portal indicated nothing uploaded; this is UI evidence, not an independent traffic audit.
- Console observations: scan consent true/evidence false => disabled true; scan false/evidence true => disabled true; both true => disabled false.
- Explicit native renewal; stale browser request HTTP 403 and safe recovery message; maintainer confirmed no native approval dialogue and successful fresh pairing.
- Refresh: scan disabled, pairing field empty, both consents unchecked. This does not establish native token revocation on refresh.
- Five-minute pairing expiry: code expired, copy disabled, renewal available. Thirty-minute session expiry: maintainer confirmed natural expiry; native no active session, browser recovery message, console disabled true despite both consents checked.
- Final native Command+Q: maintainer reported no output from listener and matching development process checks. This is one successful source-run shutdown, not packaged-app or active-scan shutdown certification.

## Disposition
SP07 scoped internal functional acceptance PASS. External distribution HOLD. No main merge or release packaging authorised by this checkpoint. Original signed archive was unchanged at prior regression checkpoint; not rehashed after live testing.

## Open items
- Disabled browser buttons visually resemble enabled buttons; functional disabled property verified. Correct accessibility before distribution.
- Native copy-status message stale after expiry; clear/update on expiry.
- Reconcile inherited v0.4.3b labels with final release.
- SP08 intermittent shutdown, SP09 explicit port summary, SP10 active scan shutdown/cancellation remain pending. Browser abort is not native cancellation.
- Independent security/privacy review, clean-device and packaged release validation, Windows validation, protected downloads and bilingual instructions remain pending. Internal tester access scope must be reverified before wider deployment.
- No raw credentials, tokens, scan XML, or screenshots included.
