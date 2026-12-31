// v8.3.284: a device never overwrites a cloud save it has not seen; a full phone never drops an adopted cloud save
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>0&&j>i,a);return src.slice(i,j);};
const store=o=>{const m={...o};return {getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v);},removeItem:k=>{delete m[k];},m};};
let clock=0;
(async()=>{
  /* one server row shared by two devices */
  const server={row:null,drop:false},from=()=>({
    async upsert(r){server.row=JSON.parse(JSON.stringify(r));return {error:null};},
    async insert(r){if(server.row)return {error:{code:'23505'}};server.row=JSON.parse(JSON.stringify(r));return {error:null};},
    update(r){const f={};const q={eq(k,v){f[k]=v;return q;},async select(){const S=server.row,ok=S&&S.user_id===f.user_id&&String(S.data.rev)===f['data->>rev'];if(ok)Object.assign(S,JSON.parse(JSON.stringify(r)));if(server.drop){server.drop=false;throw Error('network');}return {data:ok?[{user_id:f.user_id}]:[],error:null};}};return q;},
    select(){return {eq(){return {async maybeSingle(){return {data:server.row?JSON.parse(JSON.stringify(server.row)):null,error:null};}};}};}});
  const device=(id,data)=>{const ls=store(),ctx=vm.createContext({localStorage:ls,JSON,Date,console:{warn(){}},Tele:{id:()=>id},Stats:{merge(){}},setTimeout:()=>0,clearTimeout(){},SAVE_DEFAULTS:{},from});
    vm.runInContext('const Save=this.S={data:'+JSON.stringify(data)+',load(raw){this.data=JSON.parse(raw);},'+cut('  async syncCloud(){','\n  saveSummary(d){')+'};const Cloud=this.C={ready:true,hold:false,user:{id:"u"},sb:{from},async init(){return true;},queueStats(){},queuePush(){},'+cut('  base(){ try{ const b=JSON.parse','\n  /* v7.8.103 Play Stats')+'};',ctx);
    return {S:ctx.S,C:ctx.C,ls,play(k){const d=ctx.S.data;d.rev++;d.savedAt=++clock;d.lastDev=id;d.stageMastery={0:true};Object.assign(d,k);return ctx.C.push(d);}};};
  const A=device('A',{rev:5,lastDev:'A',stageMastery:{0:true},delveBag:{s:100}}),B=device('B',{rev:0});
  await A.S.syncCloud();assert.equal(server.row.data.rev,5);
  await B.S.syncCloud();assert.equal(B.S.data.delveBag.s,100,'new device takes the cloud save');
  /* B claims the bag while A is still open; A then claims the same bag */
  await B.play({delveBag:undefined,sugar:100});assert.equal(server.row.data.sugar,100);
  await A.play({delveBag:undefined,sugar:100});await A.play({sugar:150});
  assert.equal(server.row.data.lastDev,'B','A must not overwrite the save B made');assert.equal(server.row.data.sugar,100);
  assert(A.S._cloudConflict,'the player is asked');assert.equal(A.C.hold,true);
  A.S.resolveCloud(false);await new Promise(r=>setImmediate(r));assert.equal(server.row.data.lastDev,'A','the picked save wins');assert.equal(A.C.hold,false);
  /* normal play keeps syncing with no question */
  await A.play({sugar:160});await A.play({sugar:170});assert.equal(server.row.data.sugar,170);assert(!A.S._cloudConflict);
  /* the save arrived but the answer got lost: same device, so no question */
  server.drop=true;await A.play({sugar:180});assert.equal(server.row.data.sugar,180);await A.play({sugar:190});await new Promise(r=>setImmediate(r));
  assert(!A.S._cloudConflict);assert.equal(server.row.data.sugar,190);
  /* signed into another account before the compare finished: never overwrite its save */
  const N=device('N',{rev:50,lastDev:'N',stageMastery:{0:true}});await N.play({sugar:1});assert.equal(server.row.data.sugar,190);assert(N.S._cloudConflict);
  /* two saves at once: the second waits */
  { let q=0;A.C.queuePush=()=>q++;const p=A.play({sugar:200}),p2=A.play({sugar:210});await Promise.all([p,p2]);assert.equal(q,1);assert(!A.S._cloudConflict); }
  /* full storage: load() must use the adopted text */
  { const head=cut('  load(raw){','\n    this.data.sugar=clampSugar');const ls=store({mochi_save:'{"rev":1,"sugar":1}'});const c=vm.createContext({localStorage:ls,JSON,Object});vm.runInContext('this.S={data:{},'+head+'\n}}',c);c.S.load('{"rev":9,"sugar":9}');assert.equal(c.S.data.rev,9);c.S.data={};c.S.load();assert.equal(c.S.data.rev,1); }
  /* started offline: connect when the network is back */
  { let cb=null,n=0;const c=vm.createContext({window:{addEventListener:(e,f)=>{assert.equal(e,'online');cb=f;}},Cloud:{enabled:()=>true,init:async()=>{n++;return false;}}});vm.runInContext('this.S={'+cut('  async syncCloud(){','\n  isFreshSave(')+'}',c);await c.S.syncCloud();await c.S.syncCloud();assert(cb);cb();assert.equal(n,3); }
  console.log('cloud guard ok');
})().catch(e=>{console.error(e);process.exit(1);});
