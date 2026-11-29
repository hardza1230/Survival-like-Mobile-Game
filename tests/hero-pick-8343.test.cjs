// v8.3.43 owner: new opening (no Strawberry pantry fall) + choose the first Seedbearer before the tutorial
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes("startChapterTutorial(){ if(!Save.data.tutorialDone&&!Save.data.heroPicked&&this.heroPickIntro){ this.heroPickIntro(()=>this.startChapterTutorial()); return; }"),'tutorial waits for the hero pick');
const at=s.indexOf('  heroPickIntro(cont){');assert(at>0);const body=s.slice(at,s.indexOf('\n  showMintWarning(',at));
assert(body.includes("this.menuScreen='heroPick'")&&body.includes("z.tag='heropick_'+c")&&body.includes("z.tag='heropick_start'"),'pick screen with a card per hero and a start button');
assert(body.includes('d.character=sel; this.character=sel; d.heroPicked=1;'),'start saves the chosen hero once');
assert(body.includes('heroTagLine')&&body.includes('heroDiffLine'),'tags and difficulty');
assert(s.includes("buildMenuScreen(){ if(this.menuScreen==='heroPick'&&this.heroPickIntro){ this.heroPickIntro(this._heroPickCont); return; }"),'rebuild keeps the pick screen');
assert(s.includes("if(this.mcGateList?.(['s00'],()=>this.startChapterTutorial()))return;"),'new players see only the new opening');
assert(s.includes("MC_STAGE_STORY=[['s00'],"),'stage 1 story = new opening');
const i=s.indexOf("  s00:{title:'LONG AGO',"),blk=s.slice(i,s.indexOf("  s01:{title:",i));
for(const t of ['wished: “Let no one ever be hungry again.”','granted the wish the wrong way','It ate their flavor — their memories','came alive: The Great Hunger','reach for the First Tree','the Heart Seed.','find someone still brave','the Seedbearers.','You must be the Keeper'])assert(blk.includes(t),'opening tells: '+t);
assert(!/berry/.test(blk.slice(blk.indexOf('\n'))),'opening does not follow Strawberry');
console.log('hero-pick ok');
// v8.3.44 cinematic mode for the opening (no bounce/squash/pow/speed lines; tone, god rays, slow dip)
assert(s.includes("  s00:{title:'LONG AGO',cine:true,book:true,shots:["),'opening uses cine + book mode');
for(const t of ['cine=!!sc.cine','if(o.bob&&!cine)','if(o.sq!=null&&!cine)','if(sh.pow&&!cine)','if(cine&&sh.tone)','this.mcGodRays(mc,','  mcGodRays(mc,color){'])assert(s.includes(t),'cine: '+t);
console.log('cine ok');
