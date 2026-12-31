// Mochi Mayhem service worker: persistent, on-demand hashed assets (v8.1.3).
// assets/*?v=<hash> = cache-first (URL เปลี่ยนเมื่อไฟล์เปลี่ยน)
// หน้า/โค้ดเกม (index.html, game.js, phaser) = network-first มี timeout → ออนไลน์ได้เวอร์ชันใหม่ทันที · เน็ตช้า/ออฟไลน์ใช้ตัวในเครื่อง
const CACHE='mochi-assets-v1', SHELL='mochi-shell-v1', SHELL_TIMEOUT=3500, FRESH_TIMEOUT=6000;
const assetPending=new Map();
// v8.3.235 คำขอที่ค้างเงียบ (เน็ตหลุด/สลับเสา/พับจอ) เคยอยู่ใน assetPending ตลอด → ทุกครั้งที่เกมขอไฟล์เดิมก็รอคำขอที่ตายแล้ว = ด่านโหลดไม่จบ
// ไม่มีข้อมูลเข้าเลย 10 วิ = ตัดแล้วขอใหม่ (รวม 3 ครั้ง) · ยังมีข้อมูลไหลอยู่ = ไม่ตัด
const ASSET_QUIET=10000, ASSET_TRIES=3;
async function liveFetch(req,onData){
  for(let n=1;;n++){
    const ctl=new AbortController();let timer;const alive=()=>{clearTimeout(timer);timer=setTimeout(()=>ctl.abort(),ASSET_QUIET);};
    try{
      alive();const res=await fetch(req,{signal:ctl.signal});
      if(!res.ok||res.status!==200||!res.body||!res.body.getReader)return res;
      onData?.();const rd=res.body.getReader(),parts=[];
      for(;;){alive();const {done,value}=await rd.read();if(done)break;parts.push(value);}
      return new Response(new Blob(parts),{status:200,statusText:res.statusText,headers:res.headers});
    }catch(e){if(!ctl.signal.aborted||n>=ASSET_TRIES)throw e;}
    finally{clearTimeout(timer);}
  }
}
async function cachedAsset(req){
  const c=await caches.open(CACHE),hit=await c.match(req);
  if(hit){const h=new Headers(hit.headers);h.set('x-mochi-cache','hit');return new Response(hit.body,{status:hit.status,headers:h});}
  if(!assetPending.has(req.url))assetPending.set(req.url,(async()=>{
    const res=await liveFetch(req);
    if(res.ok&&res.status===200){try{await c.put(req,res.clone());}catch(e){/* Storage full: still return the downloaded file. */}}
    return res;
  })().finally(()=>assetPending.delete(req.url)));
  return (await assetPending.get(req.url)).clone();
}
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
  const d=e&&e.data;if(!d||d.type!=='prune-assets'||!d.versions||typeof d.versions!=='object')return;
  const run=(async()=>{try{
    if(self.clients&&self.clients.matchAll&&(await self.clients.matchAll({type:'window'})).length>1)return;
    const c=await caches.open(CACHE);if(!c||!c.keys||!c.delete)return;
    const base=new URL('./',self.location.href||(self.location.origin+'/')).pathname;
    for(const k of await c.keys()){
      const u=new URL(k.url);if(u.origin!==self.location.origin||!u.searchParams.has('v'))continue;
      const rel=u.pathname.startsWith(base)?u.pathname.slice(base.length):u.pathname.replace(/^\/+/,'');
      if(rel.startsWith('assets/')&&d.versions[rel]!==u.searchParams.get('v'))await c.delete(k);
    }
  }catch(err){}})();
  if(e.waitUntil)e.waitUntil(run);
});
function isShell(url,req){ return req.mode==='navigate'||/\/(index\.html)?$/.test(url.pathname)||/\.(js|css|json|webmanifest)$/.test(url.pathname)&&!/\/assets\//.test(url.pathname); }
async function shellFetch(req){
  const u=new URL(req.url),c=await caches.open(SHELL), key=u.origin===self.location.origin?new Request(u.pathname.replace(/\/$/,'/index.html')):req;
  const net=fetch(req).then(res=>{ if(res&&(res.ok&&res.status===200||res.type==='opaque'))c.put(key,res.clone()).catch(()=>{}); return res; });
  const hit=await c.match(key);
  if(!hit)return net;
  return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),SHELL_TIMEOUT))]);
}
// game.js belongs to one build. index.html asks for game.js?v=<build>; build-www ends the file with the same number.
// The copy on the device is that build -> use it at once: no 5 MB download on every launch, works offline, and the browser can keep the compiled code.
// Another build -> take it from the network. Nothing arrives within FRESH_TIMEOUT, or the download dies -> play the old copy. Data is arriving -> wait for it, so a slow line does not mix an old game with a new page.
// Build numbers are build times. Only a complete file of the asked build or a newer one is stored (a browser can still hold the old page for 10 minutes after a release),
// so an old file from a slow CDN can never pass as the new one.
const BUILD_MARK=/\/\/# mochi-build=(\d+)\s*$/;
async function buildOf(res){ try{ return (BUILD_MARK.exec(await (await res.blob()).slice(-64).text())||[])[1]||''; }catch(e){ return ''; } }
function gameBuild(url){ return /\/game\.js$/.test(url.pathname)?((/^\d+/.exec(url.searchParams.get('v')||'')||[])[0]||''):''; }
async function gameFetch(url,build){
  const c=await caches.open(SHELL),key=new Request(url.pathname),hit=await c.match(key),have=hit?hit.headers.get('x-mochi-build')||'':'';
  if(hit&&have&&+have>=+build)return {response:hit};
  let coming=false;
  const net=liveFetch(new Request(url.href,{cache:'no-cache'}),()=>{coming=true;}).then(async res=>{
    if(!res||!res.ok||res.status!==200)return hit?hit.clone():res;
    const got=await buildOf(res.clone());
    if(got&&+got>=+build){ const h=new Headers(res.headers);h.set('x-mochi-build',got); try{ await c.put(key,new Response(await res.clone().blob(),{status:200,headers:h})); }catch(e){/* Storage full: still play the downloaded file. */} }
    return res; });
  if(!hit)return {response:await net};
  return {response:await Promise.race([net.catch(()=>hit.clone()),new Promise(r=>setTimeout(()=>{if(!coming)r(hit.clone());},FRESH_TIMEOUT))]),work:net.catch(()=>{})};
}
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin){ if(url.hostname==='cdn.jsdelivr.net')e.respondWith(shellFetch(req)); return; }   // v6.87.1 Supabase SDK
  if(/\/assets\//.test(url.pathname)&&!url.searchParams.has('v')){ e.respondWith(shellFetch(req)); return; }   // v6.87.1 ภาพหน้าโหลด/CSS ที่ไม่มี ?v
  const isAsset=(/\/assets\//.test(url.pathname)&&url.searchParams.has('v'));
  if(/\/version\.json$/.test(url.pathname)){ e.respondWith(fetch(req,{cache:'no-store'}).catch(()=>caches.match(req,{ignoreSearch:true}).then(h=>h||Response.error()))); return; }   // v7.8.104 เช็คเวอร์ชันต้องไปเน็ตเสมอ
  const build=gameBuild(url);
  if(build){ const run=gameFetch(url,build); e.respondWith(run.then(r=>r.response)); e.waitUntil(run.then(r=>r.work,()=>{})); return; }
  if(url.searchParams.has('fresh')){ e.respondWith(caches.open(SHELL).then(async c=>{ const key=new Request(url.pathname),hit=await c.match(key);
      const net=fetch(req,{cache:'no-store'}).then(res=>{ if(res&&res.ok)c.put(key,res.clone()).catch(()=>{}); return res; });
      if(!hit)return net.catch(()=>Response.error());
      return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),FRESH_TIMEOUT))]); })); return; }   // v7.9.14 มีเวอร์ชันใหม่: รอเน็ตได้ไม่เกิน 6 วิ แล้วเล่นตัวในเครื่องไปก่อน (โหลดต่อเบื้องหลัง ครั้งหน้าได้ของใหม่)   // v7.8.104 มีเวอร์ชันใหม่ = รอโหลดจากเน็ตให้จบ
  if(!isAsset){ if(isShell(url,req))e.respondWith(shellFetch(req)); return; }
  const response=cachedAsset(req);e.respondWith(response);e.waitUntil(response.then(()=>{},()=>{}));
});
