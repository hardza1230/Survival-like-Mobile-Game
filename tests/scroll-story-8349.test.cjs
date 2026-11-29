// v8.3.49 owner: scrollytelling prototype for the opening + haptics + personal reveal after the hero pick
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes("if(mc.sc.cineFull&&!mc.red&&this.scrollLayersReady?.(mc.sc))this.cineStory(mc); else if(mc.sc.scroll&&!mc.sc.cineFull&&!mc.red&&"),'v8.3.51 full-screen cinematic first, webtoon only for scenes without cineFull, else book/cine');
for(const m of ['  scrollStoryReady(sc){','  scrollBuzz(ms){','  scrollStory(mc){','  scrollStoryTick(mc){','  scrollStoryAct(mc,P){','  scrollStoryEnd(mc,seen){','  heroPickReveal(id,cont){'])assert(s.includes(m),m);
const i=s.indexOf("  s00:{title:'LONG AGO',"),blk=s.slice(i,s.indexOf('    shots:[',i));
assert((blk.match(/\{img:'sb_p/g)||[]).length===11,'11 panels');assert(blk.includes("act:'hold'")&&blk.includes("act:'swipe'"),'hold + swipe moments');assert(/buzz:/.test(blk),'haptics on SFX panels');
assert(s.includes("ss.off=()=>{ this.input.off('pointerdown',down); this.input.off('pointermove',move); this.input.off('pointerup',up); };"),'input listeners removed on finish');
assert(s.includes("Save.data.settings?.haptics!==false")&&s.includes("if(this.heroPickReveal)this.heroPickReveal(sel,cont); else cont?.();"),'haptics setting respected · reveal after pick');
assert(s.includes("if(this.menuScreen==='heroReveal')return;"),'menu rebuild does not cover the reveal');
console.log('scroll story ok');
