// [ChatGPT] 2026-12-30 — mixed event envelope experiment, not production.
const merge=(a,b)=>{if(a.profile!==b.profile)throw Error("profile");if(a.generation!==b.generation)return a.generation>b.generation?a:b;const map=new Map();for(const e of [...a.events,...b.events]){if(map.has(e.id)&&JSON.stringify(map.get(e.id))!==JSON.stringify(e))throw Error("conflict");map.set(e.id,e)}return {...a,events:[...map.values()].sort((a,b)=>a.id.localeCompare(b.id))}};
const project=s=>({xp:s.base+ s.events.filter(e=>e.kind==="answer").reduce((n,e)=>n+e.points,0),exams:s.events.filter(e=>e.kind==="exam").map(e=>e.id)});
const A={"profile":"P","generation":0,"base":100,"events":[{"id":"a","kind":"answer","points":10},{"id":"c","kind":"exam"}]}, B={"profile":"P","generation":0,"base":100,"events":[{"id":"b","kind":"answer","points":2},{"id":"d","kind":"exam"}]};
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("assert")};
const tests=[()=>eq(project(merge(A,B)),{xp:112,exams:["c","d"]}),
()=>eq(merge(A,B),merge(B,A)),
()=>eq(merge(merge(A,B),A),merge(A,B)),
()=>eq(project(merge(A,{...B,generation:1,base:0,events:[]})),{xp:0,exams:[]})]; for(const t of tests)t();
// 4/4 synthetic JS assertions passed. Main core.js blob ace6fb1da02518b8b823d097cffede45ee155370.
// Independent experiment, not integration of existing reducers. Missing baseline validation, full metadata, migration, browser and Firebase tests.
