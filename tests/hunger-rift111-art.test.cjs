// v8.3.134 art order 111 Hunger Rift: 4 unique boss sheets, stone icons, 4 floors, hazard VFX, Rift header.
// Packed WebP present · keys registered with literal URLs · lazy (stage/menu, never boot) · art used when loaded, old visuals kept as fallback
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');const root=__dirname+'/..',s=fs.readFileSync(root+'/game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
function fn(name){const at=s.indexOf('function '+name+'(');assert(at>=0,name);let i=s.indexOf('{',at),dep=0;for(;i<s.length;i++){if(s[i]==='{')dep++;else if(s[i]==='}'&&--dep===0)break;}return s.slice(at,i+1);}
const man=JSON.parse(fs.readFileSync(root+'/assets/incoming/hunger_rift111/MANIFEST.json','utf8'));assert.equal(man.length,14);
for(const m of man){const src=fs.readFileSync(root+'/assets/incoming/hunger_rift111/'+m.file);assert.equal(crypto.createHash('sha256').update(src).digest('hex'),m.sha256,m.key);
  const u='assets/art/hunger_rift111/'+m.key+'.webp',b=fs.readFileSync(root+'/'+u);assert.equal(b.slice(0,4).toString(),'RIFF',m.key);assert.equal(b.slice(8,12).toString(),'WEBP');assert(s.includes("'"+u+"'"),'literal url '+m.key);}
