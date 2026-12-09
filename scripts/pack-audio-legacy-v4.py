#!/usr/bin/env python3
"""Legacy voice refresh (Eleven v4, natural tempo) → the same runtime files the game already plays.
28 lines from A08/A11/A18/A20/A22/A25/A27 that were sped up or had pauses trimmed. Each master replaces
MANIFEST `replaces.runtime` in place (keys unchanged), at the loudness of the file it replaces, true peak ≤ −1 dB,
voice standard 32 kbps mono 24 kHz (wire-art §2b). Prints new durations for A07_CATALOG and patches them in src/05; PACKED.json records new file → superseded delivery (tests/_packed.cjs)."""
import hashlib, json, os, re, subprocess, sys
SRC = 'assets/incoming/audio_legacy_v4'
rows = json.load(open(SRC + '/MANIFEST.json')); assert len(rows) == 28, len(rows)
def lufs(p):
    e = subprocess.run(['ffmpeg', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
packed = {}
cat_path = 'src/05-assets-audio-loading.js'; cat = open(cat_path).read(); total = 0
for m in rows:
    p = os.path.join(SRC, m['file']); d = open(p, 'rb').read()
    assert len(d) == m['bytes'] and hashlib.sha256(d).hexdigest() == m['sha256'], m['key']
    out = m['replaces']['runtime']; assert os.path.exists(out), out
    target = lufs(out)
    gain = target - lufs(p)
    tmp = out + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-af', f'volume={gain:.2f}dB,alimiter=limit=0.89:level=false',
                    '-ac', '1', '-ar', '24000', '-b:a', '32k', tmp], check=True)
    os.replace(tmp, out); ms = round(dur(out) * 1000); total += os.path.getsize(out)
    rp = m['replaces']; packed[out] = {'key': m['key'], 'packed_sha256': hashlib.sha256(open(out, 'rb').read()).hexdigest(), 'replaces_sha256': hashlib.sha256(open(rp['file'], 'rb').read()).hexdigest(), 'replaces_file': rp['file']}
    k = m['key']; pat = re.compile(r'("' + re.escape(k) + r'":\{[^}]*?"duration":)(\d+)')
    if pat.search(cat): cat = pat.sub(lambda g: g.group(1) + str(ms), cat, count=1); note = 'catalog'
    else: note = 'no catalog row'
    print(f'{k:34s} {ms:5d} ms  target {target:6.1f} LUFS  {os.path.getsize(out):6d} B  {note}')
open(cat_path, 'w').write(cat); json.dump(packed, open(SRC + '/PACKED.json', 'w'), indent=1)
print('total', total, 'bytes')
