# [ChatGPT] 2026-12-31 — calendar ambiguity guard

Audited main psign.js blob 50f11bab32a01724ad89efe9fc6ade0c18379094; README and 2026-12-30-chatgpt-parking-reading-candidate.md read. Existing reading candidate is separate. Current generator uses dates 1–28 without month/year; dateBan increments day arithmetically. February 28 can become March 1 (odd) or February 29 (odd), rather than an unspecified day 29; importantly February 28 to March 1 has the same parity transition, so the existing generator's parity is actually correct for this boundary. The 31→1 problem is latent, not currently generated. Do not apply a restrictive guard for February 28 merely on that basis. A future generator allowing 29–31 must carry actual calendar dates or exclude ambiguous rollover.

Independent synthetic guard experiment: 1680 combinations of dates 1–28, hours 1/2.5/4/12/23, durations .5/1/2/3 and heads O/E/NP; 4 excluded by a hypothetical February-28 guard. All matched the explicit exclusion oracle, but this is not evidence that exclusion is necessary. Reject this guard as unnecessary for parity. Calendar arithmetic: 28→1 and 28→29 both even→odd; 31→1 odd→odd differs from 31→32. 30→1 even→odd. Preserve existing questions. No browser, no production changes. Source: VMF 2:8 https://data.riksdagen.se/dokument/sfs-2007-90.html#K2P8 (article text not independently extracted in this run).

[ChatGPT]