for(const c of 'yrbg'){assert(s.includes("boss_hr_"+c+":{url:'assets/art/hunger_rift111/boss_hr_"+c+".webp',frame:320}"));assert(s.includes("hr_floor_"+c+":'assets/art/hunger_rift111/hr_floor_"+c+".webp'"));}
assert(s.includes("vfx_hr_lava:{url:'assets/art/hunger_rift111/vfx_hr_lava.webp',fw:192,fh:192,frames:12"));assert(s.includes("vfx_hr_shard:{url:'assets/art/hunger_rift111/vfx_hr_shard.webp',fw:192,fh:192,frames:8"));assert(s.includes("vfx_hr_roots:{url:'assets/art/hunger_rift111/vfx_hr_roots.webp',fw:192,fh:192,frames:8"));
// lazy: stage for run art, menu for icons/header (never boot)
const ac=vm.runInNewContext('('+fn('artClass').replace(/if\(k==='hr_icons'\|\|k==='hr_gate_header'\)return 'menu';.*$/s,"if(k==='hr_icons'||k==='hr_gate_header')return 'menu'; return null; })"),{bootKeep:()=>false});
for(const k of ['boss_hr_y','hr_floor_g','vfx_hr_lava','vfx_hr_honey_pool'])assert.equal(ac(k,'x'),'stage',k);for(const k of ['hr_icons','hr_gate_header'])assert.equal(ac(k,'x'),'menu',k);
// run: load only the chosen colour; floor art replaces the tint; pins after load
const ctx={Math,GATE_RULE:{honey:{r:80},lava:{r:80},shards:{r:56},roots:{r:66}},hrDef:k=>({k,rule:{y:'honey',r:'lava',b:'shards',g:'roots'}[k]})};
const G=vm.runInNewContext('(class G{'+['gateArtKeys','gateArtLoad','gateFloor','gateArtPose','gateArtTick','gateBossSetup'].map(method).join('\n')+'})',ctx);
const g=new G();assert.deepEqual([...g.gateArtKeys('b')],['boss_hr_b','hr_floor_b','vfx_hr_shard']);assert.deepEqual([...g.gateArtKeys('y')],['boss_hr_y','hr_floor_y','vfx_hr_honey_pool']);
const have=new Set();g.realTex=k=>have.has(k);let loaded=null;g.ensureGroup=(f,done,o)=>{loaded=['boss_hr_g','hr_floor_g','vfx_hr_roots','boss_hr_y'].filter(f);assert(o.all&&o.fx);loaded.forEach(k=>have.add(k));done();};
const tile={tileScaleX:1.12,clearTint(){this.t=0},setTexture(k){this.k=k}};g.bgTile=tile;g._stagePinned=new Set();const run={k:'g'};g._gateRun=run;
assert.equal(g.gateFloor(run),false,'no art yet → caller keeps the tint');g.gateArtLoad(run);assert.deepEqual(loaded,['boss_hr_g','hr_floor_g','vfx_hr_roots'],'only the chosen colour');assert.equal(tile.k,'hr_floor_g');assert.equal(tile.tileScaleX,.8);assert(g._stagePinned.has('boss_hr_g'),'pinned for the boss later');
// boss: art sheet, scale .72, no ink · without art: old tinted boss + ink
const mk=()=>({hp:1000,active:true,frame:{name:0},setTexture(k,f){this.tex=k;this.texture={key:k};this.f=f},setFrame(f){this.f=f;this.frame={name:f}},setTint(c){this.tint=c},clearTint(){this.tint=null},setScale(v){this.sc=v},setCircle(){},anims:{stop(){}}});
Object.assign(ctx,{hrDef:()=>({em:'🟢',boss:'The Hungry Tree',tint:0x9be36a,rule:'roots'}),GATE_BOSS_HP:1.5});let ink=0;g.applyBossInk=()=>ink++;g.bossIntro=()=>{};g.rubyVoiceReact=()=>{};
const b=mk();g.gateBossSetup(b);assert.equal(b.tex,'boss_hr_g');assert.equal(b._gateArt,'boss_hr_g');assert.equal(b.sc,.72);assert.equal(b.tint,null);assert.equal(ink,0);assert.equal(b.maxhp,1500);
run.k='r';const b2=mk();g.gateBossSetup(b2);assert.equal(b2.tex,undefined);assert.equal(b2.tint,0x9be36a,'fallback tint');assert.equal(ink,1);
// pose driver: attack → 3 then recover 4 → idle 0/1; enraged → 6; texture kept even if something swaps it
g.boss=b;g.state='play';b.maxhp=1500;b.hp=1500;g.gateArtPose(b,3,300);assert.equal(b.f,3);g.gateArtTick(.31);assert.equal(b.f,4);g.gateArtTick(.2);g.gateArtTick(.01);assert([0,1].includes(b.f));
b._enraged=true;g.gateArtTick(.4);assert.equal(b.f,6);b.texture={key:'boss3'};g.gateArtTick(.1);assert.equal(b.tex,'boss_hr_g','sheet restored');b.hp=1400;g.gateArtTick(.1);assert.equal(b.f,5,'hurt flash');
// hooks route to the art and keep fallbacks
assert(method('bossPose').includes('if(b?._gateArt){ this.gateArtPose?.(b,frame,ms); return; }'));assert(method('applyBossInk').includes('e._gateArt'));assert(s.includes('this.tickBossInk?.(delta/1000);this.gateArtTick?.(delta/1000);'));
const t=method('gateTick');assert(t.includes("this.realTex?.('vfx_hr_honey_pool')?")&&t.includes('this.add.circle(x,y,R.r,C.tint,.28)'),'honey art + circle fallback');assert(t.includes("this.artFx?.(fk,x,y,(R.r||70)*2)"));
assert(method('gateSetupRun').includes('if(!this.gateFloor?.(G))try{ this.bgTile?.setTint?.(C.tint); }catch(e){} this.gateArtLoad?.(G);'));
const bg=method('buildGate');assert(bg.includes("this.loadGateArt?.()")&&bg.includes("'hr_gate_header'")&&bg.includes("'hr_icons',4+i"));assert(s.includes("else T(y+26,HR_COLORS.map(C=>C.em+'🪨'+H.stone[C.k])"),'event card emoji fallback');
console.log('hunger-rift111-art ok');

