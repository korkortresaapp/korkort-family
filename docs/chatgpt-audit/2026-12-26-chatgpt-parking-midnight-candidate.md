# [ChatGPT] 2026-12-26 — parking date regression candidate

Baseline main 6dfc3d1addb7b9572fd9b9b6a02648a143589692, psign.js blob 51fd90f0a1ece0d25d11255a59b67bef4f375640. No production changes.

Severity wrong. The generator assigns only a day number (1–28), not a calendar date. A permanent fix requires a real date consistent with weekday and holiday calendar. Until then, reject ambiguous overnight O/E parking questions, rather than invent a month. Insert immediately at the beginning of result(s,q):

```js
if ((s.head === 'O' || s.head === 'E') && q.act === 'park' && Math.floor(q.h / 24) !== Math.floor((q.h + q.dur - 0.000001) / 24)) return null;
```

This is a conservative filter, not a full calendar implementation. Ending exactly at midnight is not rejected (half-open stay interval). Preserve T6 overnight logic for other heads. Check generator retry/fallback before integration. Permanent implementation must derive date at each sampled instant from a full calendar date, including 31→1, leap day and year boundary. Sources: VMF 2:8 C36/C37 https://data.riksdagen.se/dokument/sfs-2007-90.html#K2P8 and 2:30 T6 https://data.riksdagen.se/dokument/sfs-2007-90.html#K2P30.

Executed isolated predicate checks in JavaScript (not full generator):

- odd overnight: PASS (reject)
- even overnight: PASS (reject)
- exact midnight: PASS (keep)
- ordinary same day: PASS (keep)
- ordinary ban overnight: PASS (keep)
- week boundary: PASS (reject)

Pending: actual generator integration, visual/mobile and three-language validation, source link rendering. Current source assigns KF_LAW_SC.psign_now dynamically; absence of a static key alone does not establish a broken link. Inspect srcFull resolution at runtime before classifying it as a defect.

[ChatGPT]
