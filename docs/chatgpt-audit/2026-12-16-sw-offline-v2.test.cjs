// [ChatGPT] 2026-12-16. Run: node 2026-12-16-sw-offline-v2.test.cjs
// Synthetic Node VM; no browser, production traffic, Firebase or physical device.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '2026-12-16-sw-offline-candidate-v2.js'), 'utf8');
const scope = 'https://test.invalid/korkort-family/';
const version = 'kf-pwa-audit-162-v2';
const response = (body, status = 200, type = 'application/javascript') => new Response(body, {status, headers:{'content-type':type}});
const url = value => new URL(typeof value === 'string' ? value : value.url, scope).href;
function environment() {
  const handlers = {};
  const databases = new Map();
  let network = async () => { throw Error('offline'); };
  let failOpen = false, failPut = false, failMatch = false, failInstall = false, skipped = false, claimed = false;
  function database(name) {
    if (!databases.has(name)) databases.set(name, new Map());
    return databases.get(name);
  }
  const caches = {
    async open(name) {
      if (failOpen) throw Error('open');
      const map = database(name);
      return {
        async match(key) { if (failMatch) throw Error('match'); return map.get(url(key))?.clone(); },
        async put(key, r) { if (failPut) throw Error('quota'); map.set(url(key), r.clone()); },
        async addAll(files) {
          if (failInstall) throw Error('precache');
          for (const file of files) map.set(url(file), response('precache:' + file, 200, file.endsWith('.html') || file === './' ? 'text/html' : 'application/javascript'));
        }
      };
    },
    async keys() { return [...databases.keys()]; },
    async delete(name) { return databases.delete(name); }
  };
  const self = {registration:{scope}, addEventListener:(name, fn) => handlers[name]=fn,
    skipWaiting:async()=>{skipped=true;}, clients:{claim:async()=>{claimed=true;}}};
  vm.runInNewContext(source, {self, caches, fetch:(...args)=>network(...args), URL, Response, Set});
  const seed = (key,r,name=version) => database(name).set(url(key),r);
  const stored = key => database(version).get(url(key));
  async function fetchEvent(key, opts={}) {
    let result;
    handlers.fetch({request:{url:url(key),method:'GET',mode:'cors',destination:'script',headers:new Headers(),...opts},
      respondWith(p){result=p;}});
    return await result;
  }
  async function lifecycle(name) {
    let task;
    handlers[name]({waitUntil(p){task=p;}});
    return await task;
  }
  return {seed,stored,databases,fetchEvent,lifecycle,
    network:fn=>network=fn, failOpen:()=>failOpen=true,failPut:()=>failPut=true,failMatch:()=>failMatch=true,
    failInstall:()=>failInstall=true,skipped:()=>skipped,claimed:()=>claimed};
}
const tests = [];
function check(id, fn) { tests.push([id,fn]); }
const body = async r => await r.text();
check('OFF-V2-01 install precaches shell and questions', async()=>{const e=environment();await e.lifecycle('install');assert(e.skipped());assert(e.stored('index.html'));assert(e.stored('questions-b34.js'));assert(e.stored('core.js'));});
check('OFF-V2-02 failed installation does not skip waiting',async()=>{const e=environment();e.failInstall();await assert.rejects(e.lifecycle('install'));assert.equal(e.skipped(),false);});
check('OFF-V2-03 activation only removes old audit cache',async()=>{const e=environment();for(const n of [version,'kf-pwa-audit-161-v1','kf-pwa-162','unrelated','kf-pwa-audit-other'])e.seed('index.html',response('x'),n);await e.lifecycle('activate');assert.deepEqual([...e.databases.keys()].sort(),[version,'kf-pwa-162','unrelated','kf-pwa-audit-other'].sort());assert(e.claimed());});
check('OFF-V2-04 valid same-origin asset cached',async()=>{const e=environment();e.network(async()=>response('new'));assert.equal(await body(await e.fetchEvent('core.js')),'new');assert.equal(await body(e.stored('core.js')),'new');});
check('OFF-V2-05 HTTP 404 not cached',async()=>{const e=environment();e.seed('core.js',response('old'));e.network(async()=>response('missing',404));assert.equal((await e.fetchEvent('core.js')).status,404);assert.equal(await body(e.stored('core.js')),'old');});
check('OFF-V2-06 HTTP 500 preserves cached asset',async()=>{const e=environment();e.seed('core.js',response('old'));e.network(async()=>response('error',500));assert.equal(await body(await e.fetchEvent('core.js')),'old');assert.equal(await body(e.stored('core.js')),'old');});
check('OFF-V2-07 offline versioned asset uses precache',async()=>{const e=environment();e.seed('core.js',response('old'));assert.equal(await body(await e.fetchEvent('core.js?v=162')),'old');});
check('OFF-V2-08 wrong version does not alias precache',async()=>{const e=environment();e.seed('core.js',response('old'));assert.equal((await e.fetchEvent('core.js?v=163')).status,503);});
check('OFF-V2-09 arbitrary query does not alias precache',async()=>{const e=environment();e.seed('core.js',response('old'));assert.equal((await e.fetchEvent('core.js?x=162')).status,503);});
check('OFF-V2-10 offline navigation gets HTML shell',async()=>{const e=environment();e.seed('index.html',response('shell',200,'text/html'));assert.equal(await body(await e.fetchEvent('./?view=home',{mode:'navigate',destination:'document'})),'shell');});
check('OFF-V2-11 missing script never receives HTML shell',async()=>{const e=environment();e.seed('index.html',response('shell',200,'text/html'));const r=await e.fetchEvent('missing.js');assert.equal(r.status,503);assert.equal(r.headers.get('content-type'),'text/plain');});
check('OFF-V2-12 cache open failure does not block online asset',async()=>{const e=environment();e.failOpen();e.network(async()=>response('online'));assert.equal(await body(await e.fetchEvent('core.js')),'online');});
check('OFF-V2-13 cache write failure does not block online asset',async()=>{const e=environment();e.failPut();e.network(async()=>response('online'));assert.equal(await body(await e.fetchEvent('core.js')),'online');});
check('OFF-V2-14 cache read failure returns controlled offline response',async()=>{const e=environment();e.failMatch();assert.equal((await e.fetchEvent('core.js')).status,503);});
check('OFF-V2-15 HTML masquerading as script does not overwrite',async()=>{const e=environment();e.seed('core.js',response('old'));e.network(async()=>response('html',200,'text/html'));assert.equal(await body(await e.fetchEvent('core.js')),'old');assert.equal(await body(e.stored('core.js')),'old');});
check('OFF-V2-16 allowed external asset cached once',async()=>{const e=environment();const key='https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js';let calls=0;e.network(async()=>{calls++;return response('module');});assert.equal(await body(await e.fetchEvent(key)),'module');assert.equal(await body(await e.fetchEvent(key)),'module');assert.equal(calls,1);});
check('OFF-V2-17 external 500 not saved',async()=>{const e=environment();const key='https://fonts.googleapis.com/css2';e.network(async()=>response('error',500));assert.equal((await e.fetchEvent(key)).status,500);assert.equal(e.stored(key),undefined);});
check('OFF-V2-18 external opaque response not saved',async()=>{const e=environment();const key='https://fonts.gstatic.com/font.woff2';const opaque={ok:false,status:0,type:'opaque'};e.network(async()=>opaque);assert.equal(await e.fetchEvent(key),opaque);assert.equal(e.stored(key),undefined);});
check('OFF-V2-19 non-allowed external host bypasses worker',async()=>{const e=environment();assert.equal(await e.fetchEvent('https://other.invalid/core.js'),undefined);});
check('OFF-V2-20 other same-origin path bypasses worker',async()=>{const e=environment();assert.equal(await e.fetchEvent('https://test.invalid/other/core.js'),undefined);});
check('OFF-V2-21 non-GET and range bypass worker',async()=>{const e=environment();assert.equal(await e.fetchEvent('core.js',{method:'POST'}),undefined);assert.equal(await e.fetchEvent('core.js',{headers:new Headers({range:'bytes=0-10'})}),undefined);});
check('OFF-V2-22 external offline miss yields 503',async()=>{const e=environment();assert.equal((await e.fetchEvent('https://fonts.googleapis.com/css2')).status,503);});
check('OFF-V2-23 500 navigation uses precached shell',async()=>{const e=environment();e.seed('index.html',response('shell',200,'text/html'));e.network(async()=>response('error',500));assert.equal(await body(await e.fetchEvent('./?view=home',{mode:'navigate',destination:'document'})),'shell');});
check('OFF-V2-24 206 response not cached',async()=>{const e=environment();e.network(async()=>response('partial',206));assert.equal((await e.fetchEvent('core.js')).status,206);assert.equal(e.stored('core.js'),undefined);});
(async()=>{let passed=0;for(const [id,test] of tests){try{await test();passed++;console.log('PASS '+id);}catch(err){console.error('FAIL '+id,err);process.exitCode=1;}}console.log(passed+'/'+tests.length+' synthetic tests passed');})();
