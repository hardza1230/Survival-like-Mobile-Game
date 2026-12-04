// v8.3.87 Orders 106 (crownless Fall 14 + Sprout 3) and 107 (weekly event icons + festival snow/garland): MANIFEST-verified, packed WebP, lazy keys, hooks with fallback.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const ctx={window:{},navigator:{deviceMemory:8},localStorage:{getItem(){return null;}},STAGE_DECOR:{}};vm.createContext(ctx);
vm.runInContext(src.slice(src.indexOf('const ASSET_IMAGES ='),src.indexOf('class Boot extends'))+';this.r={ASSET_IMAGES,artClass,bootKeep,TEMPLE_UI,EVENT_ART_KEYS};',ctx);
const {ASSET_IMAGES,artClass,bootKeep,TEMPLE_UI,EVENT_ART_KEYS}=ctx.r;
const check=(kit,dir,skip)=>{ const man=JSON.parse(fs.readFileSync(kit+'MANIFEST.json','utf8')); let n=0;
  for(const a of man){ const b=fs.readFileSync(kit+a.file); assert.equal(b.length,a.bytes,a.key); assert.equal(hash(b),a.sha256,a.key); if(skip&&skip.test(a.key))continue;
    const url=dir+a.key+'.webp',w=fs.readFileSync(url); assert.equal(w.subarray(8,12).toString(),'WEBP',a.key); assert.equal(ASSET_IMAGES[a.key],url,a.key+' registered'); assert(src.includes("'"+url+"'"),'literal url '+a.key);
    assert.equal(bootKeep(a.key),false); assert.equal(artClass(a.key,url),'menu',a.key+' lazy, never boot'); n++; } return n; };
assert.equal(check('assets/incoming/boss_aftermath106/','assets/art/story/boss106/',/^icon106_/),17);
assert.equal(check('assets/incoming/events107/','assets/art/events107/'),11);
assert.deepEqual([...TEMPLE_UI.vfx_ev_snow].join(),'180,320,4,');
assert.equal(EVENT_ART_KEYS.length,11);
// Hooks: cutscene picks cs106 when registered (tint only on the cs61 stopgap), texture drop includes cs106_
assert(src.includes("fall=new106?f106:'cs61_b'+n+'_fall'")&&src.includes("on=A(s106)?s106:'cs61_ch'"),'cs106 with cs61 fallback');
assert(src.includes('...(new106?{}:{tint:BOSS_FALL_TINT})'),'no tint on real art');
assert(src.includes('/^(cs_|cs61_|cs106_|vfx_cs61_'),'cs106 dropped after playing');
// Event UI: icons with emoji fallback, festival snow + garland, lazy loader
assert(src.includes("if(!this.evIcon('ic_side_event',")&&src.includes("const hi=this.evIcon('ev_'+ev.id,"),'icons with fallback');
assert(src.includes("this.realTex?.('ic_ev_cookie')"),'cookie icon in the shop');
assert(src.includes('this.lobbyFestival?.();')&&src.includes("Events.festival())return;"),'festival only');
assert(/loadEventArt\(\)\{ if\(this\._evArt/.test(src));
// evIcon returns null when art is missing → emoji fallback
const m=src.slice(src.indexOf('  evIcon(k,x,y,s){'),src.indexOf('  lobbyFestival(){')); const c2={}; vm.createContext(c2); vm.runInContext('var K={'+m+'};',c2);
assert.equal(c2.K.evIcon.call({realTex:()=>false},'ev_lucky',0,0,10),null);
console.log('art106-107 OK');
