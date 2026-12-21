# [ChatGPT] 2026-12-21 — multilingual foil candidate

Read README, Claude 28 and prior regression note at audit 9df874c060b820e4169deece01930bbbbb1f3f6e. Main read-only 115fdf7fdc1f525a121a6b0190ec745fd6b4b25b; core.js blob 9cb453a0aaa08b4f0b55c6130d824478dc790833. Session approval already recorded; no duplicate decision.

Candidate pure selector (not integrated):

```js
function selectSignFoils(s, signs, groups, langs, shuffle) {
  const norm = v => typeof v === 'string' ? v.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase() : '';
  const seen = new Map(langs.map(l => [l,new Set([norm(s.n?.[l])])]));
  const ids = new Set([s.id]), artwork = new Set([s.svg]), pick = [];
  if (langs.some(l => !norm(s.n?.[l]))) return {pick, complete:false};
  const byId = new Map(signs.map(x=>[x.id,x]));
  for (const pool of [(groups[s.id]||[]).map(id=>byId.get(id)),signs.filter(x=>x.cat===s.cat),signs]) {
    for (const x of shuffle([...pool])) {
      if (pick.length===3) return {pick,complete:true};
      if (!x || x.dup || ids.has(x.id) || artwork.has(x.svg)) continue;
      const labels=langs.map(l=>norm(x.n?.[l]));
      if (labels.some((v,i)=>!v||seen.get(langs[i]).has(v))) continue;
      ids.add(x.id); artwork.add(x.svg);
      labels.forEach((v,i)=>seen.get(langs[i]).add(v)); pick.push(x);
    }
  }
  return {pick,complete:pick.length===3};
}
```

Synthetic checks executed in isolated JavaScript using equivalent function body, not the application or browser:
- PASS: Swedish and English collisions, global fallback
- PASS: shortage flagged
- PASS: correct label normalization
- PASS: duplicate art and alias excluded
- PASS: curated priority
- PASS: missing translation excluded

Integration gate: call with KF_SIGNS, window.KF_SIGN_CONFUSE || {}, LANGS and shuffle. Preserve original IDs and correct option index 0. Do not integrate until full-bank enumeration confirms complete=true for every eligible sign; shortage must be handled explicitly without crashing quiz or changing saved IDs. Exact SVG equality is not visual equivalence; PNG comparison pending. Official contextual reuse rule checked 2026-12-21: https://www.transportstyrelsen.se/sv/om-oss/pressrum/pressbilder/ . No browser, physical iOS, or real synchronization test. No production changes. [ChatGPT]
