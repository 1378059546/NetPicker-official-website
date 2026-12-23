"""Generate 1200x630 Open Graph share images for every site language.

Run from the repository root:
    python scripts/gen_og.py

Uses Windows system fonts (Segoe UI, Microsoft YaHei, Yu Gothic, Malgun Gothic).
On other operating systems, point FONT_DIR at suitable fonts or replace the
mapping below.
"""
from __future__ import annotations

import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SITE = os.path.join(ROOT, "site")
ASSETS = os.path.join(SITE, "assets", "img")
OUT = os.path.join(ASSETS, "og")
FONT_DIR = os.environ.get("NP_FONT_DIR", r"C:\Windows\Fonts")
W, H = 1200, 630

FONTS = {
    "latin": ("segoeuib.ttf", "segoeui.ttf"),
    "zh": ("msyhbd.ttc", "msyh.ttc"),
    "ja": ("YuGothB.ttc", "YuGothM.ttc"),
    "ko": ("malgunbd.ttf", "malgun.ttf"),
}

COPY = {
    "en": {
        "font": "latin",
        "lines": ["Per-app split routing", "& internet blocker", "for Windows"],
        "sub": "WFP kernel driver · Fail-closed · MIT",
        "warn": "Test-signed driver · Secure Boot off + Test Mode",
        "tag": "Fail-closed",
    },
    "zh": {
        "font": "zh",
        "lines": ["Windows 按应用分流", "与应用断网工具"],
        "sub": "WFP 内核驱动 · Fail-closed · MIT 开源",
        "warn": "测试签名驱动 · 需关闭 Secure Boot 并开启测试模式",
        "tag": "Fail-closed",
    },
    "ja": {
        "font": "ja",
        "lines": ["アプリごとの経路分割と", "ネット遮断を Windows で"],
        "sub": "WFP カーネルドライバー · Fail-closed · MIT",
        "warn": "テスト署名ドライバー · Secure Boot オフ＋テストモード",
        "tag": "Fail-closed",
    },
    "de": {
        "font": "latin",
        "lines": ["App-genaues Routing", "& Internet-Sperre", "für Windows"],
        "sub": "WFP-Kernel-Treiber · Fail-closed · MIT",
        "warn": "Test-signierter Treiber · Secure Boot aus + Testmodus",
        "tag": "Fail-closed",
    },
    "fr": {
        "font": "latin",
        "lines": ["Routage par application", "& blocage Internet", "pour Windows"],
        "sub": "Pilote noyau WFP · Fail-closed · MIT",
        "warn": "Pilote signé en test · Secure Boot désactivé + mode test",
        "tag": "Fail-closed",
    },
    "es": {
        "font": "latin",
        "lines": ["Enrutado por aplicación", "y bloqueo de Internet", "para Windows"],
        "sub": "Controlador kernel WFP · Fail-closed · MIT",
        "warn": "Controlador firmado en pruebas · Secure Boot off + modo prueba",
        "tag": "Fail-closed",
    },
    "it": {
        "font": "latin",
        "lines": ["Routing per applicazione", "e blocco Internet", "per Windows"],
        "sub": "Driver kernel WFP · Fail-closed · MIT",
        "warn": "Driver firmato in test · Secure Boot off + modalità test",
        "tag": "Fail-closed",
    },
    "ko": {
        "font": "ko",
        "lines": ["앱별 분할 라우팅과", "인터넷 차단,", "Windows용"],
        "sub": "WFP 커널 드라이버 · Fail-closed · MIT",
        "warn": "테스트 서명 드라이버 · Secure Boot 끄기 + 테스트 모드",
        "tag": "Fail-closed",
    },
}

SHOT_LANG = {"zh": "zh", "ja": "ja"}


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)


def make_background() -> Image.Image:
    # Vertical gradient
    bg = Image.new("RGBA", (W, H))
    px = bg.load()
    top = (10, 16, 24)
    bottom = (11, 22, 37)
    for y in range(H):
        t = y / (H - 1)
        col = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)) + (255,)
        for x in range(W):
            px[x, y] = col

    # Subtle grid
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for x in range(0, W, 48):
        gd.line([(x, 0), (x, H)], fill=(147, 167, 188, 9), width=1)
    for y in range(0, H, 48):
        gd.line([(0, y), (W, y)], fill=(147, 167, 188, 9), width=1)
    bg = Image.alpha_composite(bg, grid)

    # Blue and green glows
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([560, -260, 1360, 420], fill=(77, 155, 255, 115))
    gd.ellipse([-260, 380, 420, 860], fill=(53, 211, 154, 36))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    bg = Image.alpha_composite(bg, glow)

    # Vignette at the edges
    vig = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    vd = ImageDraw.Draw(vig)
    vd.rectangle([0, 0, W, 26], fill=(5, 9, 14, 110))
    vd.rectangle([0, H - 26, W, H], fill=(5, 9, 14, 110))
    vig = vig.filter(ImageFilter.GaussianBlur(26))
    bg = Image.alpha_composite(bg, vig)
    return bg


def rounded_paste(base: Image.Image, im: Image.Image, xy: tuple[int, int], radius: int, shadow: bool = True) -> None:
    x, y = xy
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, im.size[0] - 1, im.size[1] - 1], radius=radius, fill=255)
    if shadow:
        sh = Image.new("RGBA", base.size, (0, 0, 0, 0))
        sh_mask = Image.new("L", base.size, 0)
        sh_mask.paste(mask, (x, y + 18))
        sh.putalpha(sh_mask.point(lambda a: int(a * 0.62)))
        sh = sh.filter(ImageFilter.GaussianBlur(26))
        base.alpha_composite(sh)
    base.paste(im, (x, y), mask)


