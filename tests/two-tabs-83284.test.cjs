// v8.3.284: an old tab never writes over a newer save
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>0&&j>i,a);return src.slice(i,j);},vm=require('vm');
const D={mochi_save:JSON.stringify({rev:8,sugar:1200})},ls={getItem:k=>k in D?D[k]:null,setItem(k,v){D[k]=String(v);},removeItem(k){delete D[k];}};
const tab=()=>{const on={},doc={},pushed=[],c=vm.createContext({localStorage:ls,JSON,Date,clampSugar:x=>x|0,SAVE_DEFAULTS:{sugar:0},setTimeout:f=>f(),clearTimeout(){},window:{addEventListener:(n,f)=>{on[n]=f;}},document:{visibilityState:'visible',addEventListener:(n,f)=>{doc[n]=f;}},Cloud:{queuePush:d=>pushed.push(d.rev)},Tele:{id:()=>'d'}});
  const S=vm.runInContext('({data:{},'+cut('  _stale:false, _seen','\n  _inLivePlay(){')+cut('  cancelSave(){','\n  unlockCoreCharacters(')+'})',c);S.load=function(){Object.assign(this.data,JSON.parse(ls.getItem('mochi_save')||'{}'));this._stale=false;this._tabSeen();};S.load();return {S,on,doc,pushed};};
const B=tab(),A=tab();for(let i=0;i<67;i++){A.S.data.sugar+=27;A.S.save(true);}assert.equal(JSON.parse(D.mochi_save).rev,75);
B.S.data.sugar=1210;B.S.save(true);assert.equal(JSON.parse(D.mochi_save).rev,75,'the old tab keeps its hands off');assert.equal(JSON.parse(D.mochi_save).sugar,3009);assert.deepEqual(B.pushed,[],'and does not reach the cloud');
let calls=[];B.S.tabWatch(t=>{calls.push(t);if(t)B.S.tabLoad();});B.on.pointerdown();assert.deepEqual(calls,[true]);assert.equal(B.S.data.sugar,3009);assert(B.S._bagOff,'a bag may belong to the tab still playing');
B.S.data.sugar=3100;B.S.save(true);assert.equal(JSON.parse(D.mochi_save).rev,76);A.S.tabWatch(t=>calls.push(t));B.on.storage({key:'mochi_save'});assert(!B.S._stale,'a late signal does not stop the newest tab');A.on.storage({key:'mochi_save'});assert(A.S._stale);A.S.save(true);assert.equal(JSON.parse(D.mochi_save).rev,76);
{delete D.mochi_save;B.S.data.old=1;B.S.tabWatch(()=>{});B.on.storage({key:null});B.S.save(true);assert(!D.mochi_save,'a reset in the other tab stays reset');B.S.tabLoad();assert(!('old' in B.S.data));}
{let b=0,l=0;const Save={_stale:true,tabLoad(){l++;this._stale=false;}},g=Object.assign(new (new Function('Save','return class{'+m('tabCheck')+'}')(Save))(),{state:'play',showBanner(){b++;},buildMenuScreen(){},menuToast(){}});g.tabCheck(false);g.tabCheck(true);assert.deepEqual([b,l],[1,0],'in a run: one warning');g.state='menu';g.tabCheck(false);assert.equal(l,0,'no reload ping-pong between two open menus');g.tabCheck(true);assert.equal(l,1);}
assert(src.includes("(typeof Save!=='undefined'&&Save.tabStale?.()))return;"));
console.log('two-tabs-83284 ok');
