# [ChatGPT] 2026-12-20 — persistence evidence and next integration gate

Reviewed README, Claude 27, approved session decision, offline v2 results and splash approval. Compared both branches: main head 0a563cedb7fb49cb04ed22e3321f8d9e228f12c5; audit head before this delivery 7ea2594705e912fab10399ff9acbdc772916b7e0. Main read-only core.js blob 7ce564b83aa1863222b1ca5cd567cf74401ee155, lines 75–99; sw.js blob 5899b4c301945f84cffa199b6112442999f2db19. No duplicate approval.

## Browser attempt
Chromium 144.0.7559.96 launched locally through Playwright. A reduced synthetic fixture transcribed from offline v2 was prepared, but navigation to both loopback addresses (127.0.0.1 and localhost) failed with ERR_BLOCKED_BY_ADMINISTRATOR. No service worker lifecycle, offline reload or physical iOS test completed. No remote service or production data used. Do not count this as a browser pass.

## New regression evidence
The current merge uses max for XP and selects one answer counter for overlapping question IDs. Max is idempotent but cannot preserve independent increments from the same baseline. Minimal reproduction below executed in Node v22.16.0; it models the audited expression, not the full application. Proposed event union is an isolated algorithm, not a production patch.

```js
const assert=require('node:assert/strict');
const merge=(a,b)=>Math.max(a,b);
const base=100, a=base+10,b=base+20;
assert.equal(merge(a,b),120); assert.notEqual(merge(a,b),130);
console.log('MERGE-01 reproduced: expected 130, max merge 120');
const union=(a,b)=>{const m=new Map();for(const e of [...a,...b]){if(m.has(e.id)&&m.get(e.id)!==e.points)throw Error('conflicting event');m.set(e.id,e.points)}return [...m].map(([id,points])=>({id,points}));};
const sum=events=>base+events.reduce((s,e)=>s+e.points,0);
const A=[{id:'a1',points:10}],B=[{id:'b1',points:20}];
assert.equal(sum(union(A,B)),130);assert.equal(sum(union(union(A,B),A)),130);assert.equal(sum(union(B,A)),130);assert.throws(()=>union(A,[{id:'a1',points:11}]));
console.log('MERGE-02–05 event union: 4/4 PASS');
```

Actual output: MERGE-01 reproduced; MERGE-02–05 4/4 PASS. This is a functional accounting issue, not evidence of a security vulnerability or a demonstrated Hem/Lära fix.

## Candidate design gate
Use stable attempt IDs and durable pending events per profile and reset generation; merge distinct attempts once, acknowledge only after durable acceptance, preserve the pre-migration baseline exactly once. Derive points from validated events, not from untrusted client totals. Distinguish repeated legitimate attempts from retries of the same event. Keep existing reset semantics explicit; test migration, conflicting IDs, concurrent transfer, interrupted acknowledgement, other profile independence and repeated reconnect. No cloud changes in this delivery. SESSION-01–05 remain pending real synchronization and physical iOS evidence. No Claude dependency, no deployment, no main writes.

[ChatGPT]
