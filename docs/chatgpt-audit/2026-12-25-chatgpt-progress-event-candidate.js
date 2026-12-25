// [ChatGPT] 2026-12-25. Isolated candidate, not production integration.
function combine(a,b){
 if(a.profile!==b.profile) throw Error('profile mismatch');
 if(a.generation!==b.generation) return structuredClone(a.generation>b.generation?a:b);
 if(JSON.stringify(a.base)!==JSON.stringify(b.base)) throw Error('baseline mismatch');
 const events=new Map();
 for(const e of [...a.events,...b.events]){
  const old=events.get(e.id);
  if(old && JSON.stringify(old)!==JSON.stringify(e)) throw Error('event conflict');
  events.set(e.id,e);
 }
 return {...a,events:[...events.values()].sort((x,y)=>x.id<y.id?-1:x.id>y.id?1:0)};
}
function totals(s){
 const r=structuredClone(s.base);
 for(const e of s.events){
  const q=r.ans[e.q]??=[0,0];
  q[e.correct?0:1]++;
  r.xp+=e.points;
 }
 return r;
}
const base={xp:100,ans:{q:[2,1]}};
const A={profile:'P',generation:0,base,events:[{id:'a',q:'q',correct:true,points:10,t:200}]};
const B={profile:'P',generation:0,base,events:[{id:'b',q:'q',correct:false,points:2,t:300}]};
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('assertion failed')};
const cases=[
 ['same question',()=>eq(totals(combine(A,B)),{xp:112,ans:{q:[3,2]}})],
 ['reverse',()=>eq(combine(A,B),combine(B,A))],
 ['replay',()=>eq(combine(combine(A,B),A),combine(A,B))],
 ['distinct questions',()=>eq(totals(combine(A,{...B,events:[{id:'b',q:'r',correct:true,points:10,t:300}]})),{xp:120,ans:{q:[3,1],r:[1,0]}})],
 ['reset',()=>eq(combine(A,{...B,generation:1,base:{xp:0,ans:{}},events:[]}).generation,1)],
 ['clock skew',()=>eq(totals(combine(A,{...B,events:[{...B.events[0],t:1}]})).xp,112)],
 ['profile isolation',()=>{let rejected=false;try{combine(A,{...B,profile:'Q'})}catch(e){rejected=true}eq(rejected,true);eq(totals(A).xp,110)}],
 ['conflict',()=>{let rejected=false;try{combine(A,{...B,events:[{...A.events[0],points:99}]})}catch(e){rejected=true}eq(rejected,true)}]
]; for(const [name,test] of cases){test();console.log(name+' PASS')}
