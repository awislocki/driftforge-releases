"""Turns game captures into the site's pictures.

    python scripts/media.py <stills dir> <movie frames dir> <game repo>

<stills dir>: 1920x1080 PNGs named as in STILLS (taken with the game's --shot flag, see
scripts/capture.sh). <movie frames dir>: PNG frames from Godot's --write-movie; the last
LOOP frames become the hero loop. Writes src/media/ and the icons in src/.
"""
import glob
import os
import shutil
import sys

from PIL import Image

STILLS = ["factory", "factory_pixel", "terrain", "path", "tech", "launch", "rock"]
WIDTHS = [1600, 800]
LOOP = 96          # frames of the hero loop (4 s at 24 a second)
LOOP_MS = 42


def main(stills: str, frames: str, game: str) -> None:
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(here, "src", "media")
    os.makedirs(out, exist_ok=True)
    for name in STILLS:
        im = Image.open(os.path.join(stills, name + ".png")).convert("RGB")
        for w in WIDTHS:
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(os.path.join(out, f"{name}-{w}.webp"), quality=82, method=6)
    seq = sorted(glob.glob(os.path.join(frames, "f*.png")))[-LOOP:]
    ims = [Image.open(f).convert("RGB") for f in seq]
    ims[0].save(os.path.join(out, "hero-loop.webp"), save_all=True, append_images=ims[1:], duration=LOOP_MS,
                loop=0, quality=72, method=4, minimize_size=True, allow_mixed=True)
    ims[0].save(os.path.join(out, "hero-still.webp"), quality=80, method=6)
    # The picture a link to the site shows: the factory with the logo over its lower left.
    card = Image.open(os.path.join(stills, "factory.png")).convert("RGB").resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
    logo = Image.open(os.path.join(game, "docs", "brand", "logo_e2_orbit.png")).convert("RGBA")
    logo = logo.resize((520, round(logo.height * 520 / logo.width)), Image.LANCZOS)
    card.paste(logo, (40, 630 - logo.height - 40), logo)
    card.save(os.path.join(here, "src", "og.jpg"), quality=86)
    shutil.copyfile(os.path.join(game, "brand", "icon_e2.svg"), os.path.join(here, "src", "favicon.svg"))
    Image.open(os.path.join(game, "brand", "icon.png")).convert("RGBA").resize((180, 180), Image.LANCZOS).save(os.path.join(here, "src", "apple-touch-icon.png"))
    for f in sorted(os.listdir(out)):
        print(f"{os.path.getsize(os.path.join(out, f)) // 1024:6d} KB  {f}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3])
