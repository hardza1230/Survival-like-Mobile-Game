#!/usr/bin/env python3
"""Orders 137 + 138: patchwork monster part sheets, table icons, trees, and 16 weapon icons -> WebP."""
import hashlib, io, json, os
from PIL import Image

A, B = 'assets/incoming/kitchen_monster137', 'assets/incoming/weapons138'
OA, OB = 'assets/art/kitchen137', 'assets/gear/eq138'


def rows(d):
    m = json.load(open(f'{d}/MANIFEST.json'))
    return m if isinstance(m, list) else m.get('files') or m['assets']


def load(d, r):
    raw = open(f"{d}/{r['file']}", 'rb').read()
    assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], r['key']
    return Image.open(io.BytesIO(raw)).convert('RGBA')


def save(im, w, h, p):
    im = im.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA')
    for q in (80, 65):
        im.save(p, 'WEBP', quality=q, alpha_quality=85, method=6)
        if os.path.getsize(p) < 60000:
            break
    return os.path.getsize(p)


def main():
    os.makedirs(OA, exist_ok=True), os.makedirs(OB, exist_ok=True)
    tot, seen = 0, 0
    for r in rows(A):
        im, k = load(A, r), r['key']
        if k.startswith('ic_gp_'):
            tot += save(im, 128, 128, f'{OA}/{k}.webp')
            print(f"  {k}:'{OA}/{k}.webp',")
        else:
            km, big = k.startswith('km_'), k.endswith('great')
            s = 208 / 256 if km else 1 if not big else 1
            fw, fh = round(r['frameWidth'] * s), round(r['frameHeight'] * s)
            c = r['columns']
            tot += save(im, fw * c, fh * (r['frameCount'] // c), f'{OA}/{k}.webp')
            print(f"  {k}:{{url:'{OA}/{k}.webp',fw:{fw},fh:{fh},frames:{r['frameCount']},rate:8,anchor:'{'center' if km else 'feet'}'}},")
        seen += 1
    (r,) = rows(B)
    im = load(B, r)
    assert len(r['cells']) == 16
    for i, c in enumerate(r['cells']):
        k = c if isinstance(c, str) else c['key']
        x, y = i % 4 * 256, i // 4 * 256
        tot += save(im.crop((x, y, x + 256, y + 256)), 192, 192, f'{OB}/{k}.webp')
        print(f"  gear_{k}:'{OB}/{k}.webp',")
    assert seen == 16
    print(f'// 32 files, {tot} bytes')


if __name__ == '__main__':
    main()
