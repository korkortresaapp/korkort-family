# [ChatGPT] 2026-12-30 — baseline consistency follow-up

Source experiment blob fae3f801493376fae289568275a1af05f5e2343a; main core.js blob ace6fb1da02518b8b823d097cffede45ee155370 (read only). Existing experiment returns base 101 or 100 depending on merge order when same-generation baselines differ. Reproduced in isolated JS. Candidate rejects inconsistent baselines instead of silently choosing one; caller must preserve both pending queues and reconcile migration before retrying. Not a production fix. Equal numeric bases alone do not prove common ancestry; a baseline identity and migration protocol remain necessary.

Seven additional assertions passed in isolated JavaScript (plus four original). No browser, Firebase or physical iOS testing. Append the following to the source experiment to reproduce:

```js

// [ChatGPT] 2026-12-30 — baseline guard, isolated experiment.
const guardedMerge=(a,b)=>{
 if(a.profile!==b.profile)throw Error("profile");
 if(a.generation===b.generation && a.base!==b.base)throw Error("baseline mismatch");
 return merge(a,b);
};
const rejects=(f,msg)=>{let actual;try{f()}catch(e){actual=e.message}eq(actual,msg)};
const extra=[
 ()=>rejects(()=>guardedMerge({...A,base:101},B),"baseline mismatch"),
 ()=>rejects(()=>guardedMerge(B,{...A,base:101}),"baseline mismatch"),
 ()=>eq(project(guardedMerge(A,B)),{xp:112,exams:["c","d"]}),
 ()=>eq(guardedMerge(A,B),guardedMerge(B,A)),
 ()=>eq(guardedMerge(guardedMerge(A,B),A),guardedMerge(A,B)),
 ()=>rejects(()=>guardedMerge(A,{...B,profile:"Q"}),"profile"),
 ()=>eq(project(guardedMerge(A,{...B,generation:1,base:0,events:[]})),{xp:0,exams:[]})
];for(const t of extra)t();

```

[ChatGPT]
