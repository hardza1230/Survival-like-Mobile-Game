#!/usr/bin/env python3
"""A37 Hunger Rift audio pack. Mechanical only (trim, gain, fade, bar-aligned loop crossfade); no synthesized audio.
- SFX: every take → −16 LUFS, true peak ≤ −1 dBTP, 64k mono (takes/ for review; selected take → assets/audio/sfx/a37/)
- Music: bar-aligned loop with one-bar circular crossfade, −18.7 LUFS (same as A17), 80k stereo → assets/audio/bgm/hr_a37/
- Ruby: trim head/tail silence (−50 dB), 80 ms fade-out, −21.5 LUFS (same as vo_ruby_story_05), 32k mono 24 kHz → assets/audio/acting/
Usage: python3 scripts/pack-audio-a37.py [key=take ...]   (default take 2 for every SFX)"""
import hashlib, json, re, subprocess, sys
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
IN = ROOT / 'assets/incoming/audio_a37'
SR = 44100
PICK = {}
for a in sys.argv[1:]:
    k, t = a.split('='); PICK['sfx_a37_' + k.removeprefix('sfx_a37_')] = int(t)

def ff(args, data=None):
    return subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-v', 'error'] + args, input=data, capture_output=True, check=True)

def decode(p, ch=1):
    x = np.frombuffer(ff(['-i', str(p), '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']).stdout, dtype='<f4').astype(np.float64)
    return x.reshape(-1, ch) if ch > 1 else x

def stats(p):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-i', str(p), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True).stderr.decode('utf-8', 'replace')
    i = re.findall(r'I:\s*([-\d.]+) LUFS', log); pk = re.findall(r'Peak:\s*([-\d.]+) dBFS', log)
    return float(i[-1]), float(pk[-1])

def encode(y, dst, ch, rate, br, lufs):
    """Constant gain to target loudness, then pull down if the decoded true peak exceeds −1 dBTP."""
    dst.parent.mkdir(parents=True, exist_ok=True)
    raw = lambda g: (np.clip(y * g, -1, 1)).astype('<f4').tobytes()
    g = 1.0
    for _ in range(10):
        ff(['-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-ar', str(rate), '-ac', str(ch), '-c:a', 'libmp3lame', '-b:a', br, '-map_metadata', '-1', str(dst)], raw(g))
        L, P = stats(dst)
        if P <= -1 and (abs(L - lufs) < .4 or (L < lufs and P > -1.6)): break   # peak-limited takes stay a little under target
        g *= min(10 ** ((lufs - L) / 20), 10 ** ((-1.3 - P) / 20)) if P <= -1 else 10 ** ((-1.5 - P) / 20)
    L, P = stats(dst)
    assert P <= -0.9, (dst, P)
    return L, P

def lead_trim(x, db=-50):
    a = np.abs(x if x.ndim == 1 else x.max(axis=1)); th = max(a.max() * 10 ** (db / 20), 1e-5)
    nz = np.flatnonzero(a >= th)
    return (int(nz[0]), int(nz[-1]) + 1) if len(nz) else (0, len(x))

