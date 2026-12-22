#!/usr/bin/env python3
"""A41 side Rift audio (Cold Storage, Prism Court, Heart Seed) via the ElevenLabs API (order docs/audio_orders/A41_SIDE_RIFTS.md).
SFX: eleven_text_to_sound_v2, 3 takes per key (prompt_influence .45/.6/.75). No voice lines. The API key is injected by the session proxy
(or ELEVENLABS_API_KEY) and never written to disk. Resumable: skips anything already in PROMPTS.json."""
import hashlib, importlib.util, json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a41'
spec = importlib.util.spec_from_file_location('a37', ROOT / 'scripts/generate-audio-a37.py'); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
spec = importlib.util.spec_from_file_location('a38', ROOT / 'scripts/generate-audio-a38-stars.py'); s38 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s38)
TAIL = ' Original cute candy fantasy game sound, clean onset, close dry recording, no speech, no music, no real gun, no metal, no laser.'
SFX = [
  ('pantry_open', 1.8, 'A heavy frozen pantry door cracks its ice seal and swings open: crisp candy-ice crackle, a soft deep creak, then a gentle cold misty breath rushing out with tiny frosty sparkles, magical and cute.'),
  ('hunt_open', 1.8, 'Seven coloured crystal prisms light up one after another in a quick rising glassy shimmer, then a magical royal gate unlocks with a soft deep whoosh, grand and playful.'),
  ('seed_open', 1.8, 'A giant magical seed awakens: one slow warm soft heartbeat thump, roots gently unfurling with an earthy creak, then a sparkling blossom of flower petals opening, hopeful with a hint of danger.'),
  ('pantry_boss', 2.2, 'A giant frozen candy king rises: thick sugar ice cracking and splitting, a heavy frosty stomp, and a deep cold windy bellow like air blowing across a huge jar, cartoon epic not horror.'),
  ('hunt_boss', 2.2, 'A mischievous ringleader boss arrives: spinning circus-like swirl of magic wind, seven bright crystal glints flying together, then one big bouncy heavy boom landing, cartoon epic and cheeky.'),
  ('seed_boss', 2.2, 'An ancient plant guardian bursts out of soft soil: deep ground rumble, thick roots tearing upward with woody cracks, leaves rustling, and a low earthy hollow roar made of wind, cartoon epic not horror.'),
]
VO = []

def main():
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    lp = OUT / 'PROMPTS.json'; ledger = json.loads(lp.read_text()) if lp.exists() else []
    done = {(r['key'], r.get('take', 1)) for r in ledger}
    save = lambda: lp.write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')
    for n, sec, p in SFX:
        k = 'sfx_a41_' + n
        for t, inf in ((1, .45), (2, .6), (3, .75)):
            if (k, t) in done: continue
            path = '/v1/sound-generation?output_format=mp3_44100_128'
            body = dict(text=p + TAIL, duration_seconds=max(.5, sec), loop=False, prompt_influence=inf, model_id='eleven_text_to_sound_v2')
            data, meta = g.post(path, body); f = OUT / 'originals' / ('%s__t%d.mp3' % (k, t)); f.write_bytes(data)
            subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'null', '-'], check=True)
            ledger.append(dict(key=k, take=t, provider='ElevenLabs Sound Effects', endpoint='/v1/sound-generation', parameters=body, response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest())); save()
            print('sfx', k, 't%d' % t, len(data), flush=True)
    for k, text in VO:
        if any(r['key'] == k for r in ledger): continue
        best = None
        for t in (1, 2, 3):
            body = dict(text=text, model_id='eleven_v4')
            data, meta = g.post('/v1/text-to-speech/' + g.RUBY + '?output_format=mp3_44100_128', body); f = OUT / 'originals' / ('%s__t%d.mp3' % (k, t)); f.write_bytes(data)
            heard = s38.stt(data); a, b = s38.norm(text), s38.norm(heard); match = sum(1 for w in a if w in b) / len(a)
            ledger.append(dict(key=k, take=t, provider='ElevenLabs TTS', endpoint='/v1/text-to-speech/{ruby}', voice_id=g.RUBY, parameters=body, response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest(), stt=heard, sttWordMatch=round(match, 3))); save()
            print('vo', k, 't%d' % t, round(match, 3), '|', heard, flush=True)
            if best is None or match > best[0]: best = (match, t)
            if match >= .95: break
        for r in ledger:
            if r['key'] == k: r['selected'] = r['take'] == best[1]
        save(); assert best[0] >= .9, (k, best)

if __name__ == '__main__':
    main()
