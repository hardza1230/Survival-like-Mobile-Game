#!/usr/bin/env python3
"""Prints BP_FOOT for src/04: how many frame px each hero pose sheet must move up so that the feet
stay on the running sheet's foot line after BP_POSE_SCALE. Run after any hero sheet or scale change."""
import glob, os, re
import numpy as np
from PIL import Image
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
txt = ''.join(open(f).read() for f in sorted(glob.glob('src/0[34]*.js')))
urls = dict(re.findall(r"\b(char_[a-z0-9_]+):\s*\{\s*url:'([^']+)',\s*frame:128", txt))
tab = lambda n: {k: eval(v) for k, v in re.findall(r'(char_[a-z0-9_]+):([\d./]+)', re.search(r'const %s=\{([^}]*)\}' % n, txt)[1])}
S, K = tab('BP_POSE_SCALE'), tab('BP_POSE_SCALE_SKIN')


def feet(key):
    a = np.array(Image.open(urls[key]).convert('RGBA'))[..., 3] > 60
    out = []
    for y in range(0, a.shape[0] - 127, 128):
        for x in range(0, a.shape[1] - 127, 128):
            r = np.where(a[y:y + 128, x:x + 128].sum(1) >= 4)[0]
            if len(r):
                out.append(r.max() + 1 - 64)
    return out


out = {}
for k in sorted(urls):
    base, _, tag = k.partition('__')
    hero = '_'.join(base.split('_')[:2])
    run = hero + '_run' + ('__' + tag if tag else '')
    if hero == 'char_berry' or run not in urls or k == run:
        continue
    m = K.get(k) or S.get(base, 1)
    own = feet(k)
    off = (float(np.median(own)) if '_run' in base or base.endswith('_walk') or base.endswith('_move') else own[0]) - float(np.median(feet(run))) / m
    if abs(off * m) >= 2:  # 2 frame px = 1 px on screen
        out[k] = round(off)
print('const BP_FOOT={' + ','.join(f'{k}:{v}' for k, v in out.items()) + '};')
