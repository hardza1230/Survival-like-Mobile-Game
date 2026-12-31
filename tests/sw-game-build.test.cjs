// game.js per build in the service worker: same build = no download, other build = network first, wrong file never stored
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 const store=new Map(),handlers={},origin='https://game.test';let calls=[],net=null;
 const cache={match:async r=>store.get(r.url||r)?.clone(),put:async(r,v)=>{store.set(r.url,v.clone());}};
 const R=class extends Request{constructor(u,o){super(typeof u==='string'?new URL(u,origin).href:u,o);}};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{Request:R,Response,Headers,URL,Map,Blob,Promise,AbortController,clearTimeout,setTimeout:(f,ms)=>setTimeout(f,ms>=10000?400:ms/100),caches:{open:async()=>cache,match:async()=>null},fetch:async(r,o)=>{calls.push(r.url);return net(r,o);},self:{location:{origin},addEventListener:(k,fn)=>handlers[k]=fn,skipWaiting(){},clients:{claim(){}}}});
 const get=async q=>{let res;const w=[];handlers.fetch({request:new R(origin+'/game.js?v='+q),respondWith:p=>res=p,waitUntil:p=>w.push(p)});const t=await (await res).text();return {t,done:()=>Promise.all(w)};};
 const file=b=>'code '+b+'\n//# mochi-build='+b+'\n',ok=t=>async()=>new Response(t),slow=(t,ms)=>async()=>{await new Promise(r=>setTimeout(r,ms));return new Response(t);};
 net=ok(file(100));assert.equal((await get('100')).t,file(100));assert.equal(calls.length,1);
 net=async()=>{throw Error('offline');};for(const q of ['100','100&fresh=8.3.1'])assert.equal((await get(q)).t,file(100));assert.equal(calls.length,1,'same build: no network, also offline');
 net=ok(file(200));assert.equal((await get('200')).t,file(200));assert.equal(calls.length,2,'new build: downloaded');await get('200');assert.equal(calls.length,2);
 // slow line: the old copy plays after the wait, the download finishes behind it, the next launch is new and instant
 net=slow(file(300),150);let r=await get('300');assert.equal(r.t,file(200));await r.done();assert.equal((await get('300')).t,file(300));assert.equal(calls.length,3);
 // slow but alive line: the page waits for the new file instead of mixing versions
 net=async()=>new Response(new ReadableStream({async start(c){for(const x of ['code 350\n','//# mochi-','build=350\n']){await new Promise(r=>setTimeout(r,60));c.enqueue(new TextEncoder().encode(x));}c.close();}}));assert.equal((await get('350')).t,file(350));calls.length=3;net=ok('');assert.equal((await get('350')).t,file(350));assert.equal(calls.length,3);
 // a CDN that still serves the old file: played, not stored as the new build
 net=ok(file(300));assert.equal((await get('400')).t,file(300));await get('400');assert.equal(calls.length,5,'asked again until the right file arrives');net=ok(file(400));assert.equal((await get('400')).t,file(400));await get('400');assert.equal(calls.length,6);
 net=async()=>new Response('nope',{status:404});assert.equal((await get('500')).t,file(400),'error page never replaces the game');net=async()=>{throw Error('offline');};assert.equal((await get('500')).t,file(400));
 // the page is still the old one, the server already has the new file: stored once, used by both pages
 net=ok(file(450));calls=[];assert.equal((await get('420')).t,file(450));assert.equal((await get('420')).t,file(450));assert.equal((await get('450')).t,file(450));assert.equal(calls.length,1);
 // first install, no copy
 store.clear();net=ok(file(500));assert.equal((await get('500')).t,file(500));
 // build script and page agree with the worker
 const b=fs.readFileSync('scripts/build-www.mjs','utf8'),html=fs.readFileSync('index.html','utf8');assert(b.includes("//# mochi-build=' + ver"));assert(b.includes("'__APP_VERSION__'"));
 assert(html.includes("s.src='game.js';")&&html.includes("s.src+='&fresh='")&&!html.includes("fetch('version.json"),'one address per build, no 530 KB version file before the game');
 assert.equal(html.replace(/game\.js(\?v=\d+)?/g,'game.js?v=123').includes("s.src='game.js?v=123';"),true);
 console.log('Service worker game.js: per build, offline, slow line, stale CDN and error page passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
