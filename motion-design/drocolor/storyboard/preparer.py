"""Découpe la façade et le logo depuis la capture du reel et efface le bouton lecture."""
from PIL import Image, ImageDraw
import numpy as np, cv2
im = Image.open('../reference/reel-san-pedro.png').convert('RGB')
logo = im.copy()
ImageDraw.Draw(logo).rectangle((195, 640, 445, 659), fill=logo.getpixel((160, 650)))  # texte « AGENCE SAN-PEDRO »
logo.crop((134, 652, 590, 738)).save('logo-enseigne.png')
a = np.array(im).astype(float)
yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]
d = np.hypot(xx - 360, yy - 824)
# le bouton est un voile sombre semi-transparent : on estime son opacité sur le mur rouge
dedans, dehors = a[870:878, 330:340, 0].mean(), a[895:903, 330:340, 0].mean()
alpha = 1 - dedans / dehors
disque = d <= 60.5
a[disque] = np.clip(a[disque] / (1 - alpha), 0, 255)
a = a.astype(np.uint8)
tri = np.zeros(a.shape[:2], np.uint8)
cv2.fillConvexPoly(tri, np.array([(343, 800), (385, 824), (343, 848)]), 255)
bord = ((np.abs(d - 60.5) <= 2) * 255).astype(np.uint8)
a = cv2.inpaint(a, cv2.dilate(tri, np.ones((5, 5), np.uint8)) | bord, 4, cv2.INPAINT_TELEA)
Image.fromarray(a).crop((68, 582, 638, 998)).save('facade.jpg', quality=92)
print(round(alpha, 2))
