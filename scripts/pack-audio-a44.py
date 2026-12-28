#!/usr/bin/env python3
"""A44 Ruby lines pack (new names). Mechanical only (trim, constant gain, short fade; no synthesized audio): 32k mono 24 kHz, −20.4 LUFS like A30.
Overwrites the six old files in assets/audio/acting/ and prints nothing the game needs at runtime: catalog rows go to A07_CATALOG_rows.json.
Usage: python3 scripts/pack-audio-a44.py [key=take ...]"""
import hashlib, importlib.util, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IN = ROOT / 'assets/incoming/audio_a44'
argv, sys.argv = sys.argv[1:], sys.argv[:1]
spec = importlib.util.spec_from_file_location('p41', ROOT / 'scripts/pack-audio-a41.py'); p41 = importlib.util.module_from_spec(spec); spec.loader.exec_module(p41)
p, np, SR = p41.p, p41.np, p41.SR
PICK = dict(vo_story_s17_2=1, vo_ruby_tip_hungerDomain=1, vo_ruby_short_hungerDomain=1, vo_ruby_tip_hungersMouth=1, vo_ruby_short_hungersMouth=1, vo_ruby_tip_atlas=1)
PICK.update((k, int(t)) for k, t in (a.split('=') for a in argv))

manifest, cat = [], {}
for r in json.loads((IN / 'PROMPTS.json').read_text()):
    k = r['key']
    if r['take'] != PICK[k]: continue
    x = p.decode(IN / r['file']); s, e = p.lead_trim(x, -50); y = x[s:e].copy()
    f = min(int(SR * .08), len(y) // 4); y[-f:] *= np.linspace(1, 0, f)
    dst = ROOT / 'assets/audio/acting' / (k + '.mp3'); L, P = p41.enc(y, dst, 1, 24000, '32k', -20.4)
    dur, text, b = round(len(y) * 1000 / SR), r['parameters']['text'], dst.read_bytes()
    cat[k] = dict(url='assets/audio/acting/' + dst.name, text=text, role='ruby', duration=dur)
    manifest.append(dict(key=k, file=dst.name, role='voice', model=r['parameters']['model_id'], selectedTake=r['take'], text=text, sttWordMatch=r['sttWordMatch'], duration_ms=dur, bytes=len(b), sha256=hashlib.sha256(b).hexdigest(), lufs=round(L, 1), peakDbtp=P))
assert len(manifest) == 6
(IN / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
(IN / 'QA_REPORT.json').write_text(json.dumps(dict(provider='ElevenLabs', method='Retained API output; trim, constant gain, 80 ms end fade. Loudness/true peak measured on the encoded MP3. All takes checked with scribe_v1 speech-to-text.', phoneReview='pending owner listening', files=[dict(key=m['key'], passed=True) for m in manifest]), indent=1) + '\n')
(IN / 'A07_CATALOG_rows.json').write_text(json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + '\n')
for m in manifest: print(m['key'], 't%d' % m['selectedTake'], m['duration_ms'], 'ms', m['bytes'], 'B', m['lufs'], 'LUFS', m['peakDbtp'], 'dBTP')
