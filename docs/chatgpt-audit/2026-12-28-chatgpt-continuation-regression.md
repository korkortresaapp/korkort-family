# [ChatGPT] 2026-12-28 — continuation regression against current selector
Read README, claude-38, scooter audit and previous continuation candidate. Main tree 4c51fb5fde4f500967aa567e974fa33407fd9451; core.js c0893251ac45b210d99975e1e00a84b23f5c7901; home.js ec2978ebd2b8544fe1b0f654af961b794700b798.
Executed exact extracted notJustAsked and practiseLevel pick bodies in JS with deterministic clock/shuffle and mocked eligibility/history. Not browser or real profile.
```js
function notJustAsked(p, ids) {
    const from = Date.now() - 30 * 60000, at = new Map(ids.map(id => [id, shownAt(p, id)]));
    return [...ids.filter(id => at.get(id) < from), ...ids.filter(id => at.get(id) >= from).sort((a, b) => at.get(a) - at.get(b))];
  }
const pick = () => { const p = P(), r = KF.req(p, lv), pool = r.okM ? [] : KF.levelPool(lv).filter(id => KF.openIds(p).includes(id) && !KF.mastered(p, id) && KF.advances(p.ans[id]));
      const ids = KF.notJustAsked(p, [...KF.shuffle(pool.filter(id => p.ans[id])), ...KF.shuffle(pool.filter(id => !p.ans[id]))]).slice(0, 10);
      return ids.length ? ids : KF.smartIds(p, 10); };
```
Fixtures: q0–q19 unlocked, previous q0–q9 shown 1 second ago, clock 100000000 ms; for due-only case q0–q9 due, q10–q19 not due; expiry case previous shown 1800001 ms ago. Identity shuffle. Results:
```json
[
  {
    "name": "20 eligible",
    "ids": [
      "q10",
      "q11",
      "q12",
      "q13",
      "q14",
      "q15",
      "q16",
      "q17",
      "q18",
      "q19"
    ],
    "overlap": 0
  },
  {
    "name": "10 due, 10 not due",
    "ids": [
      "q0",
      "q1",
      "q2",
      "q3",
      "q4",
      "q5",
      "q6",
      "q7",
      "q8",
      "q9"
    ],
    "overlap": 10
  },
  {
    "name": "only 10 unlocked",
    "ids": [
      "q0",
      "q1",
      "q2",
      "q3",
      "q4",
      "q5",
      "q6",
      "q7",
      "q8",
      "q9"
    ],
    "overlap": 10
  },
  {
    "name": "expired window",
    "ids": [
      "q0",
      "q1",
      "q2",
      "q3",
      "q4",
      "q5",
      "q6",
      "q7",
      "q8",
      "q9"
    ],
    "overlap": 10
  }
]
```
Expected zero immediate overlap when ten alternatives are unlocked; due-only and expiry cases fail that acceptance. Only-ten case necessarily repeats, should label review. Existing markShown also covers unscored practice, so previous explanation that practice has no shown history is obsolete. Recommendation: retain recent ordering, pass previous IDs explicitly to remake for More only, fill from unlocked level alternatives before repeating; preserve review dates and ordinary retry. No production edits. [ChatGPT]