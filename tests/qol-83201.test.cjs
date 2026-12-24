// v8.3.201 owner: quality of life may be sold (never power) — Ad Skip + Gear Loadouts
const fs=require('fs'),vm=require('vm'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  [A-Za-z_$][\w$]*\(/g;r.lastIndex=i+4;const x=r.exec(src);return src.slice(i,x?x.index:undefined).replace(/\n  \/\*[^\n]*$/,'');};
const a=src.indexOf('const IAP_PACKS='),b=src.indexOf('function pickWeighted(list){');
const S=vm.runInNewContext(src.slice(a,b).replace(/const COSMETICS=[\s\S]*$/,'')+';globalThis.Save=({lollipops(){return this.data.lollipops|0;},spendLollipops(n){if(this.lollipops()<n)return false;this.data.lollipops-=n;return true;},addLollipops(n){this.data.lollipops=this.lollipops()+n;},gearItem(u){return this.data.gearItems.find(x=>x.uid===u)||null;},save(){},'
 +['gearSetSlots','gearSet','gearSetSave','gearSetWorn','gearSetWear','gearSetBuy','inGearSet','equipGearInstance'].map(n=>m(n).trim().replace(/,\s*$/,'')).join(',\n')+'});({Save,Iap,adSkipOn,GSET_PRICE,GSET_MAX,AD_SKIP})',{window:{},Date,Math,Object,Array,localDayKey:()=>'x'});
const Save=S.Save;Save.data={lollipops:0,gear:{},equippedGear:{weapon:'a',ring:'r'},gearItems:[{uid:'a',slot:'weapon',baseId:'A'},{uid:'b',slot:'weapon',baseId:'B'},{uid:'r',slot:'ring',baseId:'R'}]};
// loadouts
assert.equal(Save.gearSetSlots(),2,'2 free');assert(Save.gearSetSave(0)&&Save.gearSetWorn(0));assert(!Save.gearSetSave(2),'locked slot');
Save.equipGearInstance('weapon','b');assert(!Save.gearSetWorn(0));assert(Save.inGearSet('a')&&!Save.inGearSet('b'));
let r=Save.gearSetWear(0);assert.equal(r.on,2);assert.equal(r.gone,0);assert.equal(Save.data.equippedGear.weapon,'a');assert.equal(Save.data.gear.weapon,'A');
Save.equipGearInstance('weapon','b');Save.data.gearItems=Save.data.gearItems.filter(x=>x.uid!=='a');r=Save.gearSetWear(0);assert.equal(r.gone,1,'missing item is skipped');assert.equal(Save.data.equippedGear.weapon,'b','slot keeps what is worn');
assert.equal(Save.gearSetBuy(),false,'needs Lollipops');Save.data.lollipops=1000;for(let i=0;i<3;i++)assert(Save.gearSetBuy());assert.equal(Save.gearSetSlots(),5);assert.equal(Save.gearSetBuy(),false,'max 5');assert.equal(Save.data.lollipops,1000-180);
// ad skip
assert.equal(S.adSkipOn(),false);assert.equal(S.Iap.grant('ad_skip'),1);S.Iap.grant('ad_skip');assert.equal(S.adSkipOn(),true);assert.equal(Save.data.lollipops,820,'no currency from Ad Skip');
const g=vm.runInNewContext('var on=true,adSkipOn=()=>on,Tele={ev(){}},AdManager={hasRealAds(){throw Error("ad shown");}};(new (class{'+m('adLabel')+m('showRewardedAd')+'})())',{});
const L={'📺 REVIVE (Watch Ad) · HP 50%':'⏩ REVIVE · HP 50%','📺 Reroll cards (Ad)':'⏩ Reroll cards','📺 Ad · ×2 Sugar (+50)':'⏩ ×2 Sugar (+50)','📺 Watch Ad · ×2 Sugar (+50)':'⏩ ×2 Sugar (+50)','Reroll again (watch ad)':'Reroll again'};for(const k in L)assert.equal(g.adLabel(k),L[k]);
let paid=0;const q=[];g.time={delayedCall:(t,f)=>q.push(f)};g.showRewardedAd('x',()=>paid++);g.showRewardedAd('x',()=>paid++);assert.equal(q.length,1,'double tap gives one reward');q[0]();assert.equal(paid,1);assert.equal(g._adBusy,false);
// saved items are protected, purchases stay hidden until IAP opens
assert(m('gearWorseItems').includes('inGearSet')&&m('tradeInCandidates').includes('inGearSet')&&m('mergeFodder').includes('inGearSet'),'protected');
assert(/IAP_ENABLED = false/.test(src)&&m('gearSetPopup').includes("typeof IAP_ENABLED!=='undefined'&&IAP_ENABLED&&own<GSET_MAX"),'paid slots hidden');
console.log('qol 8.3.201 ok');
