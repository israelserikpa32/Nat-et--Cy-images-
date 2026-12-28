"""Scene 4, catalogue en mouvement (4,8 a 8 s) : rangees en sens opposes, enseigne au centre.
Usage : python3 scene4.py  (exporte les captures)
Raccord : repart de l'etat final de la scene 3 ; finit sur un plein ecran rouge (depart de la scene 5)."""
import math, sys
import common as c
import scene3 as s3

START, END = 4.8, 8.0
EXIT = END - START - 0.24
BAND_TOP, BAND_BOTTOM = 756, 1064
PUSH = 1.03
PITCH = (s3.TW + s3.GAP) * PUSH

def cycle(r, k):
    """Chaque rangee boucle sur ses 3 vignettes de la mosaique (aucun emprunt aux autres rangees)."""
    return s3.tile(r, k % 3)

def draw(t):
    img = c.Image.new("RGB", (c.W, c.H), c.CREAM)
    # depart vif (raccord scene 3) puis vitesse de croisiere
    offset = 72 + 115 * t + 170 * (1 - math.exp(-t / 0.25))
    room = 24 * c.ease_out(c.prog(t, 0.0, 0.35))
    for r in range(5):
        x0 = s3.MID[0] - PITCH + (-1) ** r * offset
        y = s3.MID[1] + (r - 2) * (s3.TH + s3.GAP) * PUSH + (room if r > 2 else 0)
        for k in range(math.floor((-200 - x0) / PITCH), math.ceil((c.W + 200 - x0) / PITCH) + 1):
            c.place(img, cycle(r, k), x0 + k * PITCH, y, PUSH)

    # enseigne : arrive par la gauche, puis s'ouvre en plein ecran (ease-in) vers la boutique
    dx = round(-c.W * (1 - c.ease_out(c.prog(t, 0.02, 0.34))))
    out = c.ease_in(c.prog(t, EXIT, END - START - 1 / c.FPS - EXIT))
    top, bottom = c.lerp(BAND_TOP, 0, out), c.lerp(BAND_BOTTOM, c.H, out)
    band = c.Image.new("RGB", (c.W, c.H), c.CREAM)
    mask = c.Image.new("L", (c.W, c.H), 0)
    band.paste(c.RED, (0, round(top), c.W, round(bottom)))
    mask.paste(255, (0, round(top), c.W, round(bottom)))
    if bottom < c.H:
        aw = c._awning()
        band.paste(aw, (0, round(bottom) - 1), aw)
        mask.paste(255, (0, round(bottom) - 1), aw)
    img.paste(band, (dx, 0), mask)

    a, b = c.ease_out(c.prog(t, 0.22, 0.3)), c.ease_out(c.prog(t, 0.38, 0.3))
    fade = 1 - c.prog(t, EXIT, 0.14)
    c.text(img, "LE MEDINOIS", c.W / 2 + dx, 868 + 60 * (1 - a), 130, alpha=a * fade)
    c.text(img, "Lits · Matelas · Meubles", c.W / 2 + dx, 988 + 40 * (1 - b), 64, alpha=b * fade)
    return img

def frame(t):
    img = c.motion_blur(draw, t, 0 < t < 0.36 or t > EXIT, samples=6, shutter=0.15)
    return c.finish(img, illustration=True)

if __name__ == "__main__":
    c.captures(sys.modules[__name__], 4, 1.50)
