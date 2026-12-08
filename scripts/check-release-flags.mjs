// v8.3.127 (audit 5.1): release AAB guard — the signed Play build must never load the game from the web,
// and a Production upload must not ship Google test ads.
//   node scripts/check-release-flags.mjs --track=testing|production [--root=DIR]
// testing (default · Closed test): fails only on server.url (live update is against Play policy for a store app)
// production: also fails on ADS_TEST=true · warns on BETA_BUILD=true (stats without opt-in) and HEROES_ALL_OPEN=true
import fs from 'node:fs';
import path from 'node:path';

const arg = k => (process.argv.find(a => a.startsWith(`--${k}=`)) || '').split('=').slice(1).join('=');
const track = (arg('track') || 'testing').toLowerCase();
const root = arg('root') || '.';
const errors = [], warns = [];

if (!['testing', 'production'].includes(track)) errors.push(`unknown --track "${track}" (use testing or production)`);

function readJson(rel) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) return null;
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { errors.push(`${rel}: not valid JSON (${e.message})`); return null; }
}
// root config (after strip-live-server) and, once `cap sync` ran, the copy packed inside the app
for (const rel of ['capacitor.config.json', 'android/app/src/main/assets/capacitor.config.json']) {
  const cfg = readJson(rel);
  if (cfg && cfg.server && cfg.server.url) errors.push(`${rel}: server.url is set (${cfg.server.url}) — run scripts/strip-live-server.mjs before building the release`);
}

function flag(file, name) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) { errors.push(`${file}: missing (cannot read ${name})`); return null; }
  const m = fs.readFileSync(p, 'utf8').match(new RegExp(`^const\\s+${name}\\s*=\\s*(true|false)\\b`, 'm'));
  if (!m) { errors.push(`${file}: could not find "const ${name}=true|false"`); return null; }
  return m[1] === 'true';
}
const ADS_TEST = flag('src/08-economy-gear-shop.js', 'ADS_TEST');
const BETA_BUILD = flag('src/09-save-stats-cloud-gm.js', 'BETA_BUILD');
const HEROES_ALL_OPEN = flag('src/07-heroes-cards-talents.js', 'HEROES_ALL_OPEN');

if (track === 'production') {
  if (ADS_TEST) errors.push('ADS_TEST=true (src/08-economy-gear-shop.js) — Production must use real ads: set it to false');
  if (BETA_BUILD) warns.push('BETA_BUILD=true (src/09-save-stats-cloud-gm.js) — run stats are sent without the player opting in');
  if (HEROES_ALL_OPEN) warns.push('HEROES_ALL_OPEN=true (src/07-heroes-cards-talents.js) — every hero is unlocked from the start');
}

const gh = !!process.env.GITHUB_ACTIONS;
for (const w of warns) console.log(gh ? `::warning::${w}` : `warning: ${w}`);
for (const e of errors) console.log(gh ? `::error::${e}` : `error: ${e}`);
console.log(`release flags (${track}): ADS_TEST=${ADS_TEST} BETA_BUILD=${BETA_BUILD} HEROES_ALL_OPEN=${HEROES_ALL_OPEN} · ${errors.length ? 'FAIL' : 'ok'}`);
process.exit(errors.length ? 1 : 0);
