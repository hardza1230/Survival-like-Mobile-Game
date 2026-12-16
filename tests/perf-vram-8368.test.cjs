'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function extractBlock(text, startRe, endRe) {
  const m1 = startRe.exec(text);
  assert(m1, 'Missing start marker: ' + startRe);
  const sub = text.slice(m1.index);
  const m2 = endRe.exec(sub);
  assert(m2, 'Missing end marker: ' + endRe);
  return sub.slice(0, m2.index + m2[0].length);
}

// 1. Android 8 GB (OPPO A94) gets 340 MB VRAM budget & 240 MB menu soft cap; desktop 8 GB stays 520 / 300.
const budgetCode = extractBlock(
  src,
  /let _lowMemFlag=false;/,
  /const TEX_BUDGET_MB=[^;]+;/
);
function evalBudget(ua, deviceMemory, lowMem) {
  const sandbox = {
    navigator: { userAgent: ua, deviceMemory },
    window: {},
    localStorage: {
      getItem: (k) => (k === 'mochi_lowmem' && lowMem ? '1' : k === 'mochi_lowmem_reset122' ? '1' : null),
      setItem() {},
      removeItem() {},
    },
  };
  vm.runInNewContext(budgetCode + '\nthis.OUT = { TEX_BUDGET_MB, MENU_TEX_SOFT_MB, MENU_TEX_CAP_MB, _isAndroid };', sandbox);
  return sandbox.OUT;
}
const oppo = evalBudget('Mozilla/5.0 (Linux; Android 13; CPH2203) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36', 8, false);
assert.strictEqual(oppo._isAndroid, true, 'OPPO A94 UA must be detected as Android');
assert.strictEqual(oppo.TEX_BUDGET_MB, 340, 'Android 8 GB must cap TEX_BUDGET_MB at 340 MB');
assert.strictEqual(oppo.MENU_TEX_CAP_MB, 240, 'Android must cap MENU_TEX_CAP_MB at 240 MB');

const desk = evalBudget('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36', 8, false);
assert.strictEqual(desk._isAndroid, false, 'Desktop UA must not be flagged as Android');
assert.strictEqual(desk.TEX_BUDGET_MB, 520, 'Desktop 8 GB keeps 520 MB budget');
assert.strictEqual(desk.MENU_TEX_CAP_MB, 300, 'Desktop keeps 300 MB menu soft cap');

// 2. texEvict: 20s shield applies to soft budget trim only; explicit run/stage free (budgetMB=null) and force=true evict immediately.
const evictCode = extractBlock(src, /texEvict\(pred,budgetMB,force,opts\)\{/, /texMemRelief\(\)\{[^\n]+/);
function runEvictCase(budgetMB, force) {
  const removed = [];
  const now = Date.now();
  const sc = {
    state: 'menu',
    textures: {
      list: { menu_card_a: {}, stage_bg_a: {} },
      remove(k) { removed.push(k); delete this.list[k]; },
    },
    anims: { anims: { getArray: () => [] }, remove() {} },
    _texT: { menu_card_a: now - 1000, stage_bg_a: now - 1000 },
    _texAddT: { menu_card_a: now - 500, stage_bg_a: now - 500 },
    texInUse: () => new Set(),
    realTex: () => true,
    texMB: () => 400,
    texBytes: () => 100e6,
    texDetach() {},
    stageArtKeys: () => [],
  };
  const fn = vm.runInNewContext(
    '(function(){ const artClass=(k)=>k.startsWith("menu_")?"menu":"stage"; const TEX_BUDGET_MB=340; return { ' +
      evictCode.replace(/^texEvict/, 'texEvict').replace(/\n\s*texBudget\(/, ',\ntexBudget(').replace(/\n\s*texMemRelief\(/, ',\ntexMemRelief(') +
      ' }; })()'
  );
  Object.assign(sc, fn);
  const n = sc.texEvict((k, c) => c === 'menu', budgetMB, force);
  return { n, removed };
}
assert.strictEqual(runEvictCase(240, false).n, 0, 'Soft budget trim without force keeps <20s textures to prevent thrash');
assert.strictEqual(runEvictCase(null, false).n, 1, 'Explicit free (budgetMB=null, e.g. texFreeForRun) must evict <20s textures immediately');
assert.strictEqual(runEvictCase(240, true).n, 1, 'Forced trim (e.g. menu stage-cleanup / texMemRelief) must evict <20s textures immediately');

// 3. buildMenuScreen evicts finished stage textures first before menu textures.
assert(
  src.includes("if(this.texMB()>MENU_TEX_CAP_MB)this.texEvict((k,c)=>c==='stage',MENU_TEX_CAP_MB,true); if(this.texMB()>MENU_TEX_SOFT_MB)this.texEvict((k,c)=>c==='menu',MENU_TEX_SOFT_MB);"),
  'buildMenuScreen must evict unused stage textures before menu textures'
);

// 4. Smart antialiasGL keeps antialias:true (crisp art) while disabling 4x MSAA on Android Auto/Low/low-mem.
assert(
  src.includes('render: { antialias:true, antialiasGL:(!LOW_MEMORY_DEVICE&&QUALITY_SETTING!==1&&(QUALITY_SETTING===2||!_isAndroid)),'),
  'Bootstrap render config must keep antialias:true and disable antialiasGL on Android Auto/Low/low-mem'
);

// 5. #load-fog i must not use expensive CSS filter:blur(28px).
const fogLine = html.split('\n').find((l) => l.includes('#load-fog i{'));
assert(fogLine && !fogLine.includes('filter:blur'), '#load-fog i must use smooth radial-gradient without filter:blur');

// 6. EXP orbs disable Arcade Physics bodies and move by direct coordinates in update().
assert(src.includes('if(o.body){ o.body.enable=false; o.body.setAllowGravity(false); }'), 'dropOrb must disable Arcade body on EXP orbs');
assert(src.includes('step=Math.min(d,sp*dt); o.x+=Math.cos(ang)*step; o.y+=Math.sin(ang)*step;'), 'Pulled EXP orbs must move via coordinates');

// 7. Hot-loop guards: _memMarks tracking, bossHpTxt change-guard, quantized setDepth, and BitmapFont popDmg.
assert(src.includes('(this._memMarks||(this._memMarks=[])).push(mark);'), 'castMemoryJam must track active marks in _memMarks');
assert(src.includes('if(this._memMarks&&this._memMarks.length){'), 'update() must guard Memory Jam mark follow loop');
assert(src.includes('if(this._bossHpStr!==s){ this._bossHpStr=s; this.bossHpTxt.setText(s); }'), 'bossHpTxt.setText must be guarded by string change');
assert(src.includes('const pd=Math.round(this.player.y); if(this.player.depth!==pd)this.player.setDepth(pd);'), 'Player Y-sort depth must be quantized and guarded');
assert(src.includes('const ed=Math.round(e.y); if(e.depth!==ed)e.setDepth(ed);'), 'Enemy Y-sort depth must be quantized and guarded');
assert(src.includes('ensureDmgFont(){') && src.includes("this.textures.addCanvas('mm_dmg_font',c);"), 'popDmg must pre-bake BitmapFont mm_dmg_font');

console.log('Perf + OPPO A94 VRAM 8.3.68: Android 340/240MB budget, immediate run/stage eviction, MSAA toggle, blur-free fog, non-physics orbs, quantized depth, guarded loops and BitmapFont popDmg passed');
