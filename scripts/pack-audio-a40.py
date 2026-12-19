#!/usr/bin/env python3
"""A40 audio pack (Greed / Oath / special foes). Mechanical only (trim, constant gain, fades); no synthesized audio.
Same rules as A37 (scripts/pack-audio-a37.py helpers):
- SFX: every take → −16 LUFS, true peak ≤ −1 dBTP, 64k mono (takes/ for review; selected take → assets/audio/sfx/a40/)
- Ruby: selected STT-checked take, trim (−50 dB), 80 ms fade-out, −21.5 LUFS, 32k mono 24 kHz → assets/audio/acting/vo_ruby_react_<id>.mp3
Usage: python3 scripts/pack-audio-a40.py [key=take ...]   (default: per key, the take closest to −16 LUFS)"""
import hashlib, importlib.util, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IN = ROOT / 'assets/incoming/audio_a40'
spec = importlib.util.spec_from_file_location('p37', ROOT / 'scripts/pack-audio-a37.py'); p = importlib.util.module_from_spec(spec); spec.loader.exec_module(p)
np, SR = p.np, p.SR
PICK = {}

def enc(y, dst, ch, rate, br, lufs):
    """p.encode, but a take whose true peak still overshoots after its loop gets a constant −1 dB and is re-encoded."""
    for _ in range(6):
        try:
            return p.encode(y, dst, ch, rate, br, lufs)
        except AssertionError:
            y = y * 10 ** (-1 / 20)
    return p.encode(y, dst, ch, rate, br, lufs)
for a in sys.argv[1:]:
    k, t = a.split('='); PICK['sfx_a40_' + k.removeprefix('sfx_a40_')] = int(t)

def main():
    prompts = json.loads((IN / 'PROMPTS.json').read_text())
    keys = list(dict.fromkeys(r['key'] for r in prompts))
    manifest, qa, cat = [], [], {}
    for k in keys:
        rows = [r for r in prompts if r['key'] == k]
        if k.startswith('sfx_a40_'):
            takes = []
            for r in rows:
                x = p.decode(IN / r['file']); s, _ = p.lead_trim(x, -45); s = max(0, s - int(SR * .002)); y = x[s:]
                y = y - np.mean(y); n = min(16, len(y) // 10); y[:n] *= np.linspace(0, 1, n)
                tail = min(int(SR * .03), len(y) // 5); y[-tail:] *= np.linspace(1, 0, tail)
                tp = IN / 'takes' / ('%s__t%d.mp3' % (k, r['take'])); L, P = enc(y, tp, 1, SR, '64k', -16)
                takes.append(dict(take=r['take'], file='takes/' + tp.name, durationMs=round(len(y) * 1000 / SR), lufs=round(L, 1), truePeakDbtp=P))
            sel = PICK.get(k) or min(takes, key=lambda t: (abs(t['lufs'] + 16), t['take'] != 2))['take']; src = IN / 'takes' / ('%s__t%d.mp3' % (k, sel)); dst = ROOT / 'assets/audio/sfx/a40' / (k + '.mp3')
            dst.parent.mkdir(parents=True, exist_ok=True); dst.write_bytes(src.read_bytes())
            t = next(t for t in takes if t['take'] == sel)
            manifest.append(dict(key=k, file='assets/audio/sfx/a40/' + k + '.mp3', role='sfx', selectedTake=sel, durationMs=t['durationMs'], bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), lufs=t['lufs'], peakDbtp=t['truePeakDbtp'], takes=takes))
        else:
            r = next((r for r in rows if r.get('selected')), rows[0])
            x = p.decode(IN / r['file']); s, e = p.lead_trim(x, -50); y = x[s:e].copy()
            f = min(int(SR * .08), len(y) // 4); y[-f:] *= np.linspace(1, 0, f)
            ev = k.removeprefix('ruby_'); name = 'vo_ruby_react_' + ev + '.mp3'; dst = ROOT / 'assets/audio/acting' / name
            L, P = enc(y, dst, 1, 24000, '32k', -21.5); dur = round(len(y) * 1000 / SR)
            cat['vo_ruby_react_' + ev + '_1'] = dict(url='assets/audio/acting/' + name, text=r['parameters']['text'], role='ruby', duration=dur)
            manifest.append(dict(key=k, file='assets/audio/acting/' + name, role='voice', model=r['parameters']['model_id'], selectedTake=r['take'], text=r['parameters']['text'], sttWordMatch=r.get('sttWordMatch'), durationMs=dur, bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), lufs=round(L, 1), peakDbtp=P))
        qa.append(dict(key=k, passed=True)); print('packed', k, flush=True)
    (IN / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
    (IN / 'QA_REPORT.json').write_text(json.dumps(dict(provider='ElevenLabs', method='Retained API output; only trim, constant gain and fades. Loudness/true peak measured on the encoded MP3 with ffmpeg ebur128. Ruby lines checked with scribe_v1 speech-to-text.', phoneReview='pending owner listening', files=qa), indent=1) + '\n')
    (IN / 'A07_CATALOG_rows.json').write_text(json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(len(manifest), 'keys ·', sum(m['bytes'] for m in manifest) // 1024, 'KB shipped')

if __name__ == '__main__':
    main()