def fit_headline(draw: ImageDraw.ImageDraw, lines: list[str], bold_path: str, start: int, max_width: int):
    size = start
    while size > 26:
        f = font(bold_path, size)
        if max(draw.textlength(line, font=f) for line in lines) <= max_width:
            return f, size
        size -= 2
    return font(bold_path, 26), 26


def build(lang: str) -> None:
    c = COPY[lang]
    bold_path, regular_path = FONTS[c["font"]]
    img = make_background()

    # Logo mark + wordmark
    logo = Image.open(os.path.join(ASSETS, "icon-512.png")).convert("RGBA").resize((66, 66), Image.LANCZOS)
    rounded_paste(img, logo, (64, 54), 16, shadow=True)
    d = ImageDraw.Draw(img)
    d.text((146, 62), "NetPicker", font=font(bold_path, 38), fill=(243, 248, 254, 255))
    d.text((148, 108), "v0.1.0-test", font=font(regular_path, 17), fill=(157, 176, 197, 255))

    # Headline (left column)
    sw = 560
    sx = W - sw - 46
    max_text_w = sx - 62 - 28
    head_font, head_size = fit_headline(d, c["lines"], bold_path, 56 if c["font"] == "latin" else 50, max_text_w)
    line_h = round(head_size * 1.16)
    y = 176
    for line in c["lines"]:
        d.text((62, y), line, font=head_font, fill=(243, 248, 254, 255))
        y += line_h

    # Sub line
    sub_font = font(regular_path, 22)
    d.text((64, y + 16), c["sub"], font=sub_font, fill=(157, 176, 197, 255))

    # Warning pill — draw translucent fills on a layer, then composite.
    warn_size = 15
    while warn_size > 11 and d.textlength(c["warn"], font=font(regular_path, warn_size)) > max_text_w - 36:
        warn_size -= 1
    warn_font = font(regular_path, warn_size)
    warn_w = int(d.textlength(c["warn"], font=warn_font)) + 36
    wy = y + 64
    pill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pd = ImageDraw.Draw(pill)
    pd.rounded_rectangle([64, wy, 64 + warn_w, wy + 36], radius=18, fill=(245, 185, 66, 24), outline=(245, 185, 66, 115), width=1)
    pd.ellipse([78, wy + 14, 86, wy + 22], fill=(245, 185, 66, 255))
    pd.text((95, wy + 6), c["warn"], font=warn_font, fill=(241, 208, 138, 255))
    img = Image.alpha_composite(img, pill)
    d = ImageDraw.Draw(img)

    # Screenshot card on the right
    shot_lang = SHOT_LANG.get(lang, "en")
    shot_path = os.path.join(ASSETS, "screens", shot_lang, "split.webp")
    shot = Image.open(shot_path).convert("RGB")
    sh = round(shot.size[1] * sw / shot.size[0])
    shot = shot.resize((sw, sh), Image.LANCZOS)
    sy = 132
    # Glow behind screenshot
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).rounded_rectangle([sx - 8, sy - 6, sx + sw + 8, sy + sh + 14], radius=30, fill=(77, 155, 255, 80))
    glow = glow.filter(ImageFilter.GaussianBlur(38))
    img = Image.alpha_composite(img, glow)
    rounded_paste(img, shot.convert("RGBA"), (sx, sy), 16, shadow=True)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([sx, sy, sx + sw - 1, sy + sh - 1], radius=16, outline=(111, 178, 255, 95), width=1)

    # Floating status chip overlapping the screenshot's lower-left corner
    chip_font = font(bold_path, 17)
    chip_text = c["tag"]
    chip_w = int(d.textlength(chip_text, font=chip_font)) + 46
    cx, cy = sx - 26, sy + sh - 28
    # Shadow
    chip_shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(chip_shadow).rounded_rectangle([cx, cy + 6, cx + chip_w, cy + 44], radius=20, fill=(0, 0, 0, 150))
    chip_shadow = chip_shadow.filter(ImageFilter.GaussianBlur(10))
    img = Image.alpha_composite(img, chip_shadow)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([cx, cy, cx + chip_w, cy + 40], radius=20, fill=(13, 24, 38, 245), outline=(53, 211, 154, 120), width=1)
    d.ellipse([cx + 15, cy + 16, cx + 23, cy + 24], fill=(53, 211, 154, 255))
    d.text((cx + 31, cy + 9), chip_text, font=chip_font, fill=(201, 246, 229, 255))

    # Small caption under screenshot
    cap_font = font(regular_path, 14)
    cap = "Windows 10 22H2 / 11 x64 · Open source under MIT"
    d.text((sx, sy + sh + 16), cap, font=cap_font, fill=(127, 149, 171, 255))

    # Repository URL at the bottom
    url_font = ImageFont.truetype(os.path.join(FONT_DIR, "consola.ttf"), 14) if os.path.exists(os.path.join(FONT_DIR, "consola.ttf")) else font(regular_path, 14)
    d.text((64, H - 46), "github.com/1378059546/NetPicker-Windows-Per-App-Router", font=url_font, fill=(127, 149, 171, 255))

    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, f"{lang}.png")
    img.convert("RGB").save(out, "PNG", optimize=True)
    print("wrote", out, os.path.getsize(out) // 1024, "KB")


if __name__ == "__main__":
    for code in COPY:
        build(code)
