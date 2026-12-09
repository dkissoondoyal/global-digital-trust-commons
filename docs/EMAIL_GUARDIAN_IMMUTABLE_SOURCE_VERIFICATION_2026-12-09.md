# Email Guardian immutable source verification
9 December 2026. Apps Script Version 1 dated 8 December 2026 16:07 observed in deployment and project history screenshots. Maintainer confirms complete Marketplace deployment ID and fourth OAuth scope exact matches. Historical files manually copied from Version 1 by maintainer, not independently retrieved via API. Both supplied historical and archived ACTIVE ZIPs passed CRC. All three source files byte-identical, excluding macOS archive metadata.

| File | Bytes | SHA-256 (both copies) |
|---|---:|---|
| Code.gs | 12537 | e1bf535d99ed9538902182e1759dad14afc5a426d8f671779f44c7497e07c746 |
| Engine.gs | 5784 | 5f870b4eed879185a95d3b1ef027117c0b27958f1441e1ab0a858049609db973 |
| appsscript.json | 585 | dff7d8640bb6168259b31dd15c84a27edc04ef2af80b4027347e581f03493c0e |

Manifest V8, Indian/Mauritius, exceptionLogging NONE, contextual onMessageOpen, two functional scopes gmail.addons.execute and gmail.addons.current.message.action. Marketplace additionally includes default email/profile scopes. D02 comparison complete on supplied evidence; D01 and D04 ID reconciliation supported by maintainer confirmation. D06/D07 and broader review remain open. No new runtime tests, independent certification, Marketplace approval or production changes. Private screenshots and original archives retained separately.