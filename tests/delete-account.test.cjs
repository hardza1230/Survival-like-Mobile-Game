// v8.3.191 Delete Account (Google Play rule): 3 taps, the server deletes first, a failure leaves everything as it was.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8'),cut=(a,b)=>{const i=src.indexOf(a);assert(i>0,a);return src.slice(i,src.indexOf(b,i));};
const cloudFn=cut('\n  async deleteAccount(){ if(!(await this.ensureClient','\n  async signOut(){'),menuFn=cut('\n  async deleteAccount(){ if(this._delBusy)','\n  // เข้าสู่ระบบ');
const mk=(rpc,{google=true,session=true,client=true,test=false}={})=>{ const log=[],on=()=>true,ctx={Tele:{on,id:()=>'install-1'},GM:{testing:()=>test},console:{warn(){}},setTimeout,clearTimeout};
  vm.createContext(ctx); const C=vm.runInContext('({'+cloudFn+'})',ctx);
  Object.assign(C,{hold:false,user:{id:'u'},ready:true,isGoogle:()=>google,ensureClient:async()=>client,sb:{rpc:async(n,a)=>{log.push([n,a.p_install,C.hold,ctx.Tele.on()]);return rpc();},auth:{getSession:async()=>({data:{session:session?{}:null}}),signOut:async o=>{log.push(['signOut',o.scope]);}}}});
  return{C,ctx,log,on}; };
(async()=>{
  { const {C,log}=mk(()=>({data:{ok:true,account:true}}));assert.equal((await C.deleteAccount()).ok,true);assert.deepEqual(log,[['delete_my_account','install-1',true,false],['signOut','local']],'saves and stats are paused before the delete');assert.equal(C.user,null); }
  for(const [rpc,o] of [[()=>({error:{message:'x'}})],[()=>({data:{ok:true,account:false}})],[()=>{throw Error('offline');}],[()=>({data:{ok:true,account:true}}),{session:false}]]){ const {C,ctx,log,on}=mk(rpc,o||{}),r=await C.deleteAccount();assert.equal(r.ok,false);assert(r.msg);assert.equal(C.hold,false);assert.equal(ctx.Tele.on,on);assert(C.user);assert(!log.some(l=>l[0]==='signOut')); }
  for(const o of [{client:false}]){ const {C,log}=mk(()=>({data:{ok:true,account:true}}),o);assert.equal((await C.deleteAccount()).ok,false);assert.equal(log.length,0); }
  { const {C}=mk(()=>({data:{ok:true,account:false}}),{google:false,session:false});assert.equal((await C.deleteAccount()).ok,true,'a guest can delete the device stats'); }
  for(const ok of [true,false]){ const store={mochi_save:'1',mochi_stats:'1',mochi_install_id:'1',mochi_cloud_base:'1',mochi_lowmem:'1',other:'1'};let reload=0,rebuilt=0,toast='';
    const ls=new Proxy(store,{get:(t,k)=>k==='removeItem'?(q=>{delete t[q];}):t[k]}),ctx={Cloud:{deleteAccount:async()=>({ok,msg:'No'})},GameLoader:{show(){},hide(){}},Save:{reset(){},cancelSave(){}},Notify:{cancel(){}},Sfx:{},localStorage:ls,window:{},location:{reload(){reload++;}},setTimeout:f=>f()};
    vm.createContext(ctx);const s=vm.runInContext('({'+menuFn+'})',ctx);Object.assign(s,{state:'menu',menuScreen:'settings',buildSettings(){rebuilt++;},menuToast(m){toast=m;}});await s.deleteAccount();
    if(ok){assert.deepEqual(Object.keys(store),['mochi_lowmem','other']);assert.equal(reload,1);}else{assert.equal(Object.keys(store).length,6,'nothing is wiped after a failure');assert.equal(reload,0);assert(rebuilt&&toast);assert.equal(s._delBusy,false);} }
  const sql=fs.readFileSync('docs/sql/delete_my_account.sql','utf8');assert(/where id = v_uid/.test(sql)&&/v_uid uuid := auth\.uid\(\)/.test(sql)&&/search_path = ''/.test(sql)&&!/p_user/.test(sql),'only the signed-in user can be deleted');
  const page=fs.readFileSync('privacy.html','utf8');assert(/Settings → Account → Delete Account/.test(page));assert(!/🐞/.test(page),'the 🐞 button is gone from the game');
  console.log('v8.3.191 delete account passed');
})();
