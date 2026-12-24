"""Make small cover images for the homepage shelves.

Run after adding stories:  python3 scripts/make-cover-thumbs.py
Writes noorbedtime-app/public/thumbs/<slug>.webp (400px wide). Existing thumbs
are kept unless the cover is newer. A story without a thumb still works: the
homepage falls back to its full-size cover.
"""
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "noorbedtime-app" / "public"
OUT = PUBLIC / "thumbs"
WIDTH = 400

OUT.mkdir(exist_ok=True)
for cover in sorted((PUBLIC / "illustrations").glob("*/page-00.webp")):
    thumb = OUT / f"{cover.parent.name}.webp"
    if thumb.exists() and thumb.stat().st_mtime >= cover.stat().st_mtime:
        continue
    image = Image.open(cover).convert("RGB")
    image = image.resize((WIDTH, round(image.height * WIDTH / image.width)), Image.LANCZOS)
    image.save(thumb, quality=76, method=6)
    print(f"{thumb.name}: {thumb.stat().st_size // 1024} KB")
