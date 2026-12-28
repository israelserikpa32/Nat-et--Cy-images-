"""Scene 1, accroche (0 a 1,2 s) : bandeau de l'enseigne, un lit surgit au centre.
Usage : python3 scene1.py  (exporte les captures)"""
import sys
from functools import lru_cache
import common as c

START, END = 0.0, 1.2
EXIT = 0.96                    # debut de la sortie du lit (vers la gauche)
# Raccord : en scene 2, le matelas doit etre entre au moins a moitie des la premiere image.

@lru_cache(maxsize=64)
def bed(zoom):
    return c.card(c.cover(c.photo("lit2.jpg"), 920, 1000, zoom, fx=0.53, fy=0.70))

def draw(t):
    img = c.Image.new("RGB", (c.W, c.H), c.CREAM)

    # lit : surgit (depassement leger), derive lente, puis part a gauche en ease-in
    p = c.prog(t, -0.12, 0.42)     # deja bien engage a t = 0
    out = c.ease_in(c.prog(t, EXIT, END - EXIT))
    scale = c.lerp(0.62, 1.0, c.back_out(p, 1.5))
    cy = 1130 + 380 * (1 - c.ease_out(p))
    angle = -7 * (1 - c.ease_out(p)) + 5 * out
    scale *= c.lerp(1.0, 1.035, c.prog(t, 0.42, EXIT - 0.42))   # poussee continue
    zoom = round(1.18 + 0.06 * c.prog(t, 0.0, END), 3)      # arrondi : cache
    c.place(img, bed(zoom), c.W / 2 - 1180 * out, cy, scale, angle)

    # bandeau dessine apres la carte pour rester au premier plan
    c.header(img, sub_p=c.prog(t, 0.22, 0.3))
    return img

def frame(t):
    moving = 0 < t < 0.3 or t > EXIT      # image 0 nette (vignette)
    exit_ = t > EXIT       # obturateur court en sortie : pas de stries
    img = c.motion_blur(draw, t, moving, samples=48 if exit_ else 16, shutter=0.15 if exit_ else 0.5)
    return c.finish(img, illustration=True)

if __name__ == "__main__":
    c.captures(sys.modules[__name__], 1, 0.70)
