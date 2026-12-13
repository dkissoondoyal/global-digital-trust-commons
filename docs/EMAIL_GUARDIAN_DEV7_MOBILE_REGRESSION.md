# GDTC Email Guardian mobile regression

13 December 2026 · v0.4.0 DEV.7 · Development only

## Gmail on iPhone

Each cell shows **warnings / advisories** from the supplied screenshots. Automatic and quick checks cover headers and subject. Full analysis also includes plain text.

| Sample | Automatic | Quick header check | Full analysis |
| --- | --- | --- | --- |
| A. Routine subject, urgent payment request in body | 0 / 0 | 0 / 0 | 1 / 0 |
| B. Urgent transfer in French subject, neutral body | 1 / 0 | 1 / 0 | 1 / 0 |
| C. Possible brand impersonation | 1 / 0 | 1 / 0 | 2 / 1 |

Only full analysis flagged the payment request in A. All three modes flagged B once. Both self-sent samples showed inconclusive SPF, DKIM and DMARC results. Guardian explained that missing evidence does not establish authentication failure.

## Android and iPhone comparison

For C, Android in dark mode and iPhone in light mode showed the same quick and full results. The quick check flagged possible brand impersonation despite three reported, unverified authentication passes. Full analysis retained that warning, flagged pressure linked to account suspension and added an advisory about possible account verification. These indicators do not establish fraud or sender identity.

The French quick check showed the same counts as the English quick check for C on both devices. On iPhone the French and English full results also agreed for B and C.

## Follow-up checks

- Review the English “Show more” and “Show less” controls in the French interface on both devices.
- Check whether the warning remains visible when Gmail partially collapses the Android panel.
- Review the password and verification code reminder shown for B. Payment-specific guidance may be clearer.
- Test focus order and warning announcements with TalkBack and VoiceOver using fictional messages.
- Test conflicting SPF results separately.

This screenshot review covers displayed results only. It provides no independent verification of header authenticity, data access, latency or accessibility. Private screenshots, raw headers and message identifiers are excluded.
