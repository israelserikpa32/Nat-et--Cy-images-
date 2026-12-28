"""Outils communs aux scenes (Python + Pillow + numpy)."""
import os
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

W, H, FPS = 1080, 1920, 30
SAFE_TOP, SAFE_BOTTOM = 154, H - 154          # marges 8 %
CREAM, RED, ORANGE = (253, 240, 227), (148, 16, 40), (240, 120, 48)
WOOD, INK, WHITE = (150, 104, 70), (40, 30, 28), (255, 255, 255)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
CAPTURES = os.path.join(ROOT, "captures")

# ---------- courbes ----------
def clamp(x): return max(0.0, min(1.0, x))
def prog(t, start, dur): return clamp((t - start) / dur)
def lerp(a, b, p): return a + (b - a) * p
def ease_out(p): return 1 - (1 - clamp(p)) ** 4          # entrees
def ease_in(p): return clamp(p) ** 3                     # sorties
def back_out(p, s=1.7):                                  # entree avec leger depassement
    p = clamp(p) - 1
    return 1 + (s + 1) * p ** 3 + s * p ** 2

# ---------- texte ----------
@lru_cache(maxsize=None)
def font(size, bold=True):
    name = "Bold" if bold else "Regular"
    return ImageFont.truetype(f"/usr/share/fonts/truetype/liberation/LiberationSans-{name}.ttf", size)

def text(img, s, cx, cy, size, color=WHITE, bold=True, alpha=1.0, maxw=960):
    """Texte centre sur (cx, cy), position au sous-pixel."""
    if alpha <= 0: return
    f = font(size, bold)
    while f.getlength(s) > maxw:
        size -= 2; f = font(size, bold)
    asc, desc = f.getmetrics()
    w, h = int(f.getlength(s)) + 20, asc + desc + 20
    x, y = cx - w / 2, cy - h / 2
    ix, iy = int(np.floor(x)), int(np.floor(y))
    mask = Image.new("L", (w + 1, h + 1), 0)
    ImageDraw.Draw(mask).text((10 + x - ix, 10 + y - iy), s, font=f, fill=int(255 * clamp(alpha)))
    img.paste(Image.new("RGB", mask.size, color), (ix, iy), mask)

# ---------- decor de l'enseigne ----------
HEADER_H = 470                                          # bas du bandeau rouge
def awning(img, y):
    """Store orange festonne, sous le bord y."""
    lay = _awning()
    img.paste(lay, (0, int(round(y))), lay)

@lru_cache(maxsize=None)
def _awning(n=6, r=78):
    ss = 2
    lay = Image.new("RGBA", (W * ss, (r + 30) * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    step = W * ss / n
    d.rectangle((0, 0, W * ss, 20 * ss), fill=ORANGE)
    for i in range(n):
        d.ellipse((i * step, (20 - r) * ss, (i + 1) * step, (20 + r) * ss), fill=ORANGE)
    d.rectangle((0, 0, W * ss, 1), fill=ORANGE)
    return lay.resize((W, r + 30), Image.LANCZOS)

def header(img, drop=0.0, title_p=1.0, sub_p=1.0, follow=False, fade=1.0):
    """Bandeau rouge LE MEDINOIS + store. drop = decalage vertical (<= 0 : hors ecran).
    follow : le texte suit le bandeau (sortie) ; fade : opacite du texte.
    Les valeurs par defaut donnent le bandeau au repos (scenes suivantes)."""
    d = ImageDraw.Draw(img)
    if HEADER_H + drop > 0:
        d.rectangle((0, 0, W, HEADER_H + drop), fill=RED)
    awning(img, HEADER_H + drop - 1)
    a, b = ease_out(title_p), ease_out(sub_p)
    dy = drop if follow else 0
    text(img, "LE MEDINOIS", W / 2, 262 + dy + 70 * (1 - a), 130, alpha=a * fade)
    text(img, "Meublez votre maison", W / 2, 385 + dy + 40 * (1 - b), 54, bold=False, alpha=b * fade)

# ---------- photos ----------
@lru_cache(maxsize=None)
def photo(name):
    path = os.path.join(ASSETS, name if "/" in name or name == "facade.jpg" else "photos/" + name)
    im = Image.open(path).convert("RGB")
    im = ImageEnhance.Color(im).enhance(1.12)
    return ImageEnhance.Contrast(im).enhance(1.05)

def cover(im, w, h, zoom=1.0, fx=0.5, fy=0.5):
    """Recadrage plein cadre (w x h), point d'interet (fx, fy), zoom au sous-pixel."""
    s = max(w / im.width, h / im.height) * zoom
    cw, ch = w / s, h / s
    x = max(0.0, min(fx * im.width - cw / 2, im.width - cw))
    y = max(0.0, min(fy * im.height - ch / 2, im.height - ch))
    out = im.resize((w, h), Image.BICUBIC, box=(x, y, min(im.width, x + cw), min(im.height, y + ch)))
    return out.filter(ImageFilter.UnsharpMask(1.6, 60, 2))

def card(pic, border=14, radius=48, pad=70):
    """Carte photo a coins arrondis, lisere blanc et ombre douce. Retourne un sprite RGBA."""
    w, h = pic.width + 2 * border, pic.height + 2 * border
    spr = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (90, 40, 20, 0))
    a = Image.new("L", spr.size, 0)
    ImageDraw.Draw(a).rounded_rectangle((pad, pad + 22, pad + w, pad + h + 22), radius, fill=80)
    spr.putalpha(a.filter(ImageFilter.GaussianBlur(26)))
    def mask(mw, mh, r):
        m = Image.new("L", (mw * 3, mh * 3), 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, mw * 3 - 1, mh * 3 - 1), r * 3, fill=255)
        return m.resize((mw, mh), Image.LANCZOS)
    frame = Image.new("RGBA", (w, h), WHITE + (255,))
    frame.putalpha(mask(w, h, radius))
    spr.alpha_composite(frame, (pad, pad))
    inner = pic.convert("RGBA")
    inner.putalpha(mask(pic.width, pic.height, radius - border))
    spr.alpha_composite(inner, (pad + border, pad + border))
    return spr

