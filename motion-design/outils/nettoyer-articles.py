# Nettoie trois detourages de christ-boutique/articles/ (sans risque si relance) :
#   robe rose : residus gris du fond d'origine le long du bord ;
#   ensemble vert, veste marron : la coupe nette de la photo est remplacee par un ourlet parallele au vrai.
# Usage : python3 nettoyer-articles.py dossier_articles [dossier_sortie]
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
src = sys.argv[1]; dst = sys.argv[2] if len(sys.argv) > 2 else src

p = 'femme-robe-rose.png'
a = np.array(Image.open(f'{src}/{p}').convert('RGBA')).astype(int)
m = Image.fromarray(np.pad(((a[..., 3] > 128) * 255).astype('uint8'), 20))  # marge : le bord de l'image compte comme un bord
coeur = np.array(m.filter(ImageFilter.MinFilter(25)))[20:-20, 20:-20] > 0
sat = a[..., :3].max(2) - a[..., :3].min(2)
garde = coeur | ((sat >= 85) & (a[..., 3] > 150))
g = Image.fromarray((garde * 255).astype('uint8')).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(3))
g = g.point(lambda v: max(0, min(255, int((v - 128) * 3.2 + 128))))  # bord lisse, sans escalier
a[..., 3] = np.minimum(a[..., 3], np.array(g))
Image.fromarray(a.astype('uint8')).save(f'{dst}/{p}')

def retirer(p, poly):
    im = Image.open(f'{src}/{p}').convert('RGBA'); k = 4
    q = Image.new('L', (im.width * k, im.height * k), 255)
    ImageDraw.Draw(q).polygon([(x * k, y * k) for x, y in poly], fill=0)
    b = np.array(im); b[..., 3] = np.minimum(b[..., 3], np.array(q.resize(im.size, Image.BOX)))
    Image.fromarray(b).save(f'{dst}/{p}')
retirer('homme-ensemble-vert.png', [(-2, 305), (78, 354), (71, 430), (-2, 430)])
retirer('homme-veste-marron.png', [(370, 962), (640, 822), (640, 970), (370, 970)])