// Side Mission Art Pack A. All 36 cells are 40 px, and the board loads on demand.
{
  let size=0;
  for(const [k,w,h,type] of [['side_a_icons',240,240,'stage'],['side_a_board',600,320,'menu']]){
    const u='assets/art/side_a/'+k+'.webp',b=fs.readFileSync(root+'/'+u);
    assert(s.includes("'"+u+"'"));assert.equal(ac(k,u),type);
    assert.equal(b.toString('ascii',8,16),'WEBPVP8X');
    assert.equal(1+b.readUIntLE(24,3),w);assert.equal(1+b.readUIntLE(27,3),h);
    size+=b.length;
  }
  assert(size<=500000);
  assert(s.includes("side_a_icons:{url:'assets/art/side_a/side_a_icons.webp',frame:40}"));
  const Menu=vm.runInNewContext('(class Menu{'+method('loadGateArt')+'})'),m=new Menu();
  let loaded;
  m.realTex=()=>false;m.ensureGroup=(accept,done)=>{loaded=['side_a_icons','side_a_board'].filter(accept);done();};
  m.loadGateArt();assert.deepEqual(loaded,['side_a_icons']);
  m._seedPage='seed';m.loadGateArt();assert.deepEqual(loaded,['side_a_icons','side_a_board']);
  for(const name of ['buildSeedPage','buildSideGates','offerJewel','kitchenStart','g2OvenOpen','sideTag'])assert(method(name).includes('side_a_icons'),name);
}

// Pack B. Gate body geometry is inherited. Each selected character loads independently.
{
  const keys=['seed','pantry','hunt','soul',...[...'roygbpk'].map(k=>'hunter_'+k)];
  let bytes=0;
  for(const [i,k] of keys.entries()){
    const url='assets/art/side_b/sb_'+k+'.webp',frame=i<3?320:i===3?208:160;
    const raw=fs.readFileSync(root+'/'+url);
    bytes+=raw.length;
    assert(s.includes("side_b_"+k+":{url:'"+url+"',frame:"+frame+"}"));
    assert.equal(ac('side_b_'+k,url),'stage');
    assert.equal(raw.toString('ascii',8,16),'WEBPVP8X');
    assert.equal(raw.readUIntLE(24,3)+1,frame*4);
    assert.equal(raw.readUIntLE(27,3)+1,frame*(i<3?2:4));
  }
  assert(bytes<=3000000);
  const defs=s.slice(s.indexOf('const RIFT_HUNTERS='),s.indexOf('function sideWallet('));
  ctx.hrDef=vm.runInNewContext(defs+';k=>SIDE_GATES.find(v=>v.k===k)');
  for(const k of ['seed','pantry','hunt1','hunt2','hunt3','hunt4']){
    const art='side_b_'+k.replace(/\d/,'');
    assert.equal(g.gateArtKeys(k)[0],art);
    have.add(art);g._gateRun={k,d:5};const actor=mk();g.gateBossSetup(actor);
    assert.equal(actor.tex,art);assert.equal(actor.tint,null);assert.equal(actor.sc,.72);
  }
  const Scene=vm.runInNewContext('class Scene{'+['sideActorArt','sideActorFrame','sideActorStrike'].map(method).join('\n')+'};Scene',{HUNT_WIND:.55});
  const a=new Scene(),actor={active:true},sp={setFrame(f){this.f=f}};
  let ready,loaded=false,attached=0;
  Object.assign(a,{state:'play',time:{now:100},realTex:()=>loaded,ensureGroup:(filter,cb)=>{assert(filter('side_b_hunter_r'));assert(!filter('side_b_hunter_b'));ready=cb;},
    artFollow:e=>{attached++;return e._artOv=sp;}});
  a.sideActorArt(actor,'side_b_hunter_r',96,()=>false);loaded=true;ready();assert.equal(attached,0);
  a.sideActorArt(actor,'side_b_hunter_r',96,()=>true);assert.equal(attached,1);
  a.sideActorFrame(sp,actor);assert.equal(sp.f,1);
  actor._hnPh='wind';actor._hnT=.02;a.sideActorFrame(sp,actor);assert.equal(sp.f,11);
  actor._hnPh='flee';a.sideActorStrike(actor);a.sideActorFrame(sp,actor);assert.equal(sp.f,12);
  a.time.now+=300;a.sideActorFrame(sp,actor);assert.equal(sp.f,15);
  a.time.now+=100;a.sideActorFrame(sp,actor);assert.equal(sp.f,5);
  actor._soulBoss=true;a._crack={soulCD:.5};a.sideActorFrame(sp,actor);assert.equal(sp.f,8);
  console.log('Pack B gate sheets, hunter motion, stale callbacks and Soul Keeper passed');
}

