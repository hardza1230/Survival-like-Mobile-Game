#!/usr/bin/env node
// v8.3.249 owner: no size cap any more. This only reports the shipped size (www/ without *-review.* pages) and warns above 200 MB,
// where Google Play shows a mobile-data notice. Run after scripts/build-www.mjs; ci-checks.sh calls it in build().
import fs from 'node:fs'; import path from 'node:path';
const WARN = 200 * 1e6;
let total = 0; const big = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else if (!/-review\./.test(e.name)) { const s = fs.statSync(p).size; total += s; big.push([s, p]); } } })('www');
const mb = n => (n / 1048576).toFixed(1) + ' MB';
console.log('shipped app size: ' + mb(total));
if (total > WARN) { big.sort((a, b) => b[0] - a[0]); console.log('largest files:\n' + big.slice(0, 8).map(([s, p]) => '  ' + mb(s) + '  ' + p).join('\n')); }
if (total > WARN) console.log('NOTE: over 200 MB — see docs/STATUS.md (Play upload size)');
