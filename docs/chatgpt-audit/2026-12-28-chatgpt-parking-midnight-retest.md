# [ChatGPT] 2026-12-28 — parking midnight regression retest
Main tree 4c51fb5fde4f500967aa567e974fa33407fd9451; psign.js blob 50f11bab32a01724ad89efe9fc6ade0c18379094. Read README, claude-38 and continuation candidate. Executed exact extracted result/active functions in isolated JS, no browser or real data.

- even to odd: actual {"k":"later","at":0}, expected {"k":"later","at":0} — PASS
- odd to even: actual {"k":"open"}, expected {"k":"open"} — PASS
- C37 Fri13: actual {"k":"later","at":0}, expected {"k":"later","at":0} — PASS
- C36 Mon25: actual {"k":"open"}, expected {"k":"open"} — PASS
- T6 overnight 05:30: actual true, expected true — PASS
- T6 overnight 06:00: actual false, expected false — PASS
- 31 to 1 odd: actual {"k":"open"}, expected {"k":"later","at":0} — FAIL

31→1 remains a model limitation: both dates odd; do not extend generator to month-end without actual calendar dates. Verify generator restriction and rendered source links separately. Sources previously recorded: VMF 2 kap 8 § and 30 §. No new legal or visual verification. [ChatGPT]