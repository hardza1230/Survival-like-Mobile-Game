#!/usr/bin/env python3
"""A40 Greed cards / Cursed Oath / new special foes audio via the ElevenLabs API (order docs/audio_orders/A40_GREED_OATH_SPECIAL_FOES.md).
SFX: eleven_text_to_sound_v2, 3 takes per key (prompt_influence .45/.6/.75). Ruby: eleven_v4, original Ruby voice, natural speed,
checked with scribe_v1 speech-to-text (up to 3 takes, keep the best match). The API key is injected by the session proxy
(or ELEVENLABS_API_KEY) and never written to disk. Resumable: skips anything already in PROMPTS.json."""
import hashlib, importlib.util, json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a40'
spec = importlib.util.spec_from_file_location('a37', ROOT / 'scripts/generate-audio-a37.py'); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
spec = importlib.util.spec_from_file_location('a38', ROOT / 'scripts/generate-audio-a38-stars.py'); s38 = importlib.util.module_from_spec(spec); spec.loader.exec_module(s38)
TAIL = ' Original cute candy fantasy game sound, clean onset, close dry recording, no speech, no music, no real gun, no metal, no laser.'
SFX = [
  ('greed_offer', 0.8, 'Tempting sugar coins rolling and clinking on a small plate, with a soft low hungry tummy rumble underneath, playful and teasing, not scary.'),
  ('greed_take', 1.3, 'Thick honey glugs into a jar with a deep gulp, golden coins pour and jingle, then a soft warm low boom, risky but rewarding feeling.'),
  ('greed_payout', 2.0, 'Candy jackpot: three sugar bells ringing upward in pitch, a long cascade of coins pouring out, bright sparkles, triumphant and cute.'),
  ('oath_appear', 2.0, 'Mysterious low wordless humming choir slowly swelling in, with a trembling glass bell shimmer, dark and magical but still candy-themed and cute, not horror.'),
  ('oath_swear', 1.6, 'A cursed magic seal stamps down: a short breathy whisper of air, then a deep heavy soft thump, followed by a resonant purple glass ring humming and fading.'),
  ('oath_refuse', 0.8, 'A paper scroll rolls up and folds shut, followed by one small clear bright bell note, safe and relieved.'),
  ('wraith_die', 0.9, 'A misty fog ghost dissolves: an airy soft whooshing sigh, then glittering sugar flakes tinkling and fading away, gentle.'),
  ('thief_escape', 1.0, 'A short cheeky cartoon giggle without words, then a soft puff of smoke pop, and a single coin rolling away.'),
  ('twin_rise', 1.2, 'Liquid shadow ink bubbles up out of the ground with a gooey blub and stretches upward, with a low eerie hum, cartoon not horror.'),
  ('twin_die', 0.9, 'Shadow ink melts into a puddle with a soft gentle sizzle and evaporates away, quiet.'),
]
VO = [
  ('ruby_greed_first', 'Ooh, a Greed card! Tougher foes… but way better loot. Your call, Seedbearer!'),
  ('ruby_oath_first', 'A Cursed Oath… huge power, but it bites back all stage. Choose carefully — or just say no!'),
]

def main():
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    lp = OUT / 'PROMPTS.json'; ledger = json.loads(lp.read_text()) if lp.exists() else []
    done = {(r['key'], r.get('take', 1)) for r in ledger}
    save = lambda: lp.write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')
    for n, sec, p in SFX:
        k = 'sfx_a40_' + n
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
