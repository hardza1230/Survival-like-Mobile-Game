"""Pack the painted wardrobe effects and fox into one deferred sprite atlas."""
import hashlib
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/incoming/wardrobe_accessories"
OUTPUT = ROOT / "assets/art/cosmetics/cos_accessories_paint.webp"
CELL, COLS = 144, 4
ITEMS = (
    "trail_heart", "trail_star", "trail_sugar", "trail_note",
    "trail_bubble", "trail_flower", "trail_mint", "dash_bubble",
    "dash_confetti", "dash_cream", "dash_caramel", "pop_heart",
    "pop_sprinkle", "pop_star", "pop_berry", "pet_fox",
)


def cell_box(i, width, height):
    x, y = i % COLS, i // COLS
    return (round(x * width / COLS), round(y * height / COLS),
            round((x + 1) * width / COLS), round((y + 1) * height / COLS))


def pack():
    with Image.open(SOURCE / "original.png") as image:
        assert image.mode == "RGBA"
        source = image.copy()
    packed = Image.new("RGBA", (CELL * COLS, CELL * COLS))
    for i, key in enumerate(ITEMS):
        tile = source.crop(cell_box(i, *source.size))
        alpha = tile.getchannel("A")
        bounds = alpha.point(lambda a: 255 if a >= 128 else 0).getbbox()
        assert bounds and min(bounds[0], bounds[1], tile.width - bounds[2], tile.height - bounds[3]) >= 8, key
        tile.putalpha(alpha.point(lambda a: a if a >= 10 else 0))
        x0, y0, x1, y1 = bounds
        tile = tile.crop((x0 - 5, y0 - 5, x1 + 5, y1 + 5))
        tile.thumbnail((122, 122), Image.Resampling.LANCZOS)
        x, y, _, _ = cell_box(i, *packed.size)
        packed.paste(tile, (x + (CELL - tile.width) // 2, y + (CELL - tile.height) // 2))
    packed.save(OUTPUT, "WEBP", quality=80, method=6, alpha_quality=95)
    checks = []
    with Image.open(OUTPUT) as image:
        assert image.mode == "RGBA" and image.size == packed.size
        for i, key in enumerate(ITEMS):
            alpha = image.crop(cell_box(i, *image.size)).getchannel("A")
            bbox = alpha.getbbox()
            assert bbox and alpha.getextrema() == (0, 255), key
            margin = min(bbox[0], bbox[1], CELL - bbox[2], CELL - bbox[3])
            assert margin >= 8, key
            checks.append(dict(key=key, frame=i, minMarginPx=margin, alpha=True, passed=True))
    data = OUTPUT.read_bytes()
    manifest = dict(key=OUTPUT.stem, file=OUTPUT.relative_to(ROOT).as_posix(),
                    bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                    width=packed.width, height=packed.height, frameWidth=CELL,
                    frameHeight=CELL, columns=COLS, frameCount=len(ITEMS),
                    frames=list(ITEMS))
    (SOURCE / "MANIFEST.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    report = ",\n  ".join(json.dumps(check) for check in checks)
    (SOURCE / "QA_REPORT.json").write_text("[\n  " + report + "\n]\n", encoding="utf-8")
    print(f"Packed {len(ITEMS)} transparent accessories ({len(data):,} bytes).")


if __name__ == "__main__":
    pack()
