"""Prépare les textures du brouillon dans ./travail : logo vectorisé, étiquettes des pots, mur, images filmées.
Télécharge les sources Pexels et Mixkit (voir sources.md)."""
import pathlib, subprocess, json, shutil
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
H = pathlib.Path(__file__).resolve().parent
T = H / 'travail'; T.mkdir(exist_ok=True)
def dl(url, f):
    if not f.exists(): subprocess.run(['curl', '-sSf', '-o', str(f), url], check=True)
dl('https://images.pexels.com/photos/33634506/pexels-photo-33634506.jpeg?w=1800', T / 'mur.jpg')
# vidéos Mixkit -> suites d'images (nom, id, début, durée, filtre)
for nom, i, ss, d, vf in [('poudre', 51814, 0, 3, 'scale=540:-2'), ('poudre2', 51816, 0, 3, 'scale=540:-2'),
                          ('encre', 47176, 2, 3.2, 'crop=405:720,scale=405:720')]:
    src = T / f'{nom}.mp4'; dl(f'https://assets.mixkit.co/videos/{i}/{i}-720.mp4', src)
    (T / nom).mkdir(exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(d), '-i', str(src), '-vf', vf + ',fps=24',
                    str(T / nom / '%04d.png')], check=True)
shutil.copy(H.parent / 'storyboard' / 'facade.jpg', T / 'facade.jpg')
# logo : contours lissés, unités = largeur 1
g = np.array(Image.open(H.parent / 'storyboard' / 'logo-enseigne.png').convert('L'))
g = cv2.resize(g, None, fx=8, fy=8, interpolation=cv2.INTER_CUBIC)
g = cv2.GaussianBlur(g, (0, 0), 3)
_, b = cv2.threshold(g, 140, 255, cv2.THRESH_BINARY)
cs, _ = cv2.findContours(b, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
h, w = b.shape
polys = [[[(p[0][0] - w / 2) / w, (h / 2 - p[0][1]) / w] for p in cv2.approxPolyDP(c, 2.0, True)]
         for c in cs if cv2.contourArea(c) > 600]
(T / 'logo.json').write_text(json.dumps(polys))
# étiquettes des pots
F = str(H.parent.parent / 'fonts' / 'Inter-Bold.otf')
mask = Image.fromarray(b).resize((700, int(700 * h / w)), Image.LANCZOS)
for nom, coul, txt in [('rouge', (210, 10, 17), 'BÂTIMENT'), ('bleu', (31, 111, 209), 'INTÉRIEUR'), ('vert', (26, 154, 76), 'EXTÉRIEUR')]:
    # l'étiquette fait le tour du pot : le motif est répété 2 fois
    face = Image.new('RGB', (900, 420), coul); d = ImageDraw.Draw(face)
    face.paste((255, 255, 255), (100, 70), mask)
    d.text((450, 290), txt, font=ImageFont.truetype(F, 70), fill='white', anchor='mm')
    for k, c in enumerate([(247, 209, 23), (240, 138, 0), (227, 52, 47), (194, 24, 122), (106, 63, 181), (16, 165, 184)]):
        d.rectangle((k * 150, 390, k * 150 + 150, 420), fill=c)
    e = Image.new('RGB', (1800, 420)); e.paste(face, (0, 0)); e.paste(face, (900, 0)); e.save(T / f'etiquette-{nom}.png')
print(len(polys), 'contours')
