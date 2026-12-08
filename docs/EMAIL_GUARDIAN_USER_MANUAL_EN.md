# GDTC Email Guardian — User Manual
**Version 0.3.0 | English | 8 December 2026 | Pre-launch edition**

Global Digital Trust Commons • IGF Mauritius

Digital Security for Everyone.

## 1. About the application
Email Guardian is a Gmail add-on designed to help users recognise potential email-security and personal-data risks. It provides advisory observations and practical precautions, not a verdict that an email is safe or malicious. No warning does not mean no risk.

## 2. Getting started
Public Marketplace distribution is awaiting approval. Until confirmed, use only an authorised test account and fictional messages. You need Gmail, an authorised installation and an internet connection. If the add-on is unavailable, contact support; do not bypass Google warnings or install unofficial copies. Read the privacy policy and terms before granting access. If an unexpected permission is requested, stop and seek clarification.

## 3. Analyse a message
1. Open Gmail and select a fictional test email.
2. Open GDTC Email Guardian in the Gmail side panel.
3. Select English.
4. Choose **Analyse this email**.
5. Read the summary, observations and recommended actions. Scroll through the panel to see all results.
6. Independently verify any sensitive request before acting. Repeat the analysis on another fictional message if needed.

Workflow illustration (schematic, not a screenshot):
```
Open email → Open Guardian → Select language
                    ↓
              Analyse email
                    ↓
      Review observations and advice
                    ↓
       Verify independently before acting
```

## 4. Understand the results
| Result | Meaning | What to do |
| --- | --- | --- |
| Warning | A potential risk indicator | Investigate before acting |
| Data-protection advisory | A possible request involving sensitive information | Minimise disclosure and verify necessity |
| Information | Context for your assessment | Read alongside other evidence |
| Reported authentication pass | A reported positive result, not independently verified | Do not assume sender or content is trustworthy |
| Unknown authentication result | Evidence is unavailable or inconclusive | Do not interpret it as pass or fail |

SPF concerns authorised sending infrastructure; DKIM concerns a domain's cryptographic message signature; DMARC concerns alignment with the visible From domain and domain policy. Even a genuine authentication pass does not establish that a message is harmless. Counts represent observations, not probabilities or risk scores.

## 5. Practice scenarios
**A — Urgent payment:** A fictional message asks an NGO treasurer to transfer money immediately. Urgency may be flagged. Do not pay based solely on the email; confirm through a known telephone number and follow internal approval procedures.

**B — Sensitive documents:** A fictional message asks for a passport and banking details. Data-protection advisories may appear. Verify the recipient, purpose and necessity. Share only necessary data through an approved secure channel.

**C — No warnings:** A fictional routine meeting message may produce no warnings. Continue normal checks; the tool can miss risks or flag legitimate messages.

These examples illustrate safe responses, not guaranteed detection outcomes.

## 6. Privacy and responsible use
During controlled testing use fictional information only. Never enter passwords, verification codes or real beneficiary records in test fixtures or support reports. The interface states that message content is not sent to external AI or GDTC servers; independent source and data-flow verification is pending. Google infrastructure is involved in running the add-on. The add-on is not a replacement for antivirus, organisational security procedures or professional incident response. Do not open suspicious links or attachments to test them.

## 7. Troubleshooting
| Problem | Recommended action |
| --- | --- |
| Add-on not visible | Check the authorised account and installation; contact support |
| Analysis unavailable | Confirm a message is open, check connectivity, reopen the panel and retry once |
| Permission warning | Stop and seek clarification; never bypass it |
| Authentication unknown | Treat as inconclusive, not a software fault by itself |
| Unexpected language or result | Record version, language and fictional reproduction steps |

If a problem persists, stop testing and contact support. Do not grant additional permissions merely to troubleshoot.

## 8. Report a problem or suspected incident
Contact dave@igf-mu.org privately. Include version, language, browser, fictional fixture, steps, expected and observed results. Redact screenshots. Never include real email contents, tokens or credentials. Report suspected vulnerabilities privately rather than in public issues. If you suspect actual fraud or account compromise, contact your organisation's security team and, where relevant, your bank through known channels.

## 9. Manage access
Review or revoke access at https://myaccount.google.com/connections. If your organisation manages your account, contact its administrator about removal or access restrictions.

## 10. Official resources
- https://igf-mu.org/gdtc-email-guardian/
- https://igf-mu.org/gdtc-email-guardian-privacy/
- https://igf-mu.org/gdtc-email-guardian-terms/

**Publication note:** Google branding verification and Marketplace submission are maintainer-reported. Marketplace approval and exact scope verification are not confirmed. This manual is a pre-launch draft; screenshots and exact interface wording require final verification against the submitted deployment.
