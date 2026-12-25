#!/usr/bin/env python3
"""Order 127: 28 Everyday accessories -> assets/art/wear127/ (cropped WebP, lobby size + _s stage size).
Prints the COS_WEAR rows (worn point as a fraction of the cropped image, width factor of the slot)."""
import hashlib, json, os
from PIL import Image
SRC, OUT = 'assets/incoming/wear127', 'assets/art/wear127'
# key: [size factor, worn point shift x, y in source px] - fitted on all six Everyday cards
FIT = {
  'hat_cat_ears': [1.08, 0, 48], 'hat_bunny_ears': [1.15, 0, 45], 'hat_chef': [1.15, 0, -28], 'hat_sugar_crown': [.88, 0, -14],
  'hat_straw': [1.2, 0, -48], 'hat_knit': [1.28, 0, -45], 'hat_frog': [1.18, 0, -35], 'hat_witch': [1.22, 0, -48], 'hat_donut': [1.02, 0, -20],
  'glasses_heart': [1.1, -4, 4], 'glasses_star': [1.2, -4, 2], 'glasses_shades': [1.08, -4, 2], 'glasses_swim': [1.06, -4, 2],
  'glasses_monocle': [1.12, -6, 2], 'glasses_eyepatch': [1.4, -52, 6], 'glasses_pixel': [1.02, -2, 4],
  'cheek_blush': [1.35, 0, 0], 'cheek_heart': [1.32, 0, 0], 'cheek_star': [1.32, 0, 0], 'cheek_whiskers': [1.36, 0, 0],
  'cheek_bandage': [1.32, -12, 0], 'cheek_glitter': [1.32, 0, 0],
  'neck_bow': [1.6, 0, 0], 'neck_scarf': [1.85, 0, 8], 'neck_bell': [1.6, 0, 4], 'neck_headphones': [1.8, 0, 0],
  'neck_garland': [1.75, 0, 0], 'neck_bandana': [1.7, 0, 4]}
BIG = {'hat': 280, 'glasses': 220, 'cheek': 200, 'neck': 230}    # shipped px for 512 source px (lobby)
SMALL = {'hat': 104, 'glasses': 72, 'cheek': 64, 'neck': 80}     # same for the stage copy
def main():
  rows = json.load(open(f'{SRC}/MANIFEST.json')); rows = rows if isinstance(rows, list) else rows['assets']
  assert len(rows) == 28 and {r['key'][4:] for r in rows} == set(FIT)
  os.makedirs(OUT, exist_ok=True); total = 0; wear = []
  for r in rows:
    b = open(f"{SRC}/{r['file']}", 'rb').read(); assert len(b) == r['bytes'] and hashlib.sha256(b).hexdigest() == r['sha256'], r['key']
    im = Image.open(f"{SRC}/{r['file']}"); assert im.mode == 'RGBA' and im.size == (r['width'], r['height']) and im.width == 512, r['key']
    k = r['key']; i = k[4:]; sl = i.split('_')[0]; f, dx, dy = FIT[i]
    x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox(); x0, y0, x1, y1 = max(0, x0 - 3), max(0, y0 - 3), min(im.width, x1 + 3), min(im.height, y1 + 3)
    c = im.crop((x0, y0, x1, y1)).convert('RGBa')
    for suf, px in (('', BIG[sl]), ('_s', SMALL[sl])):
      s = min(1, px * f / 512); q = c.resize((max(8, round(c.width * s)), max(6, round(c.height * s))), Image.LANCZOS).convert('RGBA')
      p = f'{OUT}/{k}{suf}.webp'; q.save(p, 'WEBP', quality=80, alpha_quality=85, method=6); total += os.path.getsize(p)
    wear.append(f"  {i}:{{p:[{(r['pivot'][0] + dx - x0) / c.width:.3f},{(r['pivot'][1] + dy - y0) / c.height:.3f}],w:{c.width / 512 * f:.3f}}}")
  print(',\n'.join(wear)); print(f'// {len(rows) * 2} files, {total} bytes')
if __name__ == '__main__': main()
