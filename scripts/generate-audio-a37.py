#!/usr/bin/env python3
"""A37 Hunger Rift audio via the ElevenLabs API (music_v1 · eleven_text_to_sound_v2 · eleven_v4 TTS).
The API key is injected by the session's network proxy (or ELEVENLABS_API_KEY); it is never written to disk.
Resumable: skips anything already recorded in PROMPTS.json. Raw API files go to assets/incoming/audio_a37/originals/."""
import hashlib, json, os, subprocess, sys, urllib.request, urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a37'
RUBY = 'GVG9R2Ywg9D3iQVsW8Z6'
TAIL = ' Original cute candy fantasy game sound, clean onset, close dry recording, no speech, no music, no real gun, no metal, no laser.'
SFX = [
  ('gate_open', 1.6, 'A hungry magical rift tears open in the air: deep soft whoosh sucking inward, low hungry stomach-growl rumble, sparkly candy shards swirling around, cute but ominous portal opening.'),
  ('layer_up', 1.2, 'Going one layer deeper into a hungry candy rift: deep soft boom, rising sugary magical shimmer, low hungry growl underneath, tension rising.'),
  ('honey_pool', 0.7, 'Thick sticky honey blob splats onto the ground: soft wet gooey squelch with a slow syrupy stretch, gentle and quiet, cute.'),
  ('lava_burst', 0.8, 'Hot chili candy lava bubble bursts from the ground: thick bubbling blorp then a soft fiery whoosh with tiny crackling embers, cartoon not a real explosion.'),
  ('ice_shard', 0.6, 'Sugar ice crystal falls from the ceiling and shatters on the ground: short high whistle then a bright glassy candy-ice crack with a light tinkle.'),
  ('root_grab', 0.8, 'Magic roots burst up from soft soil and wrap tight around feet: crunchy earthy rip, woody creak, quick tightening squeeze.'),
  ('boss_rise', 2.2, 'A giant hungry candy boss rises out of a magical rift: deep rumbling ground shake and a huge hungry roar made of wind and stomach rumble, not a real animal, heavy magical swell, cartoon epic not horror.'),
  ('rift_clear', 1.8, 'A hungry magical rift collapses and closes, then treasure bursts out: implosion whoosh followed by a bright sparkly candy chime cascade with coins and gems scattering, triumphant and cute.'),
  ('stone_form', 1.0, 'Coloured candy crystal fragments fuse into one glowing magic stone: quick crystalline gathering shimmer then a satisfying solid magical clink, rewarding.'),
]
VO = [
  ('hr_open', 'A Hunger Rift! Three layers down, and something huge waits at the bottom.'),
  ('hr_layer', 'We’re going deeper. The Rift is getting hungrier!'),
  ('hr_boss', 'That’s the Rift’s heart! Knock it out!'),
  ('hr_clear', 'The Rift is closed! Look at all that loot!'),
  ('hr_stone', 'A full Rift Stone! Open a Hunger Rift from the Events screen.'),
]
MUSIC = ('bgm_hr_rift', 90000, 'Inside a hungry magical rift beneath a candy kingdom. Darker and more driving than normal stages but still cute: heavy low taiko-like drums pulsing like a rumbling hungry stomach, warm round synth bass, agile pizzicato strings, a slightly detuned music-box motif, wordless soft choir "ooh" pads, sparkling sugar-crystal accents. Tense determined adventure, not horror, not a victory fanfare. Strict steady 112 BPM in 4/4. Seamless repeating gameplay loop, already fully active on the first downbeat, stable texture and tempo throughout, no introductory build, no final cadence, fade-out or silence; carry the same repeating motif through the end. Entirely original music for Mochi Mayhem, a cute confectionery fantasy survival adventure. Premium playful orchestral game music with rounded warm sound, clear midrange on mobile speakers, gentle treble, no harsh shrill transients, no existing melodies, no artist or game imitation. No lyrics, speech or intelligible words.')

def key():
    return (os.environ.get('ELEVENLABS_API_KEY') or 'proxy-injected').strip()

def post(path, body):
    req = urllib.request.Request('https://api.elevenlabs.io' + path, data=json.dumps(body).encode(), headers={'xi-api-key': key(), 'Content-Type': 'application/json'}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            data = r.read(); meta = {k: r.headers.get(k) for k in ('request-id', 'character-cost', 'song-id') if r.headers.get(k)}
    except urllib.error.HTTPError as e:
        sys.exit('API failed %s %s' % (e.code, e.read().decode('utf-8', 'replace').replace(key(), '[REDACTED]')[:800]))
    if len(data) < 1000: sys.exit('tiny response for ' + path)
    return data, meta

def main():
    only = set(sys.argv[1:])
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    lp = OUT / 'PROMPTS.json'; ledger = json.loads(lp.read_text()) if lp.exists() else []
    done = {(r['key'], r.get('take', 1)) for r in ledger}
    jobs = []
    if not only or 'music' in only:
        k, ms, prompt = MUSIC; jobs.append((k, 1, 'ElevenLabs Music', '/v1/music?output_format=mp3_44100_128', dict(prompt=prompt, music_length_ms=ms, model_id='music_v1', force_instrumental=True)))
    if not only or 'sfx' in only:
        for n, sec, p in SFX:
            for t, inf in ((1, .45), (2, .6), (3, .75)):
                jobs.append(('sfx_a37_' + n, t, 'ElevenLabs Sound Effects', '/v1/sound-generation?output_format=mp3_44100_128', dict(text=p + TAIL, duration_seconds=sec, loop=False, prompt_influence=inf, model_id='eleven_text_to_sound_v2')))
    if not only or 'vo' in only:
        for n, text in VO:
            jobs.append(('vo_ruby_react_' + n + '_1', 1, 'ElevenLabs TTS', '/v1/text-to-speech/' + RUBY + '?output_format=mp3_44100_128', dict(text=text, model_id='eleven_v4')))
    for k, t, prov, path, body in jobs:
        if (k, t) in done: continue
        print('Generating', k, 't%d' % t, flush=True)
        data, meta = post(path, body)
        f = OUT / 'originals' / ('%s__t%d.mp3' % (k, t)); f.write_bytes(data)
        subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'null', '-'], check=True)
        ledger.append(dict(key=k, take=t, provider=prov, endpoint=path.split('?')[0].replace(RUBY, '{ruby}'), voice_id=RUBY if 'speech' in path else None, parameters=body, response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest()))
        lp.write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()
