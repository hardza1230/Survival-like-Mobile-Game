// v8.3.46 art order 98: storybook opening (17 files) packed, menu-lazy, book-page mode with cine fallback
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const s=fs.readFileSync('game.js','utf8'),rows=JSON.parse(fs.readFileSync('assets/incoming/storybook98/MANIFEST.json','utf8'));
assert.equal(rows.length,17);
for(const r of rows){const b=fs.readFileSync('assets/incoming/storybook98/'+r.file);assert.equal(b.length,r.bytes,r.key);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key);
  const w=fs.readFileSync('assets/art/storybook98/'+r.key+'.webp');assert(w.slice(0,4).toString()==='RIFF'&&w.slice(8,12).toString()==='WEBP',r.key+' webp');
  assert(s.includes(r.key+":'assets/art/storybook98/"+r.key+".webp'"),r.key+' registered');}
const re=s.match(/const LAZY_MENU_ART_RE=(\/.*\/);/)[1];assert(eval(re).test('assets/art/storybook98/sb_p01.webp'),'menu-lazy');
const i=s.indexOf("  s00:{title:'LONG AGO',cine:true,book:true,"),blk=s.slice(i,s.indexOf('  s01:{title:',i));
for(const p of ['01','02','03a','04','05a','06','07a','08','09','10'])assert(blk.includes("page:'sb_p"+p+"'"),'page '+p);
for(const p of ['03','05','07'])assert(blk.includes("pageB:'sb_p"+p+"b'"),'pair '+p);
assert(s.includes("const book=!!(sc.book&&sh.page&&this.realTex?.(sh.page)&&this.realTex?.('sb_paper'));"),'book only when the page art is real (else cine fallback)');
assert(s.includes('  mcBookPage(mc,sh,i,{W,H,add,tw,at,red,dur}){')&&s.includes('  mcPageTurn(mc,i,{W,H,add,tw}){'),'book helpers');
assert(s.includes("if(sc.book)['sb_paper','sb_frame','sb_divider','sb_dropcap_bg'].forEach(k=>s.add(k));"),'book UI loaded with the scene');
assert(s.includes('/^(cs_|cs61_|cs106_|vfx_cs61_|sb_|ss_|ssfx_|cf_|cfx_)/'),'book textures dropped after playing');
console.log('storybook98 art ok');
// v8.3.47 owner: picture edges blend into the paper on every page (soft watercolor bitmap mask, canvas fallback keeps the old fade)
assert(s.includes('  mcSoftMask(w,h){')&&s.includes('const soft=this.mcSoftMask?.(Math.round(iw),Math.round(ih));')&&s.includes('new Phaser.Display.Masks.BitmapMask(this,mi)'),'soft edge mask');
assert(s.includes("if(this.game?.renderer?.type!==Phaser.WEBGL||!(w>8&&h>8))return null;"),'WebGL only, geometry mask fallback');
assert(s.includes('ky:H-m-26'),'page label at the bottom, not on the divider');
console.log('storybook soft edges ok');
