const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');

(async () => {
  const gjs = fs.readFileSync('game.js', 'utf8');

  // 1. No dead boss drainPull assignments or misleading "pull" boss banners remain
  assert(!/\.drainPull\s*=\s*\{/.test(gjs), 'dead boss drainPull object assignments must be removed');
  for (const stale of [
    'Run against the pull',
    'The wind pulls to the center',
    'It pulls you in and eats the plates',
    'The throne pulls every memory',
    'The wind pulls you in',
    'The Bloom breathes in — walk against the pull',
    'It pulls you in and bursts',
    'The vault pulls everything in',
    'The Hunger pulls you in',
    'Darkness pulls, rings burst'
  ]) {
    assert(!gjs.includes(stale), 'stale pull banner text still present: ' + stale);
  }
  for (const expected of [
    'Plates drift to its mouth to heal it — dash into a plate to make it choke!',
    'Freezing winds slow your steps — weave through the shockwaves!',
    'Cross the shockwaves, then slip through the open wedge!',
    'Watch the seals close in, then slip through the bullet gap!'
  ]) {
    assert(gjs.includes(expected), 'expected updated banner missing: ' + expected);
  }

  // 2. Service worker prune-assets message removes stale/orphaned asset hashes safely
  {
    const entries = new Map([
      ['https://game.test/Surv/assets/art/a.webp?v=old123', new Response('old')],
      ['https://game.test/Surv/assets/art/a.webp?v=cur456', new Response('cur')],
      ['https://game.test/Surv/assets/art/gone.webp?v=dead', new Response('gone')],
      ['https://game.test/Surv/assets/art/entry/loader.css', new Response('no-v')],
    ]);
    const handlers = {};
    let clientCount = 1;
    const cache = {
      match: async r => entries.get(r.url)?.clone(),
      put: async (r, v) => entries.set(r.url, v.clone()),
      keys: async () => [...entries.keys()].map(u => new Request(u)),
      delete: async r => entries.delete(r.url),
    };
    const ctx = {
      Request, Response, Headers, URL, Map, setTimeout,
      caches: { open: async () => cache },
      fetch: async () => new Response('net'),
      self: {
        location: { origin: 'https://game.test', href: 'https://game.test/Surv/sw.js' },
        addEventListener: (k, fn) => { handlers[k] = fn; },
        skipWaiting() {},
        clients: { claim() {}, matchAll: async () => Array.from({ length: clientCount }, () => ({})) },
      },
    };
    vm.runInNewContext(fs.readFileSync('sw.js', 'utf8'), ctx);
    assert.equal(typeof handlers.message, 'function', 'sw.js must listen for message');

    // Multi-tab guard: do not prune while >1 window client is open
    clientCount = 2;
    let waitP;
    handlers.message({ data: { type: 'prune-assets', versions: { 'assets/art/a.webp': 'cur456' } }, waitUntil: p => { waitP = p; } });
    await waitP;
    assert(entries.has('https://game.test/Surv/assets/art/a.webp?v=old123'), 'multi-tab guard keeps old hash');

    // Single client: prunes old hash and removed asset, keeps current hash and unversioned entry
    clientCount = 1;
    handlers.message({ data: { type: 'prune-assets', versions: { 'assets/art/a.webp': 'cur456' } }, waitUntil: p => { waitP = p; } });
    await waitP;
    assert(!entries.has('https://game.test/Surv/assets/art/a.webp?v=old123'), 'old hash must be deleted');
    assert(!entries.has('https://game.test/Surv/assets/art/gone.webp?v=dead'), 'removed asset must be deleted');
    assert(entries.has('https://game.test/Surv/assets/art/a.webp?v=cur456'), 'current hash must be kept');
    assert(entries.has('https://game.test/Surv/assets/art/entry/loader.css'), 'unversioned entry untouched');
  }

  // 3. Save.save() debounces only during live combat and flushes immediately on state exit / force / cancel
  {
    const saveSrc = fs.readFileSync('src/09-save-stats-cloud-gm.js', 'utf8');
    const saveBlock = saveSrc.slice(0, saveSrc.indexOf('\n  unlockCoreCharacters(')) + '\n  reset(){ this.cancelSave?.(); try{ localStorage.removeItem("mochi_save"); }catch(e){} }\n};';
    const store = {};
    let writes = 0, timerFn = null, timerCleared = 0, gameState = 'menu', sceneActive = true;
    const ctx = {
      DEFAULT_SETTINGS: { sound: true },
      clampSugar: n => Math.max(0, Math.min(999999999, Math.floor(Number(n) || 0))),
      Tele: { id: () => 'dev1' },
      Cloud: { queuePush() {} },
      localStorage: {
        getItem: k => store[k] ?? null,
        setItem: (k, v) => { store[k] = String(v); if (k === 'mochi_save') writes++; },
        removeItem: k => { delete store[k]; },
      },
      window: {
        __g: { scene: { getScene: name => name === 'Game' ? { state: gameState, sys: { isActive: () => sceneActive } } : null } },
        addEventListener() {},
      },
      document: { visibilityState: 'visible', addEventListener() {} },
      setTimeout: fn => { timerFn = fn; return 77; },
      clearTimeout: id => { if (id === 77) { timerCleared++; timerFn = null; } },
      Date, Math, Number, Object, Array, JSON,
    };
    vm.runInNewContext(saveBlock + '\nglobalThis.Save = Save;', ctx);
    const { Save } = ctx;

    // Menu save writes immediately
    Save.data.sugar = 50;
    Save.save();
    assert.equal(writes, 1, 'menu save writes immediately');

    // Live play coalesces multiple saves until timer or flushSave()
    gameState = 'play';
    Save.data.sugar = 60; Save.save();
    Save.data.sugar = 75; Save.save();
    assert.equal(writes, 1, 'combat saves are coalesced');
    assert(timerFn, 'debounce timer scheduled');
    assert.equal(Save.flushSave(), true, 'flushSave flushes pending combat save');
    assert.equal(writes, 2, 'flushSave wrote once');
    assert.equal(JSON.parse(store.mochi_save).sugar, 75);
    assert.equal(Save.flushSave(), false, 'second flushSave is no-op');

    // Reset cancels pending combat save so stale timer never overwrites wiped save
    Save.data.sugar = 99; Save.save();
    assert(timerFn, 'timer scheduled before reset');
    Save.reset();
    assert.equal(timerFn, null, 'reset cleared pending timer');
    assert.equal(store.mochi_save, undefined, 'reset removed mochi_save');
  }

  // 4. bump-version.mjs syncs core docs automatically
  const bumpSrc = fs.readFileSync('scripts/bump-version.mjs', 'utf8');
  assert(bumpSrc.includes('README.md') && bumpSrc.includes('docs/PROJECT_SUMMARY_TH.md') && bumpSrc.includes('docs/STATUS.md'), 'bump-version must auto-sync core docs');

  console.log('v8.3.66 boss banner consistency, SW cache pruning, combat Save debounce, and auto-doc sync passed');
})().catch(e => { console.error(e); process.exitCode = 1; });
