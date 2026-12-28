"""Scene 3, mosaique (3,4 a 4,8 s) : 15 meubles apparaissent un par un, le bandeau disparait.
Usage : python3 scene3.py  (exporte les captures)
Raccord : part de la table de la scene 2 (echelle 0,36 en (540, 1130)) ; a la fin les rangees
commencent a glisser en sens opposes (depart de la scene 4)."""
import sys
from functools import lru_cache
import common as c

START, END = 3.4, 4.8
TW, TH, GAP, BORDER = 330, 290, 16, 8
TOP = 178
MID = (c.W / 2, TOP + 2 * (TH + GAP) + TH / 2)      # centre de la grille

# 15 vues de meubles : photo, zoom, fx, fy (deux photos donnent deux meubles differents)
TABLE = ("table.jpg", 1.00, 0.50, 0.61)
GRID = (
    (("lit.jpg", 1.30, 0.68, 0.65), ("canape.jpg", 1.10, 0.00, 0.80), ("armoire.jpg", 1.00, 0.50, 0.30)),
    (("commode.jpg", 1.25, 0.18, 0.60), ("matelas.jpg", 1.40, 0.50, 0.95), ("chaise.jpg", 1.30, 0.35, 0.62)),
    (("canape2.jpg", 1.05, 0.50, 0.75), TABLE, ("lit2.jpg", 1.30, 0.52, 0.66)),
    (("armoire2.jpg", 1.00, 0.55, 0.32), ("commode.jpg", 1.25, 0.76, 0.55), ("table2.jpg", 1.45, 0.58, 0.70)),
    (("lit3.jpg", 1.35, 0.42, 0.72), ("secretaire.jpg", 1.50, 0.85, 0.66), ("secretaire.jpg", 1.50, 0.15, 0.90)),
)
# ordre d'apparition : du centre vers les bords
ORDER = sorted(((r, k) for r in range(5) for k in range(3) if (r, k) != (2, 1)),
               key=lambda rk: ((rk[0] - 2) ** 2 + (1.3 * (rk[1] - 1)) ** 2, rk[0], rk[1]))
DELAY = {rk: 0.10 + 0.045 * i for i, rk in enumerate(ORDER)}

def make(item, w, h, border=BORDER, radius=26):
    name, zoom, fx, fy = item
    return c.card(c.cover(c.photo(name), w - 2 * border, h - 2 * border, zoom, fx, fy),
                  border=border, radius=radius, pad=90)

@lru_cache(maxsize=None)
def tile(r, k):
    return make(GRID[r][k], TW, TH)

def draw(t):
    img = c.Image.new("RGB", (c.W, c.H), c.CREAM)
    push = c.lerp(1.0, 1.03, c.prog(t, 0.0, END - START))
    drift = 12 * c.prog(t, 0.5, 0.9) + 60 * c.ease_in(c.prog(t, 1.18, END - START - 1.18))

    def pos(r, k):
        x = MID[0] + (k - 1) * (TW + GAP) * push + (-1) ** r * drift
        y = MID[1] + (r - 2) * (TH + GAP) * push
        return x, y

    def wave(r, k):            # vague en diagonale pendant le maintien : jamais fige
        return 1 + 0.07 * float(c.np.sin(c.np.pi * c.prog(t, 0.86 + 0.04 * (r + k), 0.2)))

    for r, k in ORDER:
        p = c.prog(t, DELAY[r, k], 0.22)
        if p > 0:
            c.place(img, tile(r, k), *pos(r, k), push * c.lerp(0.35, 1.0, c.back_out(p)) * wave(r, k))

    # la table de la scene 2 rejoint le centre de la mosaique
    q = c.ease_out(c.prog(t, 0.0, 0.24))
    x, y = pos(2, 1)
    if q < 1:
        spr = make(TABLE, round(c.lerp(361, TW, q)), round(c.lerp(354, TH, q)),
                   border=round(c.lerp(5, BORDER, q)), radius=round(c.lerp(18, 26, q)))
    else:
        spr = tile(2, 1)
    c.place(img, spr, x, c.lerp(1130, y, q), push * wave(2, 1) if q >= 1 else c.lerp(1.0, push, q))

    # le bandeau s'en va (ease-in)
    out = c.ease_in(c.prog(t, 0.0, 0.28))
    if out < 1:
        c.header(img, drop=-(c.HEADER_H + 110) * out, follow=True, fade=1 - c.prog(t, 0.02, 0.14))
    return img

def frame(t):
    img = c.motion_blur(draw, t, 0 < t < 0.28, samples=8, shutter=0.15)
    return c.finish(img, illustration=True)

if __name__ == "__main__":
    c.captures(sys.modules[__name__], 3, 1.10)
