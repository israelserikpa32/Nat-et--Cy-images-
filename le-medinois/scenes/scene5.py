"""Scene 5, la boutique (8 a 11 s) : photo reelle de la facade, zoom lent vers l'entree.
Usage : python3 scene5.py  (exporte les captures)
Raccord : part du plein rouge de la scene 4 ; finit sur fond creme avec le bandeau rouge
(HEADER_H) sans texte, depart de la scene 6."""
import sys
from functools import lru_cache
from PIL import ImageFilter
import common as c

START, END = 8.0, 11.0
DUR = END - START
EXIT = DUR - 0.26
CARD_W, CY = 1020, 1033
AWNING_Y = 660                 # environ 40 px au-dessus de la carte
W0, W1 = 2189, 1910            # largeur cadree : zoom 1,15 : nom et numero entiers
CX0, CX1 = 1094.5, 1127         # centre du cadrage (l'enseigne tient entre x=205 et 1245)

@lru_cache(maxsize=32)
def facade(t_key):
    im = c.photo("facade.jpg")
    p = c.prog(t_key, 0.0, DUR)
    e = 0.3 * p + 0.7 * p * p * (3 - 2 * p)          # vitesse jamais nulle : pas d'image figee
    w, cx = c.lerp(W0, W1, e), c.lerp(CX0, CX1, e)
    x = max(0.0, min(cx - w / 2, im.width - w))
    h = round(CARD_W * im.height / w)
    pic = im.resize((CARD_W, h), c.Image.BICUBIC, box=(x, 0, min(im.width, x + w), im.height))
    return c.card(pic.filter(ImageFilter.UnsharpMask(1.6, 60, 2)), border=12, radius=36)

def draw(t):
    img = c.Image.new("RGB", (c.W, c.H), c.RED)
    out = c.ease_in(c.prog(t, EXIT, DUR - 1 / c.FPS - EXIT))
    d = c.ImageDraw.Draw(img)
    cream = round(c.lerp(c.H, c.HEADER_H, out))
    if cream < c.H: d.rectangle((0, cream, c.W, c.H), fill=c.CREAM)
    # store : descend a la place qu'il occupe sous le bandeau
    c.awning(img, c.lerp(c.lerp(-120, AWNING_Y, c.ease_out(c.prog(t, 0.0, 0.45))), c.HEADER_H - 1, out))
    q = c.ease_out(c.prog(t, 0.0, 0.4))
    c.place(img, facade(round(t * 120) / 120), c.W / 2 - 1150 * out, CY + 200 * (1 - q),
            c.lerp(0.86, 1.0, q))
    return img

def frame(t):
    img = c.motion_blur(draw, t, 0 < t < 0.45 or t > EXIT, samples=8, shutter=0.15)
    return c.finish(img)

if __name__ == "__main__":
    c.captures(sys.modules[__name__], 5, 1.50)
