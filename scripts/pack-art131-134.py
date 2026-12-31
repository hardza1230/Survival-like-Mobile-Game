#!/usr/bin/env python3
"""Order 131 (3 new dreams) + order 134 (boss materials) -> WebP. Black sheets become luminance alpha.
dr_gate_frame / dr_zone_gate were packed by pack-art130-131-132.py. dr_moth_ring ships one frame (the code grows it)."""
import hashlib, io, json, os
import numpy as np
from PIL import Image

A, B = 'assets/incoming/dream131', 'assets/incoming/boss_materials134'
OA, OB = 'assets/art/dream131', 'assets/art/boss_materials134'
SKIP = {'dr_gate_frame', 'dr_zone_gate'}
CELL = {'dr_guest_fork': 192, 'dr_moth_dust': 160, 'dr_wish_crown': 192, 'bm_drop_glow': 192, 'bm_slot_badges': 64}
RATE = {'dr_guest_fork': 16, 'dr_guest_knife': 20, 'dr_guest_bite': 12, 'dr_moth_dust': 9, 'dr_moth_swoop': 16,
        'dr_wish_beam': 18, 'dr_wish_shade': 12, 'bm_drop_glow': 10, 'bm_forge': 14}
SHEETS = ('dr_boss_',)


def load(d, r):
    raw = open(f"{d}/{r['file']}", 'rb').read()
    assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], r['key']
    im = Image.open(io.BytesIO(raw)).convert('RGBA')
    if r['background'] == 'black':
        a = np.asarray(im).astype(np.float32)
        al = np.minimum(255, a[..., :3].max(-1) * 1.35)
        al[al < 8] = 0
        q = 255 / np.maximum(al, 1)
        rgb = np.minimum(255, a[..., :3] * q[..., None])
        im = Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), 'RGBA')
    return im


def save(im, w, h, p):
    if im.size != (w, h):
        im = im.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA')
    for q in (80, 65):
        im.save(p, 'WEBP', quality=q, alpha_quality=85 if q == 80 else 80, method=6)
        if os.path.getsize(p) < 60000:
            break
    return os.path.getsize(p)


def main():
    tot = n = 0
    out = {'IMG': [], 'SHEET': [], 'FX': []}
    for d, o in ((A, OA), (B, OB)):
        os.makedirs(o, exist_ok=True)
        for r in json.load(open(f'{d}/MANIFEST.json')):
            k = r['key']
            if k in SKIP:
                continue
            im, fw, fh, c, f = load(d, r), r['frameWidth'], r['frameHeight'], r['columns'], r['frameCount']
            if k == 'dr_moth_ring':
                im, c, f = im.crop((2 * fw, fh, 3 * fw, 2 * fh)), 1, 1
            s = CELL.get(k, 128 if d == B and f == 1 else fw) / fw
            w, h = round(fw * s), round(fh * s)
            tot += save(im, w * c, h * (f // c), f'{o}/{k}.webp')
            n += 1
            u = f'{o}/{k}.webp'
            if k.startswith(SHEETS):
                out['SHEET'].append(f"  {k}:{{url:'{u}',frame:{w}}},")
            elif f == 1:
                out['IMG'].append(f"  {k}:'{u}',")
            else:
                loop = ',loop:true' if r['loop'] else ''
                out['FX'].append(f"  {k}:{{url:'{u}',fw:{w},fh:{h},frames:{f},rate:{RATE.get(k, 1)},anchor:'{'bottom' if r['anchor'] == 'bottom' else 'center'}'{loop}}},")
            print(k, os.path.getsize(u) // 1024, 'KB')
    for k, v in out.items():
        print('//', k, *v, sep='\n')
    assert n == 27
    print(f'// {n} files, {tot} bytes')


if __name__ == '__main__':
    main()
