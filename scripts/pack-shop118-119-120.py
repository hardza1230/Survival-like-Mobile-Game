"""Art orders 118 (Playstyle cards), 119 (Wardrobe collections), 120 (Unique + shrine icons) -> game WebP.
Run from repo root: python3 scripts/pack-shop118-119-120.py
- icons 256 -> 128 (shown 40-60 px) · field props 128 -> 64 (shown 26-28 px) · wardrobe sheets keep their grid · shop icons 192 -> 128 per cell
- cos_trail_lukchup and its shop cell: fill the punched-out white highlights, then erase the dotted white cut-out line around the fruits
WebP q80 / alpha 85 (q75 above 150 KB, q65 / alpha 80 from 60 KB), wire-art 2b."""
import hashlib, io, json, os
from collections import deque
import numpy as np
from PIL import Image

OUT = {'icons120': 'assets/art/icons120', 'playstyle118': 'assets/art/playstyle118', 'wardrobe119': 'assets/art/wardrobe_motion'}
COUNT = {'icons120': 25, 'playstyle118': 8, 'wardrobe119': 16}


def clean_cutout(im):
    a = np.asarray(im.convert('RGBA')).astype(int).copy()
    h, w = a.shape[:2]
    solid, outside = a[..., 3] >= 24, np.zeros((h, w), bool)
    q = deque([(y, x) for y in range(h) for x in (0, w - 1)] + [(y, x) for x in range(w) for y in (0, h - 1)])
    while q:
        y, x = q.popleft()
        if 0 <= y < h and 0 <= x < w and not outside[y, x] and not solid[y, x]:
            outside[y, x] = True
            q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    a[~solid & ~outside] = (255, 255, 255, a[..., 3].max())
    for _ in range(6):
        out, near = outside, np.zeros((h, w), bool)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                near |= np.roll(np.roll(out, dy, 0), dx, 1)
        rgb = a[..., :3]
        kill = near & ~out & (rgb.max(2) - rgb.min(2) < 60) & (rgb.min(2) > 95)
        if not kill.any():
            break
        a[kill] = 0
        outside = outside | kill
    a[outside] = 0
    return Image.fromarray(a.astype(np.uint8), 'RGBA')


def by_cell(im, size, fn, only=None):
    out = Image.new('RGBA', im.size)
    for i in range((im.width // size) * (im.height // size)):
        x, y = i % (im.width // size) * size, i // (im.width // size) * size
        c = im.crop((x, y, x + size, y + size))
        out.paste(fn(c) if only is None or i in only else c, (x, y))
    return out


def save(im, path):
    for q, aq in ((80, 85), (75, 85), (65, 80)):
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=q, alpha_quality=aq, method=6)
        data = buf.getvalue()
        if len(data) < 60000:
            break
    open(path, 'wb').write(data)
    return len(data)


total = decoded = 0
for batch, out in OUT.items():
    rows = json.load(open(f'assets/incoming/{batch}/MANIFEST.json'))
    assert len(rows) == COUNT[batch], batch
    for r in rows:
        k = r['key']
        raw = open(f"assets/incoming/{batch}/{r['file']}", 'rb').read()
        assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], k
        im = Image.open(io.BytesIO(raw)).convert('RGBA')
        assert im.size == (r['width'], r['height']), k
        dst = out
        if k == 'cos_trail_lukchup_motion':
            im = by_cell(im, 144, clean_cutout)
        elif k == 'cos_icons119':
            im = by_cell(im, 192, clean_cutout, {12}).resize((640, 384), Image.LANCZOS)
            dst = 'assets/art/cosmetics'
        elif batch != 'wardrobe119':
            im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
            if k.startswith('gear_uq_'):
                dst = 'assets/gear/unique'
        os.makedirs(dst, exist_ok=True)
        n = save(im, f'{dst}/{k}.webp')
        total += n
        decoded += im.width * im.height * 4
        print(f'{dst}/{k}.webp {im.size} {n}')
print(f'total {total / 1e6:.2f} MB, decoded {decoded / 1048576:.1f} MiB')
