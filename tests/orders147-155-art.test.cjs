const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
// sources match their MANIFEST (146 waits for Mochi town round 2)
const B=['town146','boss147','duo148','story149','cards150','misc151','hollow152','dream153','elite154','emblem155'];
for(const d of B){const m=JSON.parse(fs.readFileSync('assets/incoming/'+d+'/MANIFEST.json')),L=Array.isArray(m)?m:Object.values(m).find(Array.isArray);assert(L.length,d);for(const r of L){const b=fs.readFileSync('assets/incoming/'+d+'/'+(r.file||r.key+'.png').split('/').pop());assert.equal(b.length,r.bytes,r.key);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key);}}
// packed files exist, are WebP with the registered size, and ship through a literal URL
const C={},a0=src.indexOf('const ASSET_FX='),size=f=>{const b=fs.readFileSync(f);assert.equal(b.toString('latin1',0,4),'RIFF',f);const t=b.toString('latin1',12,16);return t==='VP8X'?[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]:t==='VP8 '?[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]:[1+(b.readUInt32LE(21)&16383),1+((b.readUInt32LE(21)>>14)&16383)];};
const url=k=>{const m=new RegExp("(?:^|[{,\\s])"+k+":(?:\\{url:)?'(assets/[^']+)'",'m').exec(src);assert(m,'registered '+k);return m[1];};
const FX={gmk_snowball:1,gmk_bomb_shroom:8,gmk_heal_flower:9,gmk_oil:1,gmk_oil_burn:8,gmk_vault_pad:3,duo_cocoa_fist:1,duo_yuzu_comet:1,duo_momo_berry:1,sup_momo_mark:1,sup_cocoa_taunt:1,sup_yuzu_juice:1,sm_c31_scare:2,sm_touch:2,cs_thorn_piece:1,gold_mochi:8,gold_mochi_death:8,ravenous_one:8,ravenous_one_attack:8,ravenous_one_death:4};
for(const [k,n] of Object.entries(FX)){const m=new RegExp('[\\s]'+k+":\\{url:'([^']+)',fw:(\\d+),fh:(\\d+),frames:(\\d+)").exec(src);assert(m,k);assert.equal(+m[4],n);const [w,h]=size(m[1]);assert.equal(w%+m[2],0,k);assert.equal(h%+m[3],0,k);assert(w/m[2]*(h/m[3])>=n,k+' cells');}
for(const c of ['c11','c12','c13','c14','c15','c22','c23','c24','c25'])assert.deepEqual(size(url(c+'_elite')),[1024,1280],c);
assert.deepEqual(size(url('stage_emblems')),[480,384]);assert.deepEqual(size(url('diff_crests')),[288,96]);
for(const d of ['bud','behemoth','hornet','orchid','rootmother','banquet','lullaby','hollow'])assert.deepEqual(size(url('dr_'+d+'_plank')),[560,450],d);
for(const k of ['chest_sugar','chest_sugar_open','delve_node_glaze','delve_node_gauntlet','delve_node_delirium','delve_node_goldvault','sm_c22_water','dr_banquet_edge','dr_lullaby_edge','dr_hollow_edge','ic_card_ecdmg','ic_path_rime'])size(url(k));
// loaded with the stage or the menu that needs it, never at boot
const line=src.split('\n').find(l=>l.includes("if(k==='elite145_icons')return 'stage'")),re=/if\((\/\^\(\?:gmk[^)]*\).*?\/)\.test\(k\)\)return 'stage'/.exec(line);assert(re,'stage class');const R=vm.runInNewContext(re[1]);
for(const k of [...Object.keys(FX).filter(k=>!/^sm_/.test(k)),'c11_elite','c25_elite'])assert(R.test(k),k+' stage-lazy');for(const k of ['sup100_call','c11_elite_x','gold_bar'])assert(!R.test(k),k);
assert(line.includes("k==='stage_emblems'||k==='diff_crests'||k==='defeat_heroes')return 'menu'"));
assert(src.indexOf('ELITE154.forEach')<src.indexOf('const STAGE_SHEET_KEYS='),'Elite sheets ride with their own stage');
// every hook keeps the old look while art is missing
function method(n){const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);let i=src.indexOf('{',src.indexOf(')',a)),d=0;for(;i<src.length;i++){if(src[i]==='{')d++;else if(src[i]==='}'&&--d===0)break;}return src.slice(a,i+1);}
const K=vm.runInNewContext('class K{'+['eliteArtSize','gmkSpr','gmkOwn','supTrickArt','dreamPlankArt'].map(method).join('\n')+'};K',{TEMPLE_UI:{dr_bud_plank:[560,150,1,null]}}),g=new K();
{ // Elite picture grows, the world hit circle does not move or grow; px 0 restores everything
  const mk=()=>({baseScale:.4,_baseScale:.4,body:{isCircle:true,radius:60,offset:{x:68,y:72}},setScale(s){this.s=s;},setCircle(r,x,y){this.body.radius=r;this.body.offset={x,y};}}),w=e=>[e.body.radius*e.baseScale,(e.body.offset.x+e.body.radius-128)*e.baseScale,(e.body.offset.y+e.body.radius-128)*e.baseScale].map(v=>+v.toFixed(6)),e=mk(),b=w(e);
  g.eliteArtSize(e,130);assert(Math.abs(e.baseScale*256-130)<1e-9);assert.deepEqual(w(e),b);g.eliteArtSize(e,0);assert(Math.abs(e.baseScale-.4)<1e-9);assert.deepEqual(w(e),b);assert.equal(e._elK,0); }