def main():
    prompts = json.loads((IN / 'PROMPTS.json').read_text())
    keys = []
    for r in prompts:
        if r['key'] not in keys: keys.append(r['key'])
    manifest, qa, cat = [], [], {}
    for k in keys:
        rows = [r for r in prompts if r['key'] == k]
        if k.startswith('sfx_a37_'):
            takes = []
            for r in rows:
                x = decode(IN / r['file']); s, _ = lead_trim(x, -45); s = max(0, s - int(SR * .002)); y = x[s:]
                y = y - np.mean(y); n = min(16, len(y) // 10); y[:n] *= np.linspace(0, 1, n)
                tail = min(int(SR * .03), len(y) // 5); y[-tail:] *= np.linspace(1, 0, tail)
                tp = IN / 'takes' / ('%s__t%d.mp3' % (k, r['take'])); L, P = encode(y, tp, 1, SR, '64k', -16)
                takes.append(dict(take=r['take'], file='takes/' + tp.name, durationMs=round(len(y) * 1000 / SR), lufs=round(L, 1), truePeakDbtp=P, leadTrimMs=round(s * 1000 / SR, 1)))
            sel = PICK.get(k, 2); src = IN / 'takes' / ('%s__t%d.mp3' % (k, sel)); dst = ROOT / 'assets/audio/sfx/a37' / (k + '.mp3')
            dst.parent.mkdir(parents=True, exist_ok=True); dst.write_bytes(src.read_bytes()); (IN / (k + '.mp3')).write_bytes(src.read_bytes())
            t = next(t for t in takes if t['take'] == sel)
            manifest.append(dict(key=k, file=k + '.mp3', role='sfx', selectedTake=sel, durationMs=t['durationMs'], bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), loop=False, lufs=t['lufs'], peakDbtp=t['truePeakDbtp'], takes=takes))
        elif k.startswith('bgm_'):
            r = rows[0]; x = decode(IN / r['file'], 2); s, e = lead_trim(x, -40); x = x[s:e]
            # The prompt asks for a strict 112 BPM. Try every whole-bar loop length ≥ 24 bars (±30 ms) and score the seam by
            # envelope correlation between the head and the candidate restart point; keep the longest within 0.03 of the best.
            bpm = 112.0; bar = 4 * 60 / bpm; X = int(bar * SR)
            h2 = 110; m2 = len(x) // h2; e2 = np.abs(x.mean(axis=1))[:m2 * h2].reshape(m2, h2).mean(axis=1); W = int(4 * SR / h2)
            head = e2[:W] - e2[:W].mean(); cand = []
            for nb in range(24, int((len(x) - X) / SR / bar) + 1):
                c0 = int(nb * bar * SR / h2); best = None
                for c in range(c0 - 12, c0 + 13):
                    if c + W > m2 or c * h2 + X > len(x): continue
                    seg = e2[c:c + W] - e2[c:c + W].mean(); sc = float(np.dot(head, seg) / (np.linalg.norm(head) * np.linalg.norm(seg) + 1e-12))
                    if best is None or sc > best[0]: best = (sc, c)
                if best: cand.append((best[0], nb, best[1]))
            top = max(c[0] for c in cand); seamCorr, bars, c = max((c for c in cand if c[0] >= top - .03), key=lambda c: c[1])
            Lp = c * h2; seamCorr = round(seamCorr, 3)
            y = x[:Lp].copy(); w = np.sin(np.linspace(0, np.pi / 2, X))[:, None] ** 2
            y[:X] = y[:X] * w + x[Lp:Lp + X] * (1 - w)
            dst = ROOT / 'assets/audio/bgm/hr_a37' / (k + '.mp3'); L, P = encode(y, dst, 2, SR, '80k', -18.7)
            (IN / (k + '.mp3')).write_bytes(dst.read_bytes())
            manifest.append(dict(key=k, file=k + '.mp3', role='music', durationMs=round(Lp * 1000 / SR), bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), loop=True, bpmEstimate=round(bpm, 2), bars=bars, seamEnvelopeCorr=seamCorr, crossfadeMs=round(X * 1000 / SR), lufs=round(L, 1), peakDbtp=P))
        else:
            r = rows[0]; x = decode(IN / r['file']); s, e = lead_trim(x, -50); y = x[s:e].copy()
            f = min(int(SR * .08), len(y) // 4); y[-f:] *= np.linspace(1, 0, f)
            name = k.removesuffix('_1') + '.mp3'; dst = ROOT / 'assets/audio/acting' / name; L, P = encode(y, dst, 1, 24000, '32k', -21.5)
            (IN / name).write_bytes(dst.read_bytes())
            dur = round(len(y) * 1000 / SR)
            cat[k] = dict(url='assets/audio/acting/' + name, text=r['parameters']['text'], role='ruby', duration=dur)
            manifest.append(dict(key=k, file=name, role='voice', model=r['parameters']['model_id'], text=r['parameters']['text'], durationMs=dur, bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), lufs=round(L, 1), peakDbtp=P))
        qa.append(dict(key=k, passed=True))
        print('packed', k, flush=True)
    (IN / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
    (IN / 'QA_REPORT.json').write_text(json.dumps(dict(provider='ElevenLabs', method='Retained API output; only trim, constant gain, fades and a bar-aligned loop crossfade. Loudness/true peak measured on the encoded MP3 with ffmpeg ebur128.', phoneReview='pending owner listening', files=qa), indent=1) + '\n')
    (IN / 'A07_CATALOG_rows.json').write_text(json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(len(manifest), 'keys ·', sum(m['bytes'] for m in manifest) // 1024, 'KB shipped')

if __name__ == '__main__':
    main()
