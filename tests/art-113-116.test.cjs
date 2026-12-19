// v8.3.168 art orders 113 (mission foe deaths) · 114 (special monsters) · 115 (Greed/Oath) · 116 (situation + side-mission foes)
const fs=require('fs'),assert=require('assert'),vm=require('vm'),crypto=require('crypto');
const R=__dirname+'/../',g=fs.readFileSync(R+'game.js','utf8');
const REN=k=>k.replace(/^sb_hunter_/,'side_b_hunter_').replace(/^sb_soul_death$/,'side_b_soul_death');
const fx=new Function(g.match(/const ASSET_FX = \{[\s\S]*?\n\};/)[0].replace('const ASSET_FX =','return'))();
for(const [b,n] of [['deaths113',13],['special114',9],['foes116',22],['greed115',11]]){
  const rows=JSON.parse(fs.readFileSync(R+`assets/incoming/${b}/MANIFEST.json`,'utf8'));
  assert.strictEqual(rows.length,n,b+' rows');
  for(const r of rows){
    const src=fs.readFileSync(R+`assets/incoming/${b}/${r.file}`);
    assert.strictEqual(src.length,r.bytes,r.key); assert.strictEqual(crypto.createHash('sha256').update(src).digest('hex'),r.sha256,r.key);
    const out=R+`assets/art/${b}/${r.key}.webp`,w=fs.readFileSync(out);
    assert(w.slice(0,4).toString()==='RIFF'&&w.slice(8,12).toString()==='WEBP',out);
    assert(g.includes(`'assets/art/${b}/${r.key}.webp'`),'literal url '+r.key);
    if(b==='greed115'&&r.frameCount===1)continue;
    const d=fx[REN(r.key)]; assert(d,'ASSET_FX '+REN(r.key));
    assert(d.fw===r.frameWidth&&d.fh===r.frameHeight&&d.frames===r.frameCount&&!!d.loop===!!r.loop,'grid '+r.key);
  }
}
// loading class: stage, never boot
const fnSrc=n=>{ const i=g.indexOf('function '+n+'('); return g.slice(i,g.indexOf('\n',i)); };
assert(g.includes("if(/^(?:sp114|fo116|gr115|sc117)_/.test(k))return 'stage';"),'stage class for 114/115/116');
assert(/\|hs85\|hh85\|mc86\|hn87\|hh87\|/.test(g)&&/k\.startsWith\('side_b_'\)/.test(fnSrc('artClass')),'113 keys ride existing stage classes');
// hooks
const has=(s,m)=>assert(g.includes(s),m);
has("this.artFollowWant?.([s._act,s._die]);",'artFollow fetches attack/death sheets');
has("this.specialFoeArt?.(e,'sp114_fog_wraith',72,()=>e._fogWraith);",'Fog Wraith');
has("this.specialFoeArt?.(t,'sp114_gold_thief',100,()=>t._thief);",'Golden Thief');
has("this.artFx?.('sp114_gold_thief_escape',e.x,e.y,ov._px)",'Thief escape sheet, no death');
has("T.foes.push(e); this.specialFoeArt?.(e,'sp114_shadow_twin',100,()=>this._twist===T);",'Shadow Twin');
for(const [k,px] of [['fo116_commander',100],['fo116_juggernaut',130],['fo116_splitter',90],['fo116_splitter_mini',55],['fo116_mine_layer',70],['fo116_shield_bearer',100],['fo116_wisp_raider',75]])has(`'${k}',${px},`,k);
has("this.specialFoeArt?.(e,'fo116_crack_crawler',type==='tank'?90:75,",'Crack Crawler');
has("this.artSpr?.('fo116_sugar_mine',foe.x,foe.y,40,0,{sig:false,feet:false,depth:-986})||this.camWorld(this.add.circle(foe.x,foe.y,14,",'sugar mine + old circle fallback');
has("iconKey:'gr115_'+d.id,",'greed icon'); has("iconKey:'gr115_oath_'+d.id,",'oath icon'); has("iconKey:'gr115_oath_refuse',",'refuse icon');
has("this.artFx?.('gr115_fx_greed_take',p.x,p.y,150);",'greed take fx'); has("this.artFx?.('gr115_fx_oath_seal',p.x,p.y,190); this.oathAura?.();",'oath seal + aura');
has("this._artEpoch=(this._artEpoch||0)+1; this.oathAuraClear?.();",'aura cleared at run end');
// specialFoeArt behaviour: attach when loaded, load + fallback when not
const m=n=>{ const i=g.indexOf('\n  '+n+'(')+3,re=/\n  [a-zA-Z0-9_]+\([^)]*\)\{/g; re.lastIndex=i+5; const e=re.exec(g); return g.slice(i,e.index).replace(/\s*\/\*[^*]*\*\/\s*$/,''); };
const P=vm.runInNewContext('({'+[m('specialFoeArt'),m('artFollowWant')].join(',\n')+'})',{ASSET_FX:fx});
const mk=(have)=>{ const S=Object.create(P); S._artEpoch=1; S.loaded=[]; S.follow=[]; S.time={now:0}; S.realTex=k=>have.has(k);
  S.artFollow=(e,k,px)=>{ S.follow.push([k,px]); return {}; }; S.ensureGroup=(f,done)=>{ S.loaded.push(Object.keys(fx).filter(f)); S.done=done; }; return S; };
const E=()=>({active:true,alpha:1,setAlpha(a){this.alpha=a;}});
{ const S=mk(new Set(['fo116_commander'])),e=E(); assert.strictEqual(S.specialFoeArt(e,'fo116_commander',100),true); assert.deepStrictEqual(S.follow,[['fo116_commander',100]]); assert(e.alpha<.05,'base hidden under art'); }
{ const have=new Set(),S=mk(have),e=E(); assert.strictEqual(S.specialFoeArt(e,'fo116_juggernaut',130),false); assert.deepStrictEqual(S.loaded[0],['fo116_juggernaut'],'loads on demand'); assert.strictEqual(e.alpha,1,'tinted base stays until art arrives');
  have.add('fo116_juggernaut'); S.done(); assert.deepStrictEqual(S.follow,[['fo116_juggernaut',130]],'attached when loaded'); }
{ const have=new Set(),S=mk(have),e=E(); S.specialFoeArt(e,'fo116_splitter',90,()=>false); have.add('fo116_splitter'); S.done(); assert.strictEqual(S.follow.length,0,'stale spawn not dressed'); }
{ const S=mk(new Set()); assert.strictEqual(S.specialFoeArt(E(),'nope',90),false); assert.strictEqual(S.loaded.length,0,'unknown key = fallback only'); }
{ const S=mk(new Set()); assert.strictEqual(S.artFollowWant(['side_b_hunter_r_death','x_missing']),1); assert.strictEqual(S.artFollowWant(['side_b_hunter_r_death']),0,'throttled'); }
console.log('art-113-116: ok');
