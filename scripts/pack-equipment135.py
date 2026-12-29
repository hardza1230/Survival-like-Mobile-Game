#!/usr/bin/env python3
"""Order 135: 5 sheets of 16 cells -> 80 gear icons (192 px WebP) in assets/gear/eq135/. Prints ASSET_IMAGES rows."""
import hashlib, io, json, os
from PIL import Image

SRC, OUT = 'assets/incoming/equipment135', 'assets/gear/eq135'


def main():
    m = json.load(open(f'{SRC}/MANIFEST.json'))
    rows = m if isinstance(m, list) else m.get('files') or m['assets']
    os.makedirs(OUT, exist_ok=True)
    total, img = 0, []
    for r in rows:
        raw = open(f"{SRC}/{r['file']}", 'rb').read()
        assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], r['key']
        sheet, n = Image.open(io.BytesIO(raw)).convert('RGBA'), r['frameWidth']
        assert len(r['cells']) == 16 and sheet.size == (n * 4, n * 4)
        for i, c in enumerate(r['cells']):
            k = c if isinstance(c, str) else c['key']
            cell = sheet.crop((i % 4 * n, i // 4 * n, i % 4 * n + n, i // 4 * n + n))
            p = f'{OUT}/{k}.webp'
            cell.convert('RGBa').resize((192, 192), Image.LANCZOS).convert('RGBA').save(p, 'WEBP', quality=80, alpha_quality=85, method=6)
            total += os.path.getsize(p)
            img.append(f"  gear_{k}:'{p}',")
    assert len(img) == 80
    print('\n'.join(img))
    print(f'// 80 files, {total} bytes')


if __name__ == '__main__':
    main()
