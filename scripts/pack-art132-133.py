#!/usr/bin/env python3
"""Pack art orders 132 (C1-2..C1-5) and 133 (C2-1..C3-5) story map walls, edges, gates and props. Sources are verified, never edited.
The strip / water / ember rows ship frame 0 only: the game scrolls the texture, so the other frames would cost memory for nothing."""
import hashlib, io, json, os
from PIL import Image

total = 0
worst = {}
for batch in ('story_maps132', 'story_maps133'):
    src = f'assets/incoming/{batch}'
    for r in json.load(open(f'{src}/MANIFEST.json')):
        k = r['key']
        raw = open(f'{src}/{k}.png', 'rb').read()
        assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], k
        if k.startswith('sm_dirt'):
            continue  # shipped by pack-art130-131-132.py
        im = Image.open(io.BytesIO(raw)).convert('RGB' if r['background'] in ('opaque', 'black') else 'RGBA')
        if k.endswith(('_strip', '_water', '_ember')):
            im = im.crop((0, 0, r['frameWidth'], r['frameHeight']))
        elif k.endswith(('_wall', '_edge')):
            im = im.resize((256, round(im.height * 256 / im.width)), Image.LANCZOS)
        os.makedirs(f'assets/art/{batch}', exist_ok=True)
        p = f'assets/art/{batch}/{k}.webp'
        b = io.BytesIO()
        im.save(b, 'WEBP', quality=80, alpha_quality=85, method=6)
        if b.tell() >= 60000:
            b = io.BytesIO()
            im.save(b, 'WEBP', quality=65, alpha_quality=80, method=6)
        open(p, 'wb').write(b.getvalue())
        total += b.tell()
        s = k.split('_')[1]
        worst[s] = worst.get(s, 0) + b.tell()
        print(f"  {k}:'{p}',")
print(f'// total {total / 1e6:.2f} MB, biggest stage {max(worst.values()) / 1e3:.0f} KB')
