"""Scene 6, appel a l'action (11 a 15 s). Usage : python3 scene6.py  (exporte les captures)
Raccord : part du fond creme avec le bandeau rouge sans texte (fin de la scene 5)."""
import math, sys
from functools import lru_cache
import common as c

START, END = 11.0, 15.0
LEAD = 0.2                        # entrees avancees : pas d'ecran vide au raccord
NUMBER_Y, PULSE = 940, 1.7        # la pulsation unique du numero

@lru_cache(maxsize=None)
def pill():
    spr = c.Image.new("RGBA", (1000, 260), c.RED + (0,))
    c.ImageDraw.Draw(spr).rounded_rectangle((20, 20, 979, 239), 110, fill=c.RED + (255,))
    rgb = spr.convert("RGB")
    c.text(rgb, "05 07 69 88 44", 500, 130, 118, maxw=860)
    rgb.putalpha(spr.getchannel("A"))
    return rgb

@lru_cache(maxsize=64)
def sofa(zoom):
    return c.card(c.cover(c.photo("canape.jpg"), 900, 470, zoom, fx=0.3, fy=0.68), border=12, radius=36)

def draw(t):
    t += LEAD
    img = c.Image.new("RGB", (c.W, c.H), c.CREAM)
    c.header(img, title_p=c.prog(t, -0.15, 0.35), sub_p=c.prog(t, 0.0, 0.3))
    for i, line in enumerate(("Appelez ou écrivez", "sur WhatsApp")):
        p = c.ease_out(c.prog(t, 0.15 + 0.12 * i, 0.35))
        c.text(img, line, c.W / 2 + (1 - p) * 500, 658 + 92 * i, 76, color=c.INK, alpha=p)
    pulse = 1 + 0.08 * math.sin(math.pi * c.prog(t, PULSE, 0.4))
    c.place(img, pill(), c.W / 2, NUMBER_Y, c.back_out(c.prog(t, 0.35, 0.4)) * pulse)
    p = c.ease_out(c.prog(t, 0.65, 0.35))
    c.text(img, "Quartier Lac, San-Pédro", c.W / 2, 1110 + 40 * (1 - p), 54, color=c.WOOD, alpha=p)
    q = c.ease_out(c.prog(t, 0.05, 0.5))
    zoom = round(1.0 + 0.08 * c.prog(t, 0.0, END - START + LEAD), 3)     # vit jusqu'a la fin
    c.place(img, sofa(zoom), c.W / 2, 1430 + 700 * (1 - q), c.lerp(1.0, 1.03, c.prog(t, 0.7, 3.3)))
    return img

def frame(t):
    img = c.motion_blur(draw, t, 0 < t < 0.75, samples=8, shutter=0.15)
    return c.finish(img, illustration=True)

if __name__ == "__main__":
    c.captures(sys.modules[__name__], 6, 2.50)
