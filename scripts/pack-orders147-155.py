#!/usr/bin/env python3
"""Art orders 147-155 (1 Jan 2027) -> WebP. Order 146 (town round 2) is packed when its code lands."""
from PIL import Image
import hashlib, json, os
IN, OUT = 'assets/incoming/', 'assets/art/'
# source folder -> (output folder, {key: output cell size}) · sheets keep their grid
PACK = {
 'boss147': ('boss147', {'gmk_snowball': (200, 200), 'gmk_bomb_shroom': (112, 112), 'gmk_heal_flower': (96, 96), 'gmk_oil': (192, 160), 'gmk_oil_burn': (160, 160), 'gmk_vault_pad': (112, 112)}),
 'duo148': ('duo148', {'duo_cocoa_fist': (256, 256), 'duo_yuzu_comet': (128, 128), 'duo_momo_berry': (96, 96), 'sup_momo_mark': (64, 64), 'sup_cocoa_taunt': (64, 64), 'sup_yuzu_juice': (64, 64)}),
 'story149': ('story_maps133', {'sm_c31_scare': (128, 128), 'sm_touch': (96, 96), 'sm_c22_water': (256, 256), 'cs_thorn_piece': (160, 100)}),
 'misc151': ('misc151', {'defeat_heroes': (256, 256), 'gold_mochi': (160, 160), 'chest_sugar': (256, 256), 'chest_sugar_open': (256, 256)}),
 'hollow152': ('delve', {'delve_node_glaze': (192, 192), 'delve_node_gauntlet': (192, 192), 'delve_node_delirium': (192, 192), 'delve_node_goldvault': (192, 192), 'ravenous_one': (192, 192), 'cf_s17_p1_eye_closed': (533, 329), 'cf_s17_p1_eye_open': (534, 328)}),
 'dream153': ('dream153', {**{f'dr_{d}_plank': (560, 150) for d in ('bud', 'behemoth', 'hornet', 'orchid', 'rootmother', 'banquet', 'lullaby', 'hollow')}, **{f'dr_{d}_edge': (256, 96) for d in ('banquet', 'lullaby', 'hollow')}}),
 'elite154': ('elite154', {f'c{n}_elite': (256, 256) for n in (11, 12, 13, 14, 15, 22, 23, 24, 25)}),
 'emblem155': ('emblem155', {'stage_emblems': (96, 96), 'diff_crests': (96, 96)}),
}
FOLDER = {'chest_sugar': 'chest', 'chest_sugar_open': 'chest', 'cf_s17_p1_eye_closed': 'cinestory102', 'cf_s17_p1_eye_open': 'cinestory102', 'ravenous_one': 'hollow152', 'cs_thorn_piece': 'hollow152'}
# one delivered sheet -> separate idle / attack / death sheets (the overlay helper reads <key>, <key>_attack, <key>_death)
SPLIT = {'gold_mochi': {'': (0, 8), '_death': (8, 8)}, 'ravenous_one': {'': (0, 8), '_attack': (8, 8), '_death': (16, 4)}}
CARDS = 'ic_mut_cocoa_napalm ic_mut_cocoa_ricochet ic_mut_cocoa_bloodpact ic_mut_cocoa_quakestun ic_mut_cocoa_afterimage ic_mut_cocoa_chainleap ic_path_p_ironblood ic_path_p_secondwind ic_path_p_fastrage ic_path_rime ic_path_p_froststack ic_path_p_chainshatter ic_path_p_heavydraw ic_path_p_impaler ic_path_s_seek ic_card_ecdmg'.split()
def rows(d):
    m = json.load(open(IN+d+'/MANIFEST.json')); L = m if isinstance(m, list) else next(v for v in m.values() if isinstance(v, list))
    for r in L:
        b = open(IN+d+'/'+os.path.basename(r['file']), 'rb').read()
        assert len(b) == r['bytes'] and hashlib.sha256(b).hexdigest() == r['sha256'], r['key']
    return {r['key']: r for r in L}
total = 0
def save(im, path):
    global total
    os.makedirs(os.path.dirname(path), exist_ok=True); im.save(path, 'WEBP', quality=80, alpha_quality=85, method=6)
    if os.path.getsize(path) >= 60_000: im.save(path, 'WEBP', quality=65, alpha_quality=80, method=6)
    total += os.path.getsize(path); print(path, im.size, os.path.getsize(path))
def cells(d, r):
    im = Image.open(IN+d+'/'+os.path.basename(r['file'])).convert('RGBA'); w, h, c = r['frameWidth'], r['frameHeight'], r['columns']
    return [im.crop((i % c*w, i//c*h, i % c*w+w, i//c*h+h)) for i in range(c*(im.height//h))], c
def sheet(L, c, w, h):
    s = Image.new('RGBA', (w*c, h*-(-len(L)//c)))
    for i, im in enumerate(L): s.paste(im.resize((w, h), Image.LANCZOS), (i % c*w, i//c*h))
    return s
for d, (out, keys) in PACK.items():
    R = rows(d); assert set(R) == set(keys), d
    for k, (w, h) in keys.items():
        L, c = cells(d, R[k]); f = FOLDER.get(k, out)
        for sfx, (a, n) in (SPLIT.get(k) or {'': (0, len(L))}).items():
            s = sheet(L[a:a+n], min(c, n), w, h); save(s.convert('RGB') if R[k]['background'] == 'opaque' else s, f'{OUT}{f}/{k}{sfx}.webp')
L, _ = cells('cards150', rows('cards150')['cards150_icons'])
for k, im in zip(CARDS, L, strict=True): save(im.resize((128, 128), Image.LANCZOS), f'{OUT}card_icons/{k}.webp')
print('total', total)
