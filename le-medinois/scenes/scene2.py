"""Scene 2, defile produits (1,2 a 3,4 s) : matelas, salon, armoire, table ; un produit chasse l'autre.
Usage : python3 scene2.py  (exporte les captures)
Raccord vers la scene 3 : la table retrecit (ease-in) vers une vignette d'echelle 0,36 centree en (540, 1130)."""
import sys
from functools import lru_cache
import common as c

START, END = 1.2, 3.4
CY = 1130
PITCH = 1080                   # ecart entre deux cartes du defile
SWITCH = (0.76, 1.22, 1.64)    # milieu de chaque glissement, cale sur la voix 2
SLIDE = 0.2
EXIT = END - START - 0.16      # retrecissement de la table

# photo, taille interne de la carte, recadrage (zoom, fx, fy)
PRODUCTS = (
    ("matelas.jpg", 952, 860, 1.40, 0.50, 1.00),
    ("canape.jpg",  952, 900, 1.10, 0.00, 1.00),
    ("armoire.jpg", 740, 1050, 1.00, 0.50, 0.46),
    ("table.jpg",   940, 920, 1.00, 0.50, 0.61),
)

@lru_cache(maxsize=None)
def sprite(i):
    name, w, h, zoom, fx, fy = PRODUCTS[i]
    return c.card(c.cover(c.photo(name), w, h, zoom, fx, fy))

def in_out(p):                 # ease-in au depart de l'un, ease-out a l'arrivee de l'autre
    return 4 * p ** 3 if p < 0.5 else 1 - (2 - 2 * p) ** 3 / 2

def sliding(t):
    return any(abs(t - s) < SLIDE / 2 for s in SWITCH)

def draw(t):
    img = c.Image.new("RGB", (c.W, c.H), c.CREAM)
    pos = sum(in_out(c.prog(t, s - SLIDE / 2, SLIDE)) for s in SWITCH)
    entry = 360 * (1 - c.ease_out(c.prog(t, 0.0, 0.22)))    # matelas deja aux 2/3 a t = 0
    shrink = c.ease_in(c.prog(t, EXIT, END - START - EXIT))
    edges = (0.0,) + SWITCH + (END - START,)
    for i in range(len(PRODUCTS)):
        x = c.W / 2 + PITCH * (i - pos) + (entry if i == 0 else 0)
        if not -600 < x < c.W + 600: continue
        # poussee et derive continues : jamais d'image figee
        life = c.prog(t, edges[i] - SLIDE / 2, edges[i + 1] - edges[i] + SLIDE)
        scale = c.lerp(0.985, 1.035, life) * c.lerp(1.0, 0.36, shrink)
        x += 14 * (1 - 2 * life) * (1 - shrink)
        c.place(img, sprite(i), x, CY, scale)
    c.header(img)
    return img

def frame(t):
    moving = 0 < t < 0.22 or sliding(t)
    img = c.motion_blur(draw, t, moving, samples=32, shutter=0.15)
    return c.finish(img, illustration=True)

if __name__ == "__main__":
    c.captures(sys.modules[__name__], 2, 0.50)
