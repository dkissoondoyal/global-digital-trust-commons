# GDTC-EXECUTION-02 — Deployment and OAuth evidence reconciliation
8 December 2026 | Partial: source baseline documented; Google console evidence pending.
Reopened [active source validation](EMAIL_GUARDIAN_ACTIVE_SOURCE_VALIDATION.md) and [strategic checkpoint](STRATEGIC_READINESS_CHECKPOINT_2026-12.md). No live console access or fresh runtime tests in this step.
## Baseline
Maintainer-designated v0.3.0 archive: Code.gs SHA256 e1bf535d99ed9538902182e1759dad14afc5a426d8f671779f44c7497e07c746; Engine.gs 5f870b4eed879185a95d3b1ef027117c0b27958f1441e1ab0a858049609db973; appsscript.json dff7d8640bb6168259b31dd15c84a27edc04ef2af80b4027347e581f03493c0e. Prior 15 synthetic assertions passed; not deployment tests.
Declared scopes: https://www.googleapis.com/auth/gmail.addons.execute and https://www.googleapis.com/auth/gmail.addons.current.message.action. No broad mailbox, sending, Drive or external request scope declared. Prior reported branding verification, production OAuth and Marketplace submission are distinct milestones, not approval.
## Evidence collection (read only)
D01 Apps Script Deploy > Manage deployments: record active version number, description and date; compare deployment identifier privately with Marketplace configuration. Do not edit or redeploy.
D02 Obtain exact immutable version source via authorised version-specific export if available; compare all three hashes; current editor source is insufficient. If serialization differs, document byte and semantic comparison separately. No API enabling or new permissions solely for this exercise.
D03 Google Auth Platform > Data Access: record complete scope URIs and verification status. Compare with manifest; identity scopes userinfo.email/profile previously reported but not confirmed here. Explain each additional scope and distinguish declared/requested/granted scopes.
D04 Marketplace SDK > App Configuration: record integration type, deployment match and complete configured OAuth scope list. Do not save changes.
D05 Marketplace SDK > Store Listing: record exact review status and date, any reviewer requests; no resubmission.
D06 Verify public privacy/terms/support claims against exact deployed source and platform behavior; Google-hosted processing, five message fields, no explicit external fetch/storage in reviewed archive, not a guarantee about platform logging.
D07 Separately authorised fictional runtime tests: consent/revocation, contextual access, EN/FR, error handling, logging/network observation and accessibility. No real messages or broad access. Pending.
## Disposition
D01–D07 pending fresh evidence; P06 remains open. Source baseline is established in prior record, not proof of deployed equivalence. Do not publish deployment IDs, tokens, secrets, account identifiers, screenshots or private source in public branch. Redacted evidence privately supplied; public summary only. No production edits, OAuth changes, release, spending or main merge.
## Outreach note
Maintainer reports posting independent reviewer call in four WhatsApp groups on Dec8; 1323 cumulative memberships, not unique reach or confirmed candidates. No reviewer appointed. Keep candidate details private.
