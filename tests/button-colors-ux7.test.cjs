// UX fix 23: one button colour rule
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const BTN=vm.runInNewContext('('+src.match(/const BTN=(\{[^}]+\})/)[1]+')');const ch=(c,s)=>(c>>s)&255;
assert(ch(BTN.go,16)>ch(BTN.go,8)&&ch(BTN.go,8)>ch(BTN.go,0)*2,'gold');assert(ch(BTN.pay,8)>ch(BTN.pay,16)&&ch(BTN.pay,8)>ch(BTN.pay,0),'green');assert(ch(BTN.alt,0)>ch(BTN.alt,8),'purple');assert(ch(BTN.leave,16)>ch(BTN.leave,8)*2,'red');
for(const t of ["BTN.go,'▶','Resume'","BTN.leave,'🏠',this.quitLabel","BTN.go,'↻ Replay'","bh,BTN.leave,this.recipeMode?(this._gateRun?'🖐️ Back to Hunger Rift':'⛏ Back","BTN.go,'👑','Start Boss Rush (","uc.cream,BTN.pay","'Continue',BTN.go"])assert(src.includes(t),t);
assert.equal((src.match(/BTN\.pay,0xffd166,'Buy & Wear/g)||[]).length,2);
for(const k of ['jr_btn_alt','pause_btn_go','pause_btn_leave']){const u=src.match(new RegExp(k+":'(assets/[^']+)'"))[1];assert.equal(fs.readFileSync(__dirname+'/../'+u).toString('ascii',8,12),'WEBP');assert(src.includes('"'+k+'":['),k+' cut');}
console.log('One button colour rule passed');
