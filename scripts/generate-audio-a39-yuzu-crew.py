#!/usr/bin/env python3
"""A39 Yuzu companion voices (v8.3.160 · owner 14 Dec 2026: "make voices for Yuzu's companions with ElevenLabs v4").
4 companions x 4 moments = 16 short lines, ElevenLabs eleven_v4 TTS, checked with scribe_v1 speech-to-text,
packed like A37/A38 voice: trim (-50 dB), 80 ms fade-out, -21.5 LUFS, true peak <= -1 dBTP, 32k mono 24 kHz.
Pomelo / Lime / Blood Orange reuse their A08 designed voices; Yuzling uses the bright premade voice "Jessica".
The API key is injected by the session proxy (or ELEVENLABS_API_KEY); it is never written to disk.
Output: assets/audio/acting/vo_<kind>_crew_<moment>.mp3 · ledger in assets/incoming/audio_a39/."""
import hashlib, importlib.util, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a39'
spec = importlib.util.spec_from_file_location('a38', ROOT / 'scripts/generate-audio-a38-stars.py'); a = importlib.util.module_from_spec(spec); spec.loader.exec_module(a)
g, p = a.g, a.p
VOICE = {'yuzling': 'cgSgspJ2msm6clMCkdW9', 'pomelo': 'Xdp1qgIbW7GDkljieGvZ', 'lime': 'spASFtgjKPOdUxaWIeY6', 'bloodorange': 'IuVtl3D6Kcte1EvSjvXq'}
LINES = {
  'yuzling': {'hi': 'Yuzling is here!', 'cmd': 'Chomp chomp chomp!', 'sync': 'Together with Yuzu!', 'evo': 'Look, I got bigger!'},
  'pomelo': {'hi': 'Pomelo, on guard.', 'cmd': 'Pomelo smash!', 'sync': 'Shields up, little one.', 'evo': 'Thicker peel. Stronger me.'},
  'lime': {'hi': 'Lime, ready to shoot.', 'cmd': 'Zest volley!', 'sync': 'Aim... and fire!', 'evo': 'Sharper eyes now.'},
  'bloodorange': {'hi': 'Blood Orange is brewing.', 'cmd': 'Taste this spell!', 'sync': 'Grand infusion!', 'evo': 'My magic grows.'},
}

def main():
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    ledger, manifest = [], []
    for kind, rows in LINES.items():
        vid = VOICE[kind]
        for ev, text in rows.items():
            k = 'vo_%s_crew_%s' % (kind, ev); best = None
            for take in (1, 2, 3):
                body = dict(text=text, model_id='eleven_v4')
                data, meta = g.post('/v1/text-to-speech/' + vid + '?output_format=mp3_44100_128', body)
                f = OUT / 'originals' / ('%s__t%d.mp3' % (k, take)); f.write_bytes(data)
                heard = a.stt(data); x, y = a.norm(text), a.norm(heard)
                match = sum(1 for w in x if w in y) / len(x)
                ledger.append(dict(key=k, take=take, provider='ElevenLabs TTS', endpoint='/v1/text-to-speech/{voice}', voice_id=vid, parameters=body, response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest(), stt=heard, sttWordMatch=round(match, 3)))
                print(k, 't%d' % take, 'match', round(match, 3), '|', heard, flush=True)
                if best is None or match > best[0]: best = (match, take, f)
                if match >= .95: break
            assert best[0] >= .6, (k, best)
            s0 = p.decode(best[2]); s, e = p.lead_trim(s0, -50); yv = s0[s:e].copy()
            n = min(int(p.SR * .08), len(yv) // 4); yv[-n:] *= p.np.linspace(1, 0, n)
            dst = ROOT / 'assets/audio/acting' / (k + '.mp3'); L, P = p.encode(yv, dst, 1, 24000, '32k', -21.5)
            dur = round(len(yv) * 1000 / p.SR)
            manifest.append(dict(key=k, file='assets/audio/acting/' + k + '.mp3', role=kind, moment=ev, voice_id=vid, model='eleven_v4', selectedTake=best[1], text=text, durationMs=dur, bytes=dst.stat().st_size, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(), lufs=round(L, 1), peakDbtp=P, sttWordMatch=round(best[0], 3)))
            print('packed', k, dur, 'ms', round(L, 1), 'LUFS', flush=True)
    (OUT / 'PROMPTS.json').write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')
    (OUT / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()
