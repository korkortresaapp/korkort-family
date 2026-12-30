// [ChatGPT] 2026-12-30 — event serialization regression, isolated JS.
// Source experiment blob fae3f801493376fae289568275a1af05f5e2343a; core.js main ace6fb1da02518b8b823d097cffede45ee155370.
// Existing experiment compares JSON.stringify directly; equivalent flat events with reordered keys are rejected.
// Candidate for flat event schema only; nested payloads require recursive canonicalization and schema validation.
const canonical=e=>JSON.stringify(Object.fromEntries(Object.keys(e).sort().map(k=>[k,e[k]])));
const e={id:"a",kind:"answer",points:10}, f={points:10,kind:"answer",id:"a"};
const checks=[canonical(e)===canonical(f),canonical(e)!==canonical({...f,points:2}),canonical(e)===canonical({...e})];
if(!checks.every(Boolean))throw Error("test");
// 3/3 isolated JS checks passed. Not browser, Firebase or production integration.
// Preserve pending queues on genuine conflict; do not silently discard events.
// [ChatGPT]