// Pack C. Validate packed grids, selected dimension and art-only effects.
{
  const grids={purify:[192,12],socket:[80,8],soul:[64,6],portal:[192,12],aura:[160,10],enchant:[128,8]};
  let bytes=0;
  for(const k of ['seed','pantry','hunt','plate',...Object.keys(grids)]){
    const url='assets/art/side_c/sc_'+k+'.webp',b=fs.readFileSync(root+'/'+url);
    bytes+=b.length;assert(s.includes("'"+url+"'"));assert.equal(b.toString('ascii',8,12),'WEBP');
    assert.equal(ac('side_c_'+k,url),['socket','enchant'].includes(k)?'menu':'stage');
    if(!grids[k])continue;
    const [px,count]=grids[k],w=b.readUIntLE(24,3)+1,h=b.readUIntLE(27,3)+1;
    assert.equal(w%px+h%px,0);assert.equal(w*h/px/px,count);
    assert(s.includes("side_c_"+k+":{url:'"+url+"',frame:"+px+",count:"+count+","));
  }
  assert(bytes<=1500000);
  for(const k of ['seed','pantry','hunt1','hunt4']){
    const floor='side_c_'+k.replace(/\d/,'');
    assert.equal(g.gateArtKeys(k)[1],floor);have.add(floor);assert(g.gateFloor({k}));assert.equal(tile.k,floor);
  }
  const stage={k:'seed',seed:{}};g._gateRun=stage;g.player={x:3,y:8};
  let purify=0;g.sideCFx=k=>{assert.equal(k,'side_c_purify');purify++;};
  g.gateArtKeys('seed').forEach(k=>have.add(k));g.gateArtLoad(stage);g.gateArtLoad(stage);assert.equal(purify,1);
  const C=vm.runInNewContext('class C{'+['sideCAura','sideCPortal','sideCFx','sideCSoul'].map(method).join('\n')+'};C',{Save:{data:{settings:{vfx:0}}}});
  const q=new C();q.realTex=()=>true;assert.equal(q.sideCFx('side_c_socket',0,0,40,true),null);
  const colors=[],fx={active:true,setDisplaySize(){return this},setDepth(){return this},setAlpha(){return this},setPosition(){return this},setTint(c){colors.push(c)}};
  let made=0;q.sideCFx=()=>{made++;return fx;};q.time={now:0};
  const recipe={seasonings:['sweet','bitter']},actor={active:true,x:0,y:0};
  q.sideCAura(actor,recipe);q.time.now=800;q.sideCAura(actor,recipe);assert.notEqual(colors[0],colors[1]);assert.equal(made,1);
  const c={holes:[{x:3,y:9}]};q.sideCPortal(c);q.sideCPortal(c);assert.equal(made,2);
  console.log('Pack C budget, floor routing, one-shot and loop guards passed');
}

// Cold Storage redraws on grid changes. The same strip coordinates drive the slowdown.
{
  const Cold=vm.runInNewContext('class Cold{'+method('coldAisles')+'};Cold',{});
  let draws=0,rects=0;
  const graphics={setDepth(){return this},clear(){draws++;rects=0},fillStyle(){return this},lineStyle(){return this},fillRoundedRect(){rects++},strokeRoundedRect(){},lineBetween(){}};
  const scene=Object.assign(new Cold(),{W:360,H:640,add:{graphics:()=>graphics},camWorld:v=>v}),G={};
  scene.coldAisles(G,{x:115,y:150});assert.equal(scene._gateSpd,1);assert.equal(draws,1);assert(rects<100);
  scene.coldAisles(G,{x:200,y:150});assert.equal(scene._gateSpd,1);
  scene.coldAisles(G,{x:201,y:150});assert.equal(scene._gateSpd,.7);assert.equal(draws,1);
  scene.coldAisles(G,{x:-715,y:-150});assert.equal(scene._gateSpd,1);assert.equal(draws,2);
}
