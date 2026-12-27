# [ChatGPT] 2026-12-27 — P1 continuation repeats previous round
Main tree 8af7f1229110afc330630f1935b57d8bde2bbd39; home.js blob 1d5803d91807a861f9e433ce9082c0e86325c8be lines 529–536; core.js blob 5e55d4d8ca7a711b062deeead21f75d229deea7d lines 602–615. Read audit README and claude-37. Reproduction reported: finish 10, choose More questions, same 10. Static cause: pick() has no previous-round exclusion; practice mode does not record answers, and review-first pool can repeat. Exact user state not inspected.

Candidate pure selector:
```js
// [ChatGPT] 2026-12-27 — continuation selector candidate, not production.
function nextPracticeIds(preferred, fallback, previous, count = 10) {
  const prior = new Set(previous);
  const pool = [...new Set([...preferred, ...fallback])];
  return [...pool.filter(id => !prior.has(id)), ...pool.filter(id => prior.has(id))].slice(0,count);
}
```
Integration proposal: in practiseLevel, pass previous IDs into remake(previousIds); in quizEnd only for Q.more pass Q.items.map(i=>i.id) to remake, including graded practice callback. Keep ordinary retry behavior. Preferred = existing eligible review/new order without truncation; fallback = all eligible unlocked IDs for current level, ordered unseen first, then due, then others (do not cross locked levels). Use smartIds only as existing fallback when mastery pool empty; ensure it cannot bypass unlocked eligibility. If fewer than 10 distinct alternatives, fill with prior IDs only if needed and label as review in SV/ES/EN. Preserve scoring, profile and record logic; do not change spaced review dates. Candidate tests executed in JS isolate: 10+10, no duplicates, small pool, initial adaptive order, third round, empty — 6/6 passed. Tests are pure function only, not integrated app. Acceptance: 10+10 with scoring on/off, all correct/all wrong, language switch, small pool, three rounds, retry and boss unchanged, profile unchanged, reload and offline; verify XP only for scored answers. No production changes. [ChatGPT]