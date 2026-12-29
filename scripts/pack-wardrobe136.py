#!/usr/bin/env python3
"""Order 136: 6 sheets of 12 -> back items / pets / trails as one-image motion keys, hats / glasses / neck like order 127, one icon atlas.
Prints ASSET_IMAGES, ASSET_FX, COSMETICS and COS_WEAR rows."""
import hashlib, io, json, os, re
from PIL import Image

SRC, OUT = 'assets/incoming/wardrobe136', 'assets/art/wardrobe136'
# id: [size factor, worn point shift x, y in source px of the 384 cell]
FIT = {'glasses_mask': [1.1, 0, 20]}
EMOJI = {
    'cos136_back1': '🍓 🍱 📮 🐻 🍪 🎒 🥖 🐌 🎸 ☂️ 🥤 📚', 'cos136_back2': '🧺 🌌 🌿 🎀 🦊 🐉 🧚 🦇 🍁 🎈 🎉 🌻',
    'cos136_hats': '🎩 🥳 🐻 🏴 🍄 🍒 🌱 🎅 🍵 🌸 🍲 🥞', 'cos136_face_neck': '🌼 😎 🍩 🎭 🥽 🍥 👔 📿 🍓 🏅 ❄️ 🍃',
    'cos136_pets': '🐹 🐱 🐸 🐝 🐲 👻 🐙 🦔 🐶 🦉 🦎 🤖', 'cos136_trails': '🐾 🍪 🦋 🪶 🔥 🌙 🍁 💎 ☁️ 🍀 👻 🍿'}
PX = {'back': 288, 'pet': 160, 'trail': 64}
BIG = {'hat': 280, 'glasses': 220, 'neck': 230}      # shipped px for a full cell (lobby)
SMALL = {'hat': 104, 'glasses': 72, 'neck': 80}      # same for the stage copy


def cells(order):
    """names by cell, read from the order tables (A..F)"""
    t = open(order, encoding='utf8').read()
    out = {}
    for part in re.split(r'\n### ', t)[1:]:
        m = re.match(r'[A-F] — `(cos136_\w+)\.png`', part)
        if m:
            out[m[1]] = [(a, b) for a, b in re.findall(r'^\| \d+ \| `(\w+)` \| ([^|]+?) \|', part, re.M)]
    return out


def save(im, p):
    b = io.BytesIO()
    im.save(b, 'WEBP', quality=80, alpha_quality=85, method=6)
    open(p, 'wb').write(b.getvalue())
    return b.tell()


def main():
    rows = json.load(open(f'{SRC}/MANIFEST.json'))['files']
    names = cells('docs/art_orders/136_WARDROBE_SHEETS.md')
    os.makedirs(OUT, exist_ok=True)
    total, img, fx, wear, shop, icons = 0, [], [], [], [], []
    for r in rows:
        raw = open(f"{SRC}/{r['file']}", 'rb').read()
        assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], r['key']
        sheet, n, L = Image.open(io.BytesIO(raw)).convert('RGBA'), r['frameWidth'], names[r['key']]
        assert len(L) == 12
        for i, (cid, name) in enumerate(L):
            sl = cid.split('_')[0]
            c = sheet.crop((i % 4 * n, i // 4 * n, i % 4 * n + n, i // 4 * n + n))
            box = c.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox()
            sq = c.crop(box)
            col = sq.convert('RGBa').resize((1, 1), Image.BOX).convert('RGBA').getpixel((0, 0))[:3]
            k = f'cos_{cid}'
            if sl in PX:
                p = f'{OUT}/{k}_motion.webp'
                w = PX[sl]
                total += save(c.convert('RGBa').resize((w, w), Image.LANCZOS).convert('RGBA'), p)
                fx.append(f"  {k}_motion:{{url:'{p}',fw:{w},fh:{w},frames:1,rate:1,anchor:'center',loop:false,ox:0.5,oy:0.5}},")
                a = max(sq.size)
                ic = Image.new('RGBA', (a, a))
                ic.paste(sq, ((a - sq.width) // 2, (a - sq.height) // 2))
                icon = f"['cos_icons136',{len(icons)}]"
                icons.append(ic.convert('RGBa').resize((92, 92), Image.LANCZOS).convert('RGBA'))
            else:
                f, dx, dy = FIT.get(cid, [1.1, 0, -16] if sl == 'hat' else [1.1, 0, 0] if sl == 'glasses' else [1.6, 0, 18])
                px, py = {'hat': (192, 291), 'glasses': (220, 192), 'neck': (192, 150)}[sl]
                x0, y0, x1, y1 = max(0, box[0] - 3), max(0, box[1] - 3), min(n, box[2] + 3), min(n, box[3] + 3)
                q = c.crop((x0, y0, x1, y1)).convert('RGBa')
                for suf, tp in (('', BIG[sl]), ('_s', SMALL[sl])):
                    s = min(1, tp * f / n)
                    p = f'{OUT}/{k}{suf}.webp'
                    total += save(q.resize((max(8, round(q.width * s)), max(6, round(q.height * s))), Image.LANCZOS).convert('RGBA'), p)
                    img.append(f"  {k}{suf}:'{p}',")
                wear.append(f'  {cid}:{{p:[{(px + dx - x0) / q.width:.3f},{(py + dy - y0) / q.height:.3f}],w:{q.width / n * f:.3f}}}')
                icon = f"['{k}']"
            slot = {'back': 'wings'}.get(sl, sl)
            price = {'wings': 450, 'pet': 300, 'trail': 150, 'hat': 200, 'glasses': 150, 'neck': 150}[slot]
            shop.append(f"  {{id:'{cid}',slot:'{slot}',name:'{name}',price:{price},col:0x{'%02x%02x%02x' % col},emoji:'{EMOJI[r['key']].split()[i]}',icon:{icon}}}")
    at = Image.new('RGBA', (96 * 8, 96 * 5 if len(icons) <= 40 else 96 * 6))
    for i, ic in enumerate(icons):
        at.paste(ic, (i % 8 * 96 + 2, i // 8 * 96 + 2))
    total += save(at, f'{OUT}/cos_icons136.webp')
    fx.append(f"  cos_icons136:{{url:'{OUT}/cos_icons136.webp',fw:96,fh:96,frames:{len(icons)},rate:8,anchor:'center',loop:false}},")
    print(json.dumps({'img': img, 'fx': fx, 'wear': wear, 'shop': shop, 'total': total}))


if __name__ == '__main__':
    main()
