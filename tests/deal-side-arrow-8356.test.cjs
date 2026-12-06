// v8.3.56 owner: mission cards flip in the row one after another (no lift-to-centre), boss/miniboss cards get a red pulsing frame; C1 side objects get the blue side arrow
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes('DEAL_FLIP_MS=200,'),'flip step');
const i=s.indexOf('  missionDealShow('),D=s.slice(i,s.indexOf('  c1FirstPool(',i));
assert(D.includes('T(base+i*DEAL_FLIP_MS,')&&!D.includes('scaleX:big,scaleY:big'),'in-row flip');
assert(D.includes('const danger=i=>i===n-1||i===st.miniAt')&&D.includes('if(!fin&&danger(i))redFrame(c);'),'red frame on boss/miniboss');
assert(s.includes('(this.stackArrowTarget()||this.c1SideObjTarget?.())'),'side arrow falls back to C1 objects');
assert(s.includes('  c1SideObjTarget(){')&&s.includes("if(o.done||o._in||(typeof SIDE_AUTO!=='undefined'&&SIDE_AUTO&&!o.def?.g2))continue;"),'nearest unstarted object (v8.3.106 auto-start objects have no arrow)');
console.log('deal + side arrow ok');
assert(s.includes("rkeys=own.map(c=>this.skinKey?.('roster_'+c,c)||('roster_'+c))")&&s.includes("const rk=rkeys[i]; if(this.textures.exists(rk))"),'first hero pick uses the roster banners');
{ const i=s.indexOf('  stageHeroBar('),j=s.indexOf('\n  }\n',i); assert(!s.slice(i,j).includes('rkeys'),'v8.3.58 bug: stage bar must not use heroPickIntro rkeys'); }
