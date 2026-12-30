// [ChatGPT] 2026-12-30 — nested JSON canonicalization candidate, isolated.
// Extends flat test blob 52ea78d51f93d8c19efc5f8e7414258f20f4479e.
// main core.js read-only blob ace6fb1da02518b8b823d097cffede45ee155370.
function canonical(v){
 if(v===null||typeof v==="string"||typeof v==="boolean")return JSON.stringify(v);
 if(typeof v==="number"&&Number.isFinite(v))return JSON.stringify(v);
 if(Array.isArray(v)){if(Object.keys(v).length!==v.length)throw Error("array");return "["+Array.from(v,canonical).join(",")+"]";}
 if(v&&typeof v==="object"&&Object.getPrototypeOf(v)===Object.prototype)return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canonical(v[k])).join(",")+"}";
 throw Error("non-JSON");
}
const a={id:"e",payload:{score:10,answers:[{id:"q",ok:true},null]}};
const b={payload:{answers:[{ok:true,id:"q"},null],score:10},id:"e"};
const rejects=v=>{try{canonical(v);return false}catch{return true}};
const tests=[canonical(a)===canonical(b),canonical(a)!==canonical({...b,payload:{...b.payload,score:2}}),canonical(a)!==canonical({...b,payload:{...b.payload,answers:[null,{ok:true,id:"q"}]}}),rejects({x:undefined}),rejects({x:NaN}),rejects(new Array(2)),canonical({["__proto__"]:1})==='{"__proto__":1}'];
if(!tests.every(Boolean))throw Error("assert");
 // 7/7 isolated assertions; JSON data only, not a full event schema validator.
 // No integration, Firebase, browser or physical iOS test. Preserve pending events on conflict.
 // [ChatGPT]