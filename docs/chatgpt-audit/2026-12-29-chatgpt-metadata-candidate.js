// [ChatGPT] 2026-12-29. Standalone metadata candidate; not production.
function metadata(events) {
 const unique=new Map();
 for(const e of events){const old=unique.get(e.id);if(old&&JSON.stringify(old)!==JSON.stringify(e))throw Error('event conflict');unique.set(e.id,e);}
 const ordered=[...unique.values()].sort((a,b)=>a.t-b.t||(a.id<b.id?-1:a.id>b.id?1:0));
 const out={lic:{},exams:[],rwc:{}};
 for(const e of ordered){
 if(e.kind==='lic')out.lic[e.key]=e.value;
 if(e.kind==='exam')out.exams.push({id:e.id,d:e.t,score:e.value});
 if(e.kind==='reward'&&!Object.hasOwn(out.rwc,e.key))out.rwc[e.key]=e.value;
 }
 out.exams=out.exams.slice(-60);return out;
}
const A=[{id:'a1',kind:'lic',key:'x',t:100,value:true},{id:'a2',kind:'exam',t:100,value:52},{id:'a3',kind:'reward',key:'x',t:100,value:'a'}];
const B=[{id:'b1',kind:'lic',key:'x',t:100,value:false},{id:'b2',kind:'exam',t:100,value:60},{id:'b3',kind:'reward',key:'x',t:100,value:'b'}];
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('assertion failed')};
const tests=[()=>eq(metadata([...A,...B]),{lic:{x:false},exams:[{id:'a2',d:100,score:52},{id:'b2',d:100,score:60}],rwc:{x:'a'}}),()=>eq(metadata([...A,...B]),metadata([...B,...A])),()=>eq(metadata([...A,...B,...A,...B]),metadata([...A,...B])),()=>eq(metadata([...A,{...B[0],t:99}]).lic,{x:true})];
for(const test of tests)test();
// Four synthetic assertions passed in JS. Main blob ace6fb1da02518b8b823d097cffede45ee155370: prior three metadata regressions reproduced again.
// Proposed tie policy: stable ID order, latest checklist action, first reward. Clock skew remains a product limitation; logical clocks and migration need integration.
// Requires profile/generation isolation from Dec 25 candidate; no browser, Firebase or iOS validation.