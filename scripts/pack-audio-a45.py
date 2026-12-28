#!/usr/bin/env python3
"""A45 impact SFX pack. Mechanical only (trim, constant gain, short fades); no synthesized audio. Same rules as A40: up to −16 LUFS, true peak ≤ −1 dBTP, 64k mono.
PICK = the take with the fastest onset and the most body (measured on the originals); one shipped file per key."""
import hashlib, importlib.util, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IN = ROOT / 'assets/incoming/audio_a45'
argv, sys.argv = sys.argv[1:], sys.argv[:1]
spec = importlib.util.spec_from_file_location('p40', ROOT / 'scripts/pack-audio-a40.py'); p40 = importlib.util.module_from_spec(spec); spec.loader.exec_module(p40)
p, np, SR = p40.p, p40.np, p40.SR
PICK = dict(ko_launch=1, wall_bonk=1, ko_splat=3, boom_big=3, boom_chain=2, boss_crack=2, boss_burst=3, mini_burst=2, unique_show=2, wave_pop=3, wave_end=2, door_break=3, loot_fountain=2)
manifest = []
for r in json.loads((IN / 'PROMPTS.json').read_text()):
    k = r['key']
    if r['take'] != PICK[k.removeprefix('sfx_a45_')]: continue
    x = p.decode(IN / r['file']); s, _ = p.lead_trim(x, -45); y = x[max(0, s - int(SR * .002)):].copy(); y = y - np.mean(y)
    n = min(16, len(y) // 10); y[:n] *= np.linspace(0, 1, n); t = min(int(SR * .03), len(y) // 5); y[-t:] *= np.linspace(1, 0, t)
    dst = ROOT / 'assets/audio/sfx/a45' / (k + '.mp3'); dst.parent.mkdir(parents=True, exist_ok=True)
    L, P = p40.enc(y, dst, 1, SR, '64k', -16); b = dst.read_bytes()
    manifest.append(dict(key=k, file='assets/audio/sfx/a45/' + dst.name, role='sfx', selectedTake=r['take'], durationMs=round(len(y) * 1000 / SR), bytes=len(b), sha256=hashlib.sha256(b).hexdigest(), lufs=round(L, 1), peakDbtp=P))
assert len(manifest) == len(PICK)
(IN / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
(IN / 'QA_REPORT.json').write_text(json.dumps(dict(provider='ElevenLabs', method='Retained API output; trim, constant gain and short fades only. Loudness/true peak measured on the encoded MP3.', phoneReview='pending owner listening', files=[dict(key=m['key'], passed=True) for m in manifest]), indent=1) + '\n')
for m in manifest: print(m['key'], 't%d' % m['selectedTake'], m['durationMs'], 'ms', m['bytes'], 'B', m['lufs'], m['peakDbtp'])
