#!/usr/bin/env python3
"""A46 chest opening tiers and themed doorway SFX via the ElevenLabs API (order docs/audio_orders/A46_BOXES_AND_DOORS.md).
Model: eleven_text_to_sound_v3 (newest sound-effect model; eleven_v4 is speech only). One take per key (owner: no extra takes).
The API key is injected by the session proxy (or ELEVENLABS_API_KEY) and never written to disk. Resumable: skips takes already in PROMPTS.json."""
import hashlib, importlib.util, json, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a46'
spec = importlib.util.spec_from_file_location('a37', ROOT / 'scripts/generate-audio-a37.py'); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
TAIL = ' Original cute candy fantasy action game sound effect, very punchy and satisfying, clean immediate onset, close dry recording, no speech, no music, no gun, no laser.'
SFX = [
  ('box_smash1', 0.6, 'A fist smacks a closed wooden treasure chest: one solid wooden knock with a small metal latch rattle.'),
  ('box_smash2', 0.7, 'A second harder smack on a treasure chest: one heavy wooden thud, wood starts to crack, coins jingle inside.'),
  ('box_smash3', 0.9, 'The last huge smack on a treasure chest: one massive deep thud, planks splinter, the lock snaps, pressure starts to hiss out.'),
  ('box_up1', 0.9, 'A treasure chest starts to glow: a quick warm rising shimmer with one bright golden ping on top.'),
  ('box_up2', 1.1, 'A treasure chest surges with magic: a faster rising energy sweep with two bright pings and a low rumble under it.'),
  ('box_up3', 1.5, 'A legendary treasure awakens: a powerful rising roar of golden energy with a deep sub rumble, ending in one brilliant bell strike.'),
  ('box_open_common', 1.0, 'A small wooden chest pops open: one neat lid pop with a light puff of air and a few soft coins.'),
  ('box_open_rare', 1.6, 'A silver treasure chest bursts open: a punchy lid blast, then a bright spray of coins and gems.'),
  ('box_open_epic', 2.4, 'A magical treasure chest explodes open: a deep heavy blast with a wide magical bloom, then a long shower of gems.'),
  ('box_open_legend', 3.8, 'A legendary golden chest opens: a tiny breath of silence, then a gigantic deep blast, a radiant golden bloom and a long rich rain of coins and sparkling gems settling.'),
  ('door_dirt', 1.9, 'A packed earth wall inside an ant tunnel collapses: a deep crumble, big clods of dirt and pebbles tumble down, then a dusty trickle.'),
  ('door_pipe', 1.9, 'A rusty round sewer grate unlocks and swings open: a metal clank and creak, then trapped water gushes through a big pipe.'),
  ('door_belt', 1.8, 'A factory roller shutter slams up: a heavy clunk, fast rattling metal slats, then a conveyor belt motor kicks in.'),
  ('door_ice', 1.7, 'A thick wall of ice shatters: one sharp deep crack, then big ice slabs and glassy shards crash onto a frozen floor.'),
  ('door_oven', 2.0, 'A huge iron oven door is thrown open: a heavy iron clang and hinge groan, then a hot roaring whoosh of flames.'),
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
    jobs = [('sfx_a46_' + n, t, dict(text=p + TAIL, duration_seconds=sec, loop=False, prompt_influence=inf, model_id='eleven_text_to_sound_v3')) for n, sec, p in SFX for t, inf in ((1, .5),) if ('sfx_a46_' + n, t) not in done]
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(one, jobs):
            ledger.append(r); lp.write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()
