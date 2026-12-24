// v8.3.169 art order 117: one face per situation card (46 SIT_POOL + 4 SITU_SPECIAL), emoji fallback
const fs=require('fs'),assert=require('assert'),vm=require('vm'),crypto=require('crypto');
const R=__dirname+'/../',g=fs.readFileSync(R+'game.js','utf8');
const rows=JSON.parse(fs.readFileSync(R+'assets/incoming/sitcards117/MANIFEST.json','utf8'));
const fx=new Function(g.match(/const ASSET_FX = \{[\s\S]*?\n\};/)[0].replace('const ASSET_FX =','return'))();
for(const r of rows){ const b=fs.readFileSync(R+'assets/incoming/sitcards117/'+r.file); assert.strictEqual(b.length,r.bytes,r.key); assert.strictEqual(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key);
  const w=fs.readFileSync(R+`assets/art/sitcards117/${r.key}.webp`); assert(w.slice(8,12).toString()==='WEBP',r.key);
  const d=fx[r.key]; assert(d&&d.fw===192&&d.fh===192&&d.frames===r.cells.length&&!d.loop,'ASSET_FX '+r.key); assert(g.includes(`'assets/art/sitcards117/${r.key}.webp'`),'literal url'); }
assert(g.includes("if(/^(?:sp114|fo116|gr115|sc117)_/.test(k))return 'stage';"),'stage-lazy, not boot');
// every card id has a cell, matching the MANIFEST order
const grab=n=>{ const i=g.indexOf('const '+n+'='); let j=g.indexOf('[',i),d=0; for(let k=j;;k++){ if(g[k]==='[')d++; else if(g[k]===']'&&!--d)return g.slice(j,k+1); } };
const ctx={}; vm.runInNewContext('this.P='+grab('SIT_POOL')+';this.S='+grab('SITU_SPECIAL')+';'+g.match(/const SIT_CARD_ART=[^\n]+/)[0]+'\n'+g.match(/function sitCardArt\([^\n]+/)[0]+'\nthis.A=SIT_CARD_ART;this.f=sitCardArt;',ctx);
const ids=[...ctx.P.map(s=>s.id),...ctx.S.map(s=>s.id)]; assert.strictEqual(ids.length,49);
for(const id of ids)assert(ctx.A[id],'cell for '+id);
for(const r of rows)r.cells.forEach((id,i)=>ctx.A[id]&&assert.deepStrictEqual([...ctx.A[id]],[r.key,i],id));
assert.strictEqual(ctx.f('nope'),null);
// hooks
const has=(s,m)=>assert(g.includes(s),m);
has("art:typeof sitCardArt==='function'?sitCardArt(sit.id):null}",'deal label carries art'); has("art:typeof sitCardArt==='function'?sitCardArt(sp.id):null}",'special label carries art');
has("sa=lab&&lab.art&&this.realTex?.(lab.art[0])&&this.add.image?lab.art:null,em=sa?this.add.image(0,-chh*.14,sa[0],sa[1]).setDisplaySize(cw*.76,cw*.76):fi>=0&&",'card face uses art, else old face/emoji');
has("if(!this.sitCardPrep?.(deal,show))show();",'deal waits for sheets'); has("this.sitCardFree?.(deal);",'sheets freed after the deal');
has("art:typeof sitCardArt==='function'?sitCardArt(s.id):null,name:s.name",'Atlas info'); has("(k.startsWith('ma89_')||k.startsWith('sc117_'))",'Atlas loads sheets');
has("if(ci.art&&this.realTex?.(ci.art[0]))this.menu.add(",'Atlas row art, else emoji');
// sitCardPrep: loads only missing sheets, fires once (load or timeout)
const m=n=>{ const i=g.indexOf('\n  '+n+'(')+3,re=/\n  [a-zA-Z0-9_]+\([^)]*\)\{/g; re.lastIndex=i+5; return g.slice(i,re.exec(g).index); };
const P=vm.runInNewContext('({'+[m('sitCardKeys'),m('sitCardPrep')].join(',\n')+'})',{ASSET_FX:fx});
const S=Object.create(P); let n=0,loadDone,timer; const pin=new Set(); S._stagePinned=pin; S.realTex=k=>k==='sc117_common'; S.ensureGroup=(f,done)=>{ S.want=Object.keys(fx).filter(f); loadDone=done; }; S.time={delayedCall:(ms,f)=>{ timer=f; }};
const deal={labels:{0:{art:['sc117_common',3]},1:{art:['sc117_epic',10]},2:{name:'Combat'}}};
assert.deepStrictEqual([...S.sitCardKeys(deal)].sort(),['sc117_common','sc117_epic']);
assert.strictEqual(S.sitCardPrep(deal,()=>n++),true); assert.deepStrictEqual([...S.want],['sc117_epic'],'only missing sheet'); assert(pin.has('sc117_common')&&pin.has('sc117_epic'),'pinned during deal');
loadDone(); timer(); assert.strictEqual(n,1,'show once');
S.realTex=()=>true; assert.strictEqual(S.sitCardPrep(deal,()=>n++),false,'all loaded = show now');
console.log('sitcards117-art: ok');
