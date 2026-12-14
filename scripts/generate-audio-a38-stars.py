#!/usr/bin/env python3
"""A38 Ruby star-tip re-record (v8.3.157 · owner 14 Dec 2026: Story stars now = Easy / Medium / Hard).
Generates the two starTeach lines with ElevenLabs eleven_v4 (Ruby voice), checks them with scribe_v1 speech-to-text,
then packs them like A37 voice: trim (−50 dB), 80 ms fade-out, −21.5 LUFS, true peak ≤ −1 dBTP, 32k mono 24 kHz.
The API key is injected by the session proxy (or ELEVENLABS_API_KEY); it is never written to disk.
Output: assets/audio/acting/vo_ruby_guide_stars_{1,2}.mp3 (same keys/paths) · ledger in assets/incoming/audio_a38/."""
import hashlib, importlib.util, json, re, sys, urllib.request, urllib.error, uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a38'
spec = importlib.util.spec_from_file_location('a37', ROOT / 'scripts/generate-audio-a37.py'); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
spec = importlib.util.spec_from_file_location('p37', ROOT / 'scripts/pack-audio-a37.py'); p = importlib.util.module_from_spec(spec); spec.loader.exec_module(p)
VO = [
  ('vo_ruby_guide_stars_1', 'Each floor has three stars: clear it on Easy, Medium and Hard.'),
  ('vo_ruby_guide_stars_2', 'Replay a cleared floor to pick a harder level. New stars give bonus Sugar.'),
]

def stt(data):
    b = uuid.uuid4().hex
    body = (('--%s\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n' % b).encode()
            + ('--%s\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n' % b).encode() + data + ('\r\n--%s--\r\n' % b).encode())
    req = urllib.request.Request('https://api.elevenlabs.io/v1/speech-to-text', data=body, headers={'xi-api-key': g.key(), 'Content-Type': 'multipart/form-data; boundary=' + b}, method='POST')
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read()).get('text', '')

def norm(s):
    return re.sub(r'[^a-z0-9 ]', '', s.lower().replace('’', "'")).split()

def main():
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    ledger, manifest = [], []
    for k, text in VO:
        best = None
        for take in (1, 2, 3):
            data, meta = g.post('/v1/text-to-speech/' + g.RUBY + '?output_format=mp3_44100_128', dict(text=text, model_id='eleven_v4'))
            f = OUT / 'originals' / ('%s__t%d.mp3' % (k, take)); f.write_bytes(data)
            heard = stt(data); a, b = norm(text), norm(heard)
            match = sum(1 for w in a if w in b) / len(a)
            ledger.append(dict(key=k, take=take, provider='ElevenLabs TTS', endpoint='/v1/text-to-speech/{ruby}', voice_id=g.RUBY, parameters=dict(text=text, model_id='eleven_v4'), response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest(), stt=heard, sttWordMatch=round(match, 3)))
            print(k, 't%d' % take, 'match', round(match, 3), '|', heard, flush=True)
            if best is None or match > best[0]: best = (match, take, f)
            if match >= .95: break
        assert best[0] >= .9, (k, best)
        x = p.decode(best[2]); s, e = p.lead_trim(x, -50); y = x[s:e].copy()
        n = min(int(p.SR * .08), len(y) // 4); y[-n:] *= p.np.linspace(1, 0, n)
        dst = ROOT / 'assets/audio/acting' / (k + '.mp3'); L, P = p.encode(y, dst, 1, 24000, '32k', -21.5)
        dur = round(len(y) * 1000 / p.SR)
        manifest.append(dict(key=k, file='assets/audio/acting/' + k + '.mp3', role='voice', model='eleven_v4', selectedTake=best[1], text=text, durationMs=dur, bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), lufs=round(L, 1), peakDbtp=P, sttWordMatch=round(best[0], 3)))
        print('packed', k, dur, 'ms', round(L, 1), 'LUFS', flush=True)
    (OUT / 'PROMPTS.json').write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')
    (OUT / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()
