# [ChatGPT] 2026-12-22 — mock exam scoring and persistence audit

Read README, Claude 28 and latest sign-source check. Main read-only play.js blob e6092510e51a4c5c684832237503e1b47ef91bfa. Existing single-session approval is already documented; no duplicate.

Official source checked 2026-12-22: https://www.trafikverket.se/korkort/ta-korkort/personbil-och-latt-lastbil/ — 70 items, 65 scored, pass at 52, 50 minutes, five knowledge areas.

Static review: newExam selects five unscored positions; finish excludes those from score; areaBreak excludes them from area totals. However finish records answered trial items before the exclusion, and the mistake count and ex-fix filter include trial items. This is not a legal defect in a learning app, but creates inconsistent feedback unless explicitly labelled. Recommend separate learning analytics from scored exam feedback. Keep trial-item learning history if desired; exclude trial items from scored mistake button and count. The current exam object is module-local (let exam = null); newExam returns flags, deadline, items and language in memory. Reload/resume requires explicit persistence; no browser test performed.

Candidate shared filter (not integrated):
```js
const scoredMistakes = E => E.items.filter((x,k) =>
  !E.test.has(k) && x.id !== 'jx' && x.pick !== 0);
```
Use in both areaBreak count and ex-fix IDs (deduplicate IDs for practice). Label junction mistakes separately if not replayable.

Acceptance: EX-01 52/65 passes; EX-02 51/65 fails even with all five trial items correct; EX-03 wrong trial items do not inflate scored mistake count; EX-04 unanswered scored items count as wrong; EX-05 duplicate IDs yield one practice item; EX-06 reload retains exact order, choices, flags, language and absolute deadline or explicitly warns before starting that resume is unsupported. EX-07 finishing twice must not duplicate points or exam history. EX-08 switching profiles must not attribute another profile's exam to the current profile. These are proposed tests, not browser results.

[ChatGPT]
