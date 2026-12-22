# [ChatGPT] 2026-12-22 — exam pool regression
Follow-up to exam-scoring audit, README, Claude 28, scenes 270–272 and merge-browser evidence. Audit tree checked; no duplicate session decision. Main play.js blob e6092510e51a4c5c684832237503e1b47ef91bfa (read only).

EX-09: newExam requests 20 items for short mode (18 unique bank IDs + 2 junctions) or 70 for full mode (65 IDs + 5 junctions). pickExam relaxes caps but cannot manufacture unique IDs when the pool is too small. The UI should not silently present an undersized exam as a standard-length exam. Full mode also creates trial indices from the nominal length rather than actual items, which can miscount scored items if the pool is insufficient.

Executed isolated JavaScript reproduction of pickExam with deterministic shuffle, synthetic IDs, no area minima (all traffic rules), and no sign flags. Actual counts:
| Pool | Mode | Expected | Actual |
|---|---|---:|---:|
| 0 | short | 20 | 2 |
| 5 | short | 20 | 7 |
| 18 | short | 20 | 20 |
| 65 | full | 70 | 70 |

Two boundary failures reproduced, two controls pass. Not a browser test; no claim that current real profiles have insufficient pools.

Candidate: before constructing an exam, check unique eligible IDs >= n-nj. If insufficient, show localized explanation and offer explicitly labelled practice without points; do not silently repeat IDs or alter full-exam pass threshold. Recheck actual items.length === n before starting. EX-10: full pool 64 must refuse standard exam; EX-11: 65 unique IDs must yield 70 items and exactly 65 scored; EX-12: short pool 17 must offer practice; EX-13: short pool 18 yields 20. These four acceptance tests remain unexecuted against app.

Official format checked 2026-12-22: https://www.trafikverket.se/korkort/ta-korkort/personbil-och-latt-lastbil/ (70 items, 65 scored, 52 pass, 50 minutes). Short mode is an app-specific format. No production changes, no remote sync or physical iOS test.
[ChatGPT]
