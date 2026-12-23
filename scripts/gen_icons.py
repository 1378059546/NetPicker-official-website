"""Generate raster icon assets for the NetPicker website.

The placeholder mark (rounded blue square with a stylised "N" and two
network nodes) is drawn with Pillow so the site needs no design tools.
Replace `site/assets/img/logo.svg` and the PNGs when the final brand
logo is ready.

Run from the repository root:
    python scripts/gen_icons.py
"""
from __future__ import annotations

import os
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
IMG_DIR = os.path.join(ROOT, "site", "assets", "img")
S = 1024  # supersampled canvas


def lerp(a: int, b: int, t: float) -> int:
    return round(a + (b - a) * t)


def make_master() -> Image.Image:
    # Diagonal gradient background, rounded square.
    grad = Image.new("RGBA", (S, S))
    px = grad.load()
    c0 = (111, 178, 255)   # #6fb2ff
    c1 = (42, 102, 221)    # #2a66dd
    for y in range(S):
        for x in range(S):
            t = (x + y) / (2 * (S - 1))
            px[x, y] = (lerp(c0[0], c1[0], t), lerp(c0[1], c1[1], t), lerp(c0[2], c1[2], t), 255)

    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 15 / 64), fill=255)
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    img.paste(grad, (0, 0), mask)

    d = ImageDraw.Draw(img)

    # Subtle inner highlight border.
    d.rounded_rectangle(
        [int(S * 0.012), int(S * 0.012), S - int(S * 0.012), S - int(S * 0.012)],
        radius=int(S * 14.25 / 64),
        outline=(255, 255, 255, 56),
        width=max(2, int(S * 0.012)),
    )

    # The "N": vertical left stroke, diagonal, vertical right stroke.
    scale = S / 64
    def p(x: float, y: float) -> tuple[int, int]:
        return (round(x * scale), round(y * scale))

    stroke = int(6.5 * scale)
    w = (255, 255, 255, 255)
    d.line([p(19, 46), p(19, 18), p(45, 46), p(45, 18)], fill=w, width=stroke, joint="curve")
    for cx, cy in [(19, 46), (19, 18), (45, 46), (45, 18)]:
        r = stroke / 2
        d.ellipse([cx * scale - r, cy * scale - r, cx * scale + r, cy * scale + r], fill=w)

    # Network nodes at the open ends.
    node = (53, 211, 154, 255)  # #35d39a
    for cx, cy in [(19, 18), (45, 46)]:
        r = 3.4 * scale
        d.ellipse([cx * scale - r, cy * scale - r, cx * scale + r, cy * scale + r], fill=node)

    return img


def main() -> None:
    os.makedirs(IMG_DIR, exist_ok=True)
    master = make_master()

    def save_png(size: int, name: str, opaque_bg: bool = False) -> None:
        im = master.resize((size, size), Image.LANCZOS)
        if opaque_bg:
            bg = Image.new("RGBA", (size, size), (10, 16, 24, 255))
            # Fill the full square with the gradient for touch icons that are
            # masked by the OS, then draw the rounded mark on top.
            grad = Image.new("RGBA", (size, size))
            gp = grad.load()
            for y in range(size):
                for x in range(size):
                    t = (x + y) / max(1, 2 * (size - 1))
                    gp[x, y] = (lerp(111, 42, t), lerp(178, 102, t), lerp(255, 221, t), 255)
            im = grad
            mark = master.resize((size, size), Image.LANCZOS)
            # Draw mark as-is (its rounded corners reveal the matching gradient, which is fine).
            im.paste(mark, (0, 0), mark)
        path = os.path.join(IMG_DIR, name)
        im.save(path, "PNG")
        print("wrote", path, im.size)

    save_png(512, "icon-512.png")
    save_png(192, "icon-192.png")
    save_png(180, "apple-touch-icon.png", opaque_bg=True)
    save_png(64, "logo-64.png")
    save_png(32, "favicon-32.png")

    ico_path = os.path.join(IMG_DIR, "favicon.ico")
    master.save(ico_path, format="ICO", sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64)])
    print("wrote", ico_path)


if __name__ == "__main__":
    main()
