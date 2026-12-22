// v8.3.173 (owner 22 Dec 2026): Mint/Strawberry/Taro basic attacks hit harder at Lv1 and fade to normal at Lv10; Sesame .47 → .32.
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const s=fs.readFileSync('game.js','utf8');
const line=re=>{const m=re.exec(s);assert(m,String(re));return m[0];};
const c=vm.createContext({});
vm.runInContext([/const HERO_BASIC_DMG=[^\n]*/,/const HERO_EARLY_DMG=[^\n]*/,/function heroEarlyMul\([^\n]*/,/function heroBasicMul\([^\n]*/].map(line).join('\n'),c);
const mul=(h,l)=>vm.runInContext(`heroBasicMul(${JSON.stringify(h)},${l})`,c),near=(a,b,m)=>assert(Math.abs(a-b)<1e-9,m+' '+a);
near(mul('mint',1),.55*1.8,'mint Lv1');near(mul('momo',1),1.5,'momo Lv1');near(mul('taro',1),.64*1.5,'taro Lv1');
near(mul('mint',4),.55*(1+.8*6/9),'mint Lv4 linear');
for(const [h,b] of [['mint',.55],['momo',1],['taro',.64]]){for(const l of [10,11,40])near(mul(h,l),b,h+' back to normal from Lv10');for(let l=1;l<10;l++)assert(mul(h,l)>mul(h,l+1),h+' fades at Lv'+l);}
for(const [h,b] of [['cocoa',.16],['yuzu',.2],['sesame',.32]])for(const l of [1,5,20])near(mul(h,l),b,h+' has no early boost');
near(mul('mint',0),.55,'no level given → plain multiplier');
// every boosted hero's damage site passes the run level
for(const t of ["heroBasicMul(this.character,this.level||1)","heroBasicMul('taro',this.level||1)","heroBasicMul('mint',this.level||1)"])assert(s.includes(t),t);
console.log('hero-early-dmg-83173 OK');
