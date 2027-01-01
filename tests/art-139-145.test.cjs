const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
// every delivered file matches its MANIFEST (142/143 wait for town rounds 2-3)
for(const d of ['gumdrops139','cards140','town141','town142','town143','settings144','power145']){const m=JSON.parse(fs.readFileSync('assets/incoming/'+d+'/MANIFEST.json')),L=Array.isArray(m)?m:Object.values(m).find(Array.isArray);assert(L.length);for(const r of L){const b=fs.readFileSync('assets/incoming/'+d+'/'+(r.file||r.key+'.png').split('/').pop());assert.equal(b.length,r.bytes,r.key);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key);}}
const P={ic_lollipop:'gumdrops139',shop_lolli_packs:'gumdrops139',shop_offers:'gumdrops139',town_items:'town',town_build:'town',town_soil:'town',town_ground:'town',town_shop:'town',set144_icons:'settings144',perk145_icons:'power145',elite145_icons:'power145',fill145_icons:'power145',mcards:'cards140'};
for(const k in P){const f='assets/art/'+P[k]+'/'+k+'.webp';assert.equal(fs.readFileSync(f).toString('latin1',0,4),'RIFF');assert(src.includes("'"+f+"'"),f);}
// never at boot: menu folders are lazy, Elite icons ride with the stages
const lazy=/LAZY_MENU_ART_RE=.*/.exec(src)[0];for(const d of ['town','gumdrops139','settings144','power145','cards140'])assert(lazy.includes('|'+d),d);
assert(src.includes("if(k==='elite145_icons')return 'stage'")&&src.indexOf("s.push('elite145_icons')")<src.indexOf('const STAGE_SHEET_KEYS='));
// card cells follow the game's card order, name by name
const g={};vm.createContext(g);{const a=src.indexOf('const MCARD_MOBS=['),b=src.indexOf('const MCARDS=');vm.runInContext(src.slice(a,b)+'\nthis.A=MCARD_MOBS;this.B=MCARD_BIG;',g);}
const M=JSON.parse(fs.readFileSync('assets/incoming/cards140/MANIFEST.json')),C=Array.isArray(M)?M:Object.values(M).find(Array.isArray);
C.sort((x,y)=>x.key<y.key?-1:1).forEach((r,i)=>assert.deepEqual(r.cells.map(n=>n.replace(/ \[.*$/,'')),[...g.A[i].split('|').map(q=>q.slice(0,q.lastIndexOf(':'))),g.B[i][1],g.B[i][4]].map(String)));
// icons fall back to the old emoji until the sheet is ready
function method(n){const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const m=/\n  (?:[A-Za-z_]\w*\([^\n]*\)\s*\{|\/\*)/.exec(src.slice(a+1));return src.slice(a,a+1+m.index).replace(/,\s*$/,'');}
const S=vm.runInNewContext('class S{'+method('icoImg')+'\n'+method('icoText')+'}S'),s=new S(),asked=[];let have=false;
Object.assign(s,{state:'menu',textures:{exists:()=>have},loadMenuSheet:k=>asked.push(k),menu:{L:[],add(o){this.L.push(o);}},add:{image:(x,y,k,i)=>({x,y,k,i,setDisplaySize(w){this.w=w;return this;},setPosition(a,b){this.x=a;this.y=b;}})}});
const text=v=>({text:v,x:100,y:50,originX:.5,originY:.5,scaleX:1,displayHeight:14,style:{fontSize:'12px'},get displayWidth(){return [...this.text].length*6;},setText(t){this.text=t;},setOrigin(a,b){this.originX=a;this.originY=b;}});
let t=s.icoText(text('🍭 120'),'ic_lollipop',0);assert.equal(t.text,'🍭 120');assert.deepEqual(asked,['ic_lollipop']);assert.equal(s.menu.L.length,0);
have=true;t=s.icoText(text('🍭 120'),'ic_lollipop',0);assert.equal(t.text,'120');const ic=s.menu.L[0];assert(ic.x<t.x);assert(Math.abs(((ic.x-ic.w/2)+(t.x+t.displayWidth))/2-100)<.01,'icon + text stay centered');
s.state='play';have=false;asked.length=0;assert.equal(s.icoImg('elite145_icons',0,0,0,9),null);assert.equal(asked.length,0,'no menu loading during a run');
// order of cells = order in code
const keys=(a,re)=>[...src.slice(src.indexOf(a),src.indexOf('\n',src.indexOf(a))+6000).split(/\n[\]}]/)[0].matchAll(re)].map(m=>m[1]);
assert.deepEqual(keys('const COS_PERKS={',/\n  (\w+):\{icon/g),['dmg','boss','guard','walk','vac','reach','flee','heart','sugar','quest','freeze','bag']);
assert.deepEqual(keys('const ELITE_AFFIXES=[',/id:'(\w+)'/g),['swift','armored','volatile','vampiric','splitter','frost','warden','toxic']);
assert.deepEqual(keys('const DREAM_FILL=[',/id:'(\w+)'/g),['crowd','parade','heavy','thick','swift']);
console.log('Art 139-145: sources, packed files, lazy loading, card order, icon fallback passed');
