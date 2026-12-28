#!/usr/bin/env python3
"""A45 impact and finisher SFX via the ElevenLabs API (order docs/audio_orders/A45_IMPACT_FEEL.md).
Model: eleven_text_to_sound_v3 (newest sound-effect model; eleven_v4 is speech only). One take per key (owner: no extra takes); the first 11 keys were already generated with 3, the best measured one was kept.
The API key is injected by the session proxy (or ELEVENLABS_API_KEY) and never written to disk. Resumable: skips takes already in PROMPTS.json."""
import hashlib, importlib.util, json, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a45'
spec = importlib.util.spec_from_file_location('a37', ROOT / 'scripts/generate-audio-a37.py'); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
TAIL = ' Original cute candy fantasy action game sound effect, very punchy and satisfying, clean immediate onset, close dry recording, no speech, no music, no gun, no laser.'
SFX = [
  ('ko_launch', 0.6, 'A chubby mochi monster gets smacked away: one fat rubbery slap with a short fast whoosh flying off.'),
  ('wall_bonk', 0.5, 'A soft rubbery mochi ball bounces hard off a stone wall: one bouncy hollow bonk with a tiny springy wobble.'),
  ('ko_splat', 0.6, 'Sticky rice dough splats and bursts into small soft chunks: one juicy wet pop with light bits scattering.'),
  ('boom_big', 1.5, 'A big candy explosion: a very short inward suck of air, then a deep heavy round boom with strong low punch, then sugar crumbs raining down.'),
  ('boom_chain', 0.8, 'One short tight round explosion pop with a punchy low thump and a crisp sugar crackle on top, quick tail.'),
  ('boss_crack', 0.7, 'A giant hard caramel shell cracks deeply: one sharp heavy crack with small splinters.'),
  ('boss_burst', 2.6, 'A giant candy monster finally bursts: a half-second rising pressure, then a huge deep satisfying explosion, then a long glittering shower of candies and coins landing.'),
  ('mini_burst', 1.5, 'A large candy monster bursts apart: one heavy deep pop explosion with crunchy shell pieces and a short shower of candies.'),
  ('unique_show', 1.2, 'A heroic power-up entrance: a fast airy whoosh sweeping in, ending in one strong deep impact with a bright magical shimmer.'),
  ('wave_pop', 0.5, 'One very short bright bubble pop with a soft round low thump.'),
  ('wave_end', 1.6, 'A victory shockwave rolls outward: a quick rising sweep, then a wide warm deep thump that spreads away with soft sparkles.'),
  ('door_break', 1.4, 'A thick barricade breaks open: a heavy crash with chunks of rock and wood tumbling away, dusty tail.'),
  ('loot_fountain', 1.8, 'Many candies and golden coins shoot up like a fountain and land bouncing one after another, bright, rich and rewarding.'),
]

def one(job):
    k, t, body = job
    data, meta = g.post('/v1/sound-generation?output_format=mp3_44100_128', body)
    f = OUT / 'originals' / ('%s__t%d.mp3' % (k, t)); f.write_bytes(data)
    subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'null', '-'], check=True)
    print(k, 't%d' % t, len(data), flush=True)
    return dict(key=k, take=t, provider='ElevenLabs Sound Effects', endpoint='/v1/sound-generation', parameters=body, response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest())

def main():
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    lp = OUT / 'PROMPTS.json'; ledger = json.loads(lp.read_text()) if lp.exists() else []; done = {(r['key'], r['take']) for r in ledger}
    jobs = [('sfx_a45_' + n, t, dict(text=p + TAIL, duration_seconds=sec, loop=False, prompt_influence=inf, model_id='eleven_text_to_sound_v3')) for n, sec, p in SFX for t, inf in ((1, .5),) if ('sfx_a45_' + n, t) not in done]
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(one, jobs):
            ledger.append(r); lp.write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()