def place(img, spr, cx, cy, scale=1.0, angle=0.0):
    """Pose un sprite RGBA centre sur (cx, cy), avec echelle et rotation (degres) au sous-pixel."""
    if scale <= 0.01: return
    c, s = np.cos(np.radians(angle)) / scale, np.sin(np.radians(angle)) / scale
    u, v = spr.width / 2, spr.height / 2
    r = scale * np.hypot(u, v) + 3
    x0, y0 = max(0, int(cx - r)), max(0, int(cy - r))
    x1, y1 = min(W, int(cx + r) + 1), min(H, int(cy + r) + 1)
    if x1 <= x0 or y1 <= y0: return
    dx, dy = cx - x0, cy - y0
    coeffs = (c, s, u - c * dx - s * dy, -s, c, v + s * dx - c * dy)
    lay = spr.transform((x1 - x0, y1 - y0), Image.AFFINE, coeffs, Image.BICUBIC)
    img.paste(lay, (x0, y0), lay)

def motion_blur(draw, t, moving, samples=16, shutter=0.5):
    """draw(t) -> image. Flou de mouvement (obturateur 180 degres) quand moving est vrai."""
    if not moving: return draw(t)
    acc = sum(np.asarray(draw(max(0.0, t + shutter / FPS * (i / (samples - 1) - 0.5))), np.float32)
              for i in range(samples))
    return Image.fromarray((acc / samples + 0.5).astype(np.uint8))

# ---------- mentions ----------
def _pill(img, s, x, right=False, y=SAFE_BOTTOM - 26):
    f = font(32, False)
    w = int(f.getlength(s)) + 36
    x0 = x - w if right else x
    lay = Image.new("RGBA", (w, 46), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    d.rounded_rectangle((0, 0, w - 1, 45), 23, fill=INK + (190,))
    d.text((w / 2, 23), s, font=f, fill=WHITE + (235,), anchor="mm")
    img.paste(lay, (x0, y - 23), lay)

def finish(img, illustration=False):
    """A appeler en dernier sur chaque image : filigrane, et mention si photos de meubles."""
    if illustration: _pill(img, "visuels d'illustration", 40)
    _pill(img, "Démo · Christ Serikpa", W - 40, right=True)
    return img

# ---------- captures ----------
def captures(mod, n, t_texte):
    os.makedirs(CAPTURES, exist_ok=True)
    nf = int(round(mod.END * FPS)) - int(round(mod.START * FPS))
    last = (nf - 1) / FPS
    for nom, t in (("debut", 0), ("milieu", nf // 2 / FPS), ("fin", last), ("texte", t_texte)):
        mod.frame(t).save(f"{CAPTURES}/scene-{n:02d}-{nom}.png")
    times = [i / FPS for i in range(0, nf, FPS // 5)]
    if times[-1] != last: times.append(last)
    cols, tw, th = 4, 270, 480
    sheet = Image.new("RGB", (cols * (tw + 10) + 10, -(-len(times) // cols) * (th + 44) + 10), INK)
    d = ImageDraw.Draw(sheet)
    for i, t in enumerate(times):
        x, y = 10 + i % cols * (tw + 10), 10 + i // cols * (th + 44)
        sheet.paste(mod.frame(t).resize((tw, th), Image.LANCZOS), (x, y))
        d.text((x, y + th + 6), f"{t:.2f} s (video {mod.START + t:.2f} s)", font=font(20), fill=WHITE)
    sheet.save(f"{CAPTURES}/scene-{n:02d}-planche.jpg", quality=90)