let have=false;const made=[];Object.assign(g,{realTex:()=>have,tuFrames(){},arenaFx:o=>o,camWorld:o=>o,artSpr:(k,x,y,px)=>{const o={k,px};made.push(o);return o;},add:{text:(x,y,t)=>({t,setOrigin(){return this;},setDepth(){return this;}})}});
const q={own:[]};assert.equal(g.gmkSpr(q,'gmk_oil',0,0,100),null);assert.equal(q.own.length,0);assert.equal(g.supTrickArt('sup_momo_mark','🍓',0,0,30,9).t,'🍓');g._dream={def:{id:'bud'}};assert.equal(g.dreamPlankArt(),null);
have=true;assert(g.gmkSpr(q,'gmk_oil',0,0,100));assert.equal(q.own.length,1,'removed with the gimmick');assert.equal(g.supTrickArt('sup_momo_mark','🍓',0,0,30,9).k,'sup_momo_mark');assert.equal(g.dreamPlankArt(),'dr_bud_plank');
{ // defeat page: nothing until the sheet is ready, then the played hero's own cell, and never on a closed page
  const D=vm.runInNewContext('class D{'+method('defeatHero')+'};D',{ASSET_SHEETS:{defeat_heroes:{}},DEFEAT_HEROES:['momo','mint','cocoa','taro','yuzu','sesame']}),d=new D(),L=[];let ok=false,cb=null;Object.assign(d,{character:'taro',realTex:()=>ok,over:{add:o=>L.push(o)},add:{image:(x,y,k,i)=>({k,i,setDisplaySize(){return this;}})},ensureGroup:(f,c)=>{cb=c;}});
  const mark={active:true};d.defeatHero(mark,0,0,9);assert.equal(L.length,0);ok=true;cb();assert.equal(L[0].i,3);mark.active=false;cb();assert.equal(L.length,1); }
// helper names must not collide with objects stored on the scene (supIcon is the Support button picture)
for(const n of ['eliteArtSize','gmkSpr','gmkLoadArt','supTrickArt','dreamPlankArt','dreamEdgeDraw'])assert(!new RegExp('this\\.'+n+'\\s*=[^=]').test(src),n);
assert(src.includes("o.destroy?.()); d.wall=null")||/clearChapterThornWall\(d\)\{[^\n]*wall\?\.im\?\.forEach/.test(src),'thorn pieces are removed with the wall');
console.log('Orders 147-155: sources, packed files, lazy classes, Elite hit circle, fallbacks passed');
