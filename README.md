# Global Digital Trust Commons (GDTC)

**Open-source, community-oriented digital-security learning and self-assessment tools for small civil-society organisations worldwide.**

**Current release: v0.1.0 — experimental synthetic-data demonstration (October 2026).**

The initiative originates in Mauritius. Its first working demonstration is the **African Digital Trust Commons (ADTC)**, a bilingual English/French browser-only pilot. The global project identity is **GDTC**; the v0.1 application retains its original ADTC branding to preserve the provenance of the deployed prototype.

> **Not a security audit or a security product.** This demonstration does not scan domains, inspect mailboxes, connect to accounts, verify settings, or establish compliance. It generates observations entirely from fictional answers entered by a user. **Do not enter real credentials, sensitive configurations, client information, or personal data.**

[Guide en français](README.fr.md)

## December 2026 ADTC v0.1.1 development checkpoint

The development candidate incorporates nine of ten independent-feedback remediation items. [CI run 145](https://github.com/dkissoondoyal/global-digital-trust-commons/actions/runs/51450339817) recorded eight behavioural tests passed, zero failed, source parity and password-gate checks passed, and PHP syntax passed. Comprehensive browser and accessibility acceptance is deferred; public demonstration URL verification remains outstanding. See the [qualification record](docs/ADTC_V011_QUALIFICATION.md). This is not a production release, security certification or institutional endorsement. The public release remains v0.1.0.

## How ADTC and GDTC relate

**GDTC (Global Digital Trust Commons)** is the shared worldwide open-source technology and prospective community-governance framework. **ADTC (African Digital Trust Commons)** is its Africa-focused pilot and community co-design programme, coordinated initially from Mauritius. ADTC evaluates how GDTC tools can serve African civil-society organisations; it is not a separate corporate organisation, independent security certification or forked source code.

**GDTC develops the commons; ADTC tests, adapts and helps shape its usefulness in the African context.** Current volunteer registration and browser-only evaluation are part of the African pilot; the Windows/macOS companions remain separately controlled internal QA candidates, not automatic entitlements for registrants. External and non-African contributors may also express interest.

Read the [ADTC Africa pilot charter and participation guide](docs/ADTC_AFRICA_PILOT.md). This distinction preserves the original ADTC identity of the v0.1 synthetic demonstration while keeping a single shared repository.

## December 2026 community pilot checkpoint

The 7 December maintainer campaign review reported nine approved external volunteers and two external feedback submissions, excluding internal feedback. These are early engagement indicators, not proof of NGO adoption or security impact. Individual registration requires email verification within 48 hours, manual approval and separate password setup. Browser-only fictional-data testing is sufficient; desktop QA remains separately authorised.

See the [December progress report](docs/PROGRESS_2026-12.md) and [proposed 2027–2028 research agenda](docs/RESEARCH_AGENDA_2027_2028.md). The objective is to serve beneficiary NGOs without licensing or subscription fees, subject to sustainable resources.

## December 2026 Email Guardian development checkpoint

The separate GDTC Email Guardian development candidate (v0.4.0 DEV.7) has documented maintainer-led mobile regression checks in Gmail on iPhone and Android, including English/French comparisons and preliminary header/subject alerts alongside user-initiated full analysis.

The 13 December screenshot review illustrates why preliminary checks complement rather than replace full analysis: a fictional urgent payment request appearing only in the message body was flagged by full analysis but not by the preliminary checks. The findings are indicators for human review, not proof of fraud or sender identity.

See the [mobile regression evidence and follow-up checks](docs/EMAIL_GUARDIAN_DEV7_MOBILE_REGRESSION.md). Further accessibility testing, conflicting authentication evidence checks, independent security and privacy review, and applicable platform approval remain important validation steps. This development candidate is not the public v0.1.0 source release and no production readiness or independent validation is claimed.

## November 2026 internal pilot checkpoint

**Public source release remains v0.1.0 (synthetic-only).** Separately, an invitation-controlled IGF Mauritius GDTC pilot has developed an optional browser-side Nmap XML evidence reader and local Windows/macOS desktop companions. These **private internal QA builds are not the same as the source published in this repository**, and must not be represented as a publicly released open-source v0.4.3 package until version-matched source and build instructions are published.

The maintainer reports successful internal functional tests on both Windows and macOS: app launch, pairing to the approved portal, an explicitly authorised localhost scan of six fixed TCP ports, browser analysis and local JSON/PDF export. On Mac, the app's Developer ID signature, stapled notarization and Gatekeeper acceptance were verified. The Windows test build remains unsigned. An additional Mac export test confirmed redaction of host/IP data when the optional inclusion setting was off.

**Not yet complete:** independent security review, clean-machine external replication, Windows publisher signing, distribution readiness and version-matched public companion source. No unsupported claims of certification, external NGO adoption or Mozilla/ICANN endorsement are made.

See [November 2026 internal acceptance checkpoint](docs/INTERNAL_ACCEPTANCE_2026-11-10.md), the [roadmap](docs/ROADMAP.md), [security policy](SECURITY.md) and [threat model](docs/THREAT_MODEL.md). Pilot accounts, downloads, consent details and raw scan evidence are not part of this public source repository.

## Try the demonstration

- Open [`demo/index.html`](demo/index.html) locally in a modern browser. No installation, backend, account or network access is necessary.
- Default fictional example: choose **Generate observations** to obtain **six** observations (this is a demonstration fixture, not a measurement of a real organisation).
- Switch the interface using **FR / EN**. Modify synthetic values to see the report change, then download a locally generated JSON report.
- To expose a **public, synthetic-only** demo after creating the repository, optionally enable GitHub Pages from **`main` → `/docs`**. The site will then use `docs/index.html`; verify its actual URL in GitHub before sharing it. See [Publication guide](docs/PUBLICATION.md).

**Private pilot:** An invitation-only v0.1 version has been activated on [IGF Mauritius](https://igf-mu.org/adtc-pilot/), using a WordPress password-protected page. The public demo here does **not** provide access to the private pilot. That deployment is **not** an endorsement or certification by ICANN, Mozilla or any At-Large organisation.

## What exists and what is planned

| Area | Present in v0.1 | Planned; not implemented |
| --- | --- | --- |
| Local browser example | Self-reported fictional permissions and email settings | Real, opt-in inventory ingestion |
| Email baseline | Hypothetical SPF, DKIM and DMARC labels | Evidence-labelled authorised DNS checks |
| AI/email integrations | Illustrative permission patterns | Read-only, user-supplied export and scope analysis |
| Reporting | In-memory bilingual observations, JSON export and print | Signed or reproducible assessment evidence |
| History | No storage | Optional local-only change tracking |
| Security | Basic isolation and synthetic-only use | Independent code review, threat modelling and accessibility audit |

## Repository structure

```text
demo/index.html                      Standalone HTML/JS/CSS v0.1 prototype
docs/index.html                      Identical static copy for optional GitHub Pages
wordpress/adtc-secure-pilot/         Source of WordPress pilot plugin v0.1.0
tests/                               Automated source and behaviour checks
scripts/                             Source-consistency and packaging helpers
docs/ARCHITECTURE.md                 Architecture and trust boundaries
docs/THREAT_MODEL.md                 Threats, mitigations and limitations
docs/ROADMAP.md                      Milestones and open development commitments
docs/PUBLICATION.md                  How to publish and configure public demo
.github/workflows/                   Automated tests (GitHub Actions)
```

## Local development

Requirements to run the demo: **modern browser only**. To execute tests, install **Node.js 20+**, **Python 3.10+**, and optionally **PHP 7.4+** for syntax linting.

```bash
node --test tests/demo.test.mjs
python3 scripts/check_source_sync.py
php -l wordpress/adtc-secure-pilot/adtc-secure-pilot.php
```

The WordPress plugin is tied to a published page with slug `adtc-pilot` whose **Visibility** is **Password protected**. See [WordPress deployment](docs/WORDPRESS.md). This is an experimental access mechanism, not a replacement for individual accounts, MFA and an independently reviewed authentication design.

## Global community participation

GDTC is intended for volunteer-run NGOs, civil-society organisations and local technical stewards. Its initial test site is in Mauritius; participation by external organisations and people across ICANN's five geographic At-Large regions is **prospective, voluntary and not yet an institutional commitment**. Any invitation or prior professional relationship is not a claim of endorsement. The project is independent of ICANN, the RALOs, Mozilla and other institutions unless they separately state otherwise.

Review [CONTRIBUTING.md](CONTRIBUTING.md), [GOVERNANCE.md](GOVERNANCE.md), and [SECURITY.md](SECURITY.md). Please open an issue for language clarity or accessibility suggestions, but **never include security-sensitive system information or real organisational assessment data in public issues**.

## License and provenance

The source is released under **GNU General Public License, version 2 or (at your option) any later version** (`GPL-2.0-or-later`); see [LICENSE](LICENSE). The v0.1 WordPress plugin already declared this license. Third-party product or platform names appearing in synthetic examples are descriptive only and do not imply endorsement.

The October 2026 v0.1 demonstration was developed and verified locally using synthetic test data and later tested by the project organiser via the private, bilingual WordPress pilot. Tests in this repository are reproducible programmatic checks; they are **not** an independent security audit, external validation or proof of any real-world security improvement.

**AI-assistance transparency:** AI assistance was used for drafting, implementation, debugging and documentation during prototype preparation. All statements, code and licenses remain subject to the project maintainer's review. A source publication does not imply independent code-review approval.