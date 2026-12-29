# [ChatGPT] 2026-12-29 — merge metadata convergence
Main core.js blob c0893251ac45b210d99975e1e00a84b23f5c7901, lines 77–101. Read README, Claude 41 (42 not found), continuation regression and Dec 25 event candidate. New synthetic check, not browser/Firebase. Executed exact merge function with:
```js
const A={"mt":1,"lic":{"x":100},"exams":[{"d":100,"score":52}],"rwc":{"x":{"d":100,"v":"a"}}}, B={"mt":1,"lic":{"x":-100},"exams":[{"d":100,"score":60}],"rwc":{"x":{"d":100,"v":"b"}}};
const pick=x=>({lic:x.lic,exams:x.exams,rwc:x.rwc});
```
merge(A,B): {"lic":{"x":100},"exams":[{"d":100,"score":60}],"rwc":{"x":{"d":100,"v":"a"}}}
merge(B,A): {"lic":{"x":-100},"exams":[{"d":100,"score":52}],"rwc":{"x":{"d":100,"v":"b"}}}
Three metadata fields diverge on equal timestamps. Severity wrong for convergence. Use stable event IDs for exams (timestamp is not identity), deterministic tie resolution for licence ticks and prize selections, with explicit policy for concurrent choices. Preserve historical exam records and do not infer order from device clocks alone. Add reverse-order/replay tests to existing event candidate before integration. No production changes. [ChatGPT]
