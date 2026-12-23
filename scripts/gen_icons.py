"""Generate NetPicker site logo, favicon, PWA and touch icons.

Reads the hi-res transparent master logo from `brand/logo.png` and writes
all raster site icons to `site/assets/img/`:

- `logo.png`, `logo-64.png`      transparent logo for the header/footer/404
- `favicon.ico`, `favicon-32.png` dark rounded tile with the logo, legible on
                                   both light and dark browser chrome
- `apple-touch-icon.png`         180px opaque tile (iOS applies its own mask)
- `icon-192.png`, `icon-512.png` opaque PWA icons with the logo inside the
                                  maskable safe zone

Run from the repository root:
    python scripts/gen_icons.py

Then regenerate the OG share images (`python scripts/gen_og.py`) and rebuild
the site (`node scripts/build.mjs`).
"""
from __future__ import annotations

import io
import os
import struct

from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
MASTER = os.path.join(ROOT, "brand", "logo.png")
IMG_DIR = os.path.join(ROOT, "site", "assets", "img")

BG = (10, 16, 24, 255)  # site background #0a1018
TILE_RADIUS = 0.225     # rounded-square radius (~Fluent app icon)
TILE_INSET = 0.95       # logo scale inside favicon tiles
FULL_INSET = 0.84       # logo scale inside full-bleed PWA / touch icons


def resize_rgba(im: Image.Image, size: int) -> Image.Image:
    """Resize RGBA with premultiplied alpha to avoid edge fringing."""
    return im.convert("RGBa").resize((size, size), Image.LANCZOS).convert("RGBA")


def make_tile(master: Image.Image, size: int, inset: float, radius: float, bg=BG) -> Image.Image:
    """Render the logo over a dark tile; radius=0 gives a full-bleed square."""
    if size <= 128:
        canvas_size = size * 4
    elif size <= 256:
        canvas_size = 1024
    else:
        canvas_size = max(size, 1024)

    canvas = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    if radius > 0:
        draw.rounded_rectangle(
            [0, 0, canvas_size - 1, canvas_size - 1],
            radius=round(canvas_size * radius),
            fill=bg,
        )
    else:
        draw.rectangle([0, 0, canvas_size, canvas_size], fill=bg)

    logo_size = round(canvas_size * inset)
    logo = resize_rgba(master, logo_size)
    offset = (canvas_size - logo_size) // 2
    canvas.alpha_composite(logo, (offset, offset))

    if canvas_size != size:
        canvas = resize_rgba(canvas, size)
    return canvas


def write_ico(path: str, images: list[Image.Image]) -> None:
    """Write a multi-resolution ICO with PNG-compressed frames."""
    frames = []
    for im in images:
        buf = io.BytesIO()
        im.save(buf, "PNG", optimize=True)
        frames.append((im.size[0], buf.getvalue()))

    header = struct.pack("<HHH", 0, 1, len(frames))
    offset = 6 + 16 * len(frames)
    entries = b""
    payload = b""
    for size, data in frames:
        dim = 0 if size >= 256 else size
        entries += struct.pack("<BBBBHHII", dim, dim, 0, 0, 1, 32, len(data), offset)
        offset += len(data)
        payload += data
    with open(path, "wb") as f:
        f.write(header + entries + payload)
    print("wrote", path, "sizes", [s for s, _ in frames])


def save_png(im: Image.Image, name: str) -> None:
    path = os.path.join(IMG_DIR, name)
    im.save(path, "PNG", optimize=True)
    print("wrote", path, im.size)


def main() -> None:
    os.makedirs(IMG_DIR, exist_ok=True)
    master = Image.open(MASTER).convert("RGBA")
    if master.size[0] != master.size[1]:
        raise SystemExit(f"Master logo must be square, got {master.size}")

    # Transparent logo for the dark site header/footer and 404 pages.
    save_png(resize_rgba(master, 256), "logo.png")
    save_png(resize_rgba(master, 64), "logo-64.png")

    # Favicons: dark rounded tile so the mark stays readable on light tabs.
    save_png(make_tile(master, 32, TILE_INSET, TILE_RADIUS), "favicon-32.png")
    ico_images = [make_tile(master, s, TILE_INSET, TILE_RADIUS) for s in (16, 24, 32, 48, 64)]
    write_ico(os.path.join(IMG_DIR, "favicon.ico"), ico_images)

    # PWA and Apple touch icons: full-bleed opaque tiles, logo in safe zone.
    save_png(make_tile(master, 180, FULL_INSET, 0.0), "apple-touch-icon.png")
    save_png(make_tile(master, 192, FULL_INSET, 0.0), "icon-192.png")
    save_png(make_tile(master, 512, FULL_INSET, 0.0), "icon-512.png")


if __name__ == "__main__":
    main()
