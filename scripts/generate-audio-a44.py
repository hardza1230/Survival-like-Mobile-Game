#!/usr/bin/env python3
"""A44 Ruby lines with the new names (order docs/audio_orders/A44_RUBY_NEW_NAMES.md) via the ElevenLabs API.
Same Ruby voice and settings as A30 (eleven_v4), 3 takes per line (6 for the short one), each checked by speech-to-text. The API key is injected by the
session proxy (or ELEVENLABS_API_KEY) and never written to disk. Resumable: skips takes already in PROMPTS.json."""
import hashlib, importlib.util, json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/incoming/audio_a44'
def load(n, f):
    s = importlib.util.spec_from_file_location(n, ROOT / 'scripts' / f); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
g = load('a37', 'generate-audio-a37.py'); s38 = load('a38', 'generate-audio-a38-stars.py')
VO = [
  ('vo_story_s17_2', 'The way down is open. Together, the Seedbearers step into the Root Hollow.'),
  ('vo_ruby_tip_hungerDomain', 'We’re inside the Hunger’s belly! Survive, then beat the Grabber!'),
  ('vo_ruby_short_hungerDomain', 'Survive, then the Grabber!'),
  ('vo_ruby_tip_hungersMouth', 'The Hunger’s hand opens a mouth! Kills inside keep it open.'),
  ('vo_ruby_short_hungersMouth', 'Keep fighting inside the mouth!'),
  ('vo_ruby_tip_atlas', 'Spend Cook Stars to upgrade the missions you love. You can’t have them all, so choose!'),
]

def one(job):
    k, text, t, st = job
    body = dict(text=text, model_id='eleven_v4', apply_text_normalization='off', voice_settings=dict(stability=st))
    data, meta = g.post('/v1/text-to-speech/' + g.RUBY + '?output_format=mp3_44100_128', body)
    f = OUT / 'originals' / ('%s__t%d.mp3' % (k, t)); f.write_bytes(data)
    heard = s38.stt(data); a, b = s38.norm(text), s38.norm(heard); match = sum(1 for w in a if w in b) / len(a)
    print(k, 't%d' % t, round(match, 3), '|', heard, flush=True)
    return dict(key=k, take=t, provider='ElevenLabs TTS', endpoint='/v1/text-to-speech/{ruby}', voice_id=g.RUBY, parameters=body, response=meta, file='originals/' + f.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest(), stt=heard, sttWordMatch=round(match, 3))

def main():
    (OUT / 'originals').mkdir(parents=True, exist_ok=True)
    lp = OUT / 'PROMPTS.json'; ledger = json.loads(lp.read_text()) if lp.exists() else []; done = {(r['key'], r['take']) for r in ledger}
    jobs = [(k, x, t, st) for k, x in VO for t, st in ((1, .5), (2, .4), (3, .5)) + (((4, .3), (5, .25), (6, .35)) if '_short_' in k else ()) if (k, t) not in done]
    with ThreadPoolExecutor(2) as ex:
        for r in ex.map(one, jobs):
            ledger.append(r); lp.write_text(json.dumps(ledger, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()
