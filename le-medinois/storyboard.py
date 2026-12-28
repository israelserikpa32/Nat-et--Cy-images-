"""Planches du storyboard V2. Usage : python3 storyboard.py photo_boutique.jpg dossier_sortie"""
import sys, textwrap
from PIL import Image, ImageDraw, ImageFont

CREAM, INK, RED, WOOD, ORANGE, WHITE = (253,240,227), (40,30,28), (148,16,40), (150,104,70), (240,120,48), (255,255,255)
def F(s, b=True):
    n = "Bold" if b else "Regular"
    return ImageFont.truetype(f"/usr/share/fonts/truetype/liberation/LiberationSans-{n}.ttf", s)

def meuble(d, kind, cx, cy, s):
    def r(x0,y0,x1,y1,c=WOOD,rad=8): d.rounded_rectangle((cx+x0*s,cy+y0*s,cx+x1*s,cy+y1*s), rad*s, fill=c)
    if kind=="lit":
        r(-100,-60,-80,50); r(80,-10,100,50); r(-80,0,80,35,RED); r(-75,-20,-30,2,WHITE); r(-80,-5,80,8,(225,205,190))
    elif kind=="matelas":
        for k,c in enumerate([RED,ORANGE,(70,120,150)]): r(-95,-45+k*32,95,-17+k*32,c,10)
    elif kind=="salon":
        r(-95,-50,95,20,ORANGE,20); r(-110,-10,-75,45,ORANGE,14); r(75,-10,110,45,ORANGE,14); r(-75,5,75,40,(225,150,60))
        r(-90,45,-80,65,INK,2); r(80,45,90,65,INK,2)
    elif kind=="armoire":
        r(-60,-100,60,80); r(-2,-92,2,72,INK,1); r(-18,-15,-10,10,WHITE,3); r(10,-15,18,10,WHITE,3)
        r(-55,80,-45,95,INK,2); r(45,80,55,95,INK,2)
    elif kind=="table":
        r(-100,-20,100,0); r(-85,0,-72,70,INK,2); r(72,0,85,70,INK,2)
    else:  # chaise
        r(-35,-80,35,0,RED,16); r(-40,0,40,18); r(-35,18,-27,75,INK,2); r(27,18,35,75,INK,2)

def center(d, s, y, size, color=RED, b=True, W=360):
    f=F(size,b); d.text(((W-d.textlength(s,font=f))/2, y), s, font=f, fill=color)

def screen(bg=CREAM):
    im=Image.new("RGB",(360,640),bg); return im, ImageDraw.Draw(im)
def awning(d, y):
    d.rectangle((0,y,360,y+10),fill=ORANGE)
    for i in range(6): d.pieslice((i*60,y-8,(i+1)*60,y+28),0,180,fill=ORANGE)
def header(d):
    """Bandeau repris de l'enseigne : rouge, lettres blanches, store orange."""
    d.rectangle((0,0,360,135),fill=RED)
    center(d,"LE MEDINOIS",45,42,WHITE); center(d,"Meublez votre maison",100,19,WHITE,False)
    awning(d,135)

ITEMS=["lit","matelas","salon","armoire","table","chaise"]
def grid(d, rows, shift=0, scale=.38):
    for j,y in enumerate(rows):
        for i in range(-1,5):
            meuble(d, ITEMS[(i+j*2)%6], 60+i*120+(shift if j%2 else -shift), y, scale)

src=Image.open(sys.argv[1]).convert("RGB"); K=src.width/2000
facade=src.crop(tuple(int(v*K) for v in (0,180,1980,950)))

def p1():
    im,d=screen(); header(d); meuble(d,"lit",180,370,1.35); return im
def p2():
    im,d=screen(); header(d); meuble(d,"matelas",20,370,1.2); meuble(d,"salon",280,370,1.2)
    d.line((250,520,110,520),fill=INK,width=4); d.polygon([(100,520),(125,508),(125,532)],fill=INK); return im
def p3():
    im,d=screen()
    for j in range(5):
        for i in range(3):
            if (i+j)%4!=3: meuble(d,ITEMS[(i+j*2)%6],70+i*110,85+j*118,.4)
    return im
def p4():
    im,d=screen(); grid(d,[70,180,460,570],30)
    d.rectangle((0,255,360,385),fill=RED); center(d,"LE MEDINOIS",272,34,WHITE); center(d,"Lits · Matelas · Meubles",325,24,WHITE); awning(d,385); return im
def video(label, sub, photo=None):
    im,d=screen((70,60,58))
    if photo:
        p=photo.resize((360,int(photo.height*360/photo.width))); im.paste(p,(0,(640-p.height)//2))
    else: meuble(d,"salon",180,320,1.1)
    d.polygon([(160,455),(160,515),(210,485)],fill=WHITE)
    center(d,label,70,30,WHITE); center(d,sub,540,22,WHITE); return im
def p7():
    im,d=screen(); header(d); center(d,"Appelez ou écrivez",225,28,INK); center(d,"sur WhatsApp",262,28,INK)
    d.rounded_rectangle((25,320,335,400),40,fill=RED); center(d,"05 07 69 88 44",340,34,WHITE)
    center(d,"Quartier Lac, San-Pédro",440,19,WOOD,False); meuble(d,"chaise",180,540,.7); return im

PLANS=[
 ("1. Accroche","0 à 1,5 s",p1(),["Bandeau de l'enseigne en haut : rouge, blanc, store orange. Fond crème dessous.","Un lit apparaît au centre, immobile un court instant.","Il faut : photo d'un lit."]),
 ("2. Défilé produits","1,5 à 3,5 s",p2(),["Un produit chasse l'autre vers la gauche, sur le rythme : matelas, salon, armoire, table.","0,5 s par produit.","Il faut : 4 photos."]),
 ("3. Mosaïque","3,5 à 5 s",p3(),["Le dernier produit rétrécit, puis une grille de 15 meubles apparaît un par un.","Le bandeau disparaît.","La mélodie entre ici."]),
 ("4. Catalogue en mouvement","5 à 7,5 s",p4(),["Les rangées glissent en sens opposés.","Au centre, l'enseigne : LE MEDINOIS, Lits · Matelas · Meubles.","Il faut : 12 à 15 photos en tout."]),
 ("5. Vidéo : la boutique","7,5 à 10 s",video("VIDÉO 1","La façade",facade),["Ton clip réel, plein écran.","Avance lente vers l'entrée.","Preuve que le magasin existe."]),
 ("6. Vidéo : à l'intérieur","10 à 12,5 s",video("VIDÉO 2","Salle d'exposition"),["Glissé latéral sur les meubles, ou vendeur qui accueille un client.","Avec accord des personnes filmées."]),
 ("7. Appel à l'action","12,5 à 16 s",p7(),["Retour du bandeau de l'enseigne. Numéro WhatsApp en gros.","Le numéro arrive et pulse une fois.","Quartier et ville dessous.","La musique finit net."]),
]
def planche(plans, path):
    out=Image.new("RGB",(1080,len(plans)*670+30),WHITE); d=ImageDraw.Draw(out)
    for n,(titre,temps,im,lignes) in enumerate(plans):
        y=30+n*670; out.paste(im,(30,y)); d.rectangle((30,y,390,y+640),outline=INK,width=2)
        d.text((420,y+20),titre,font=F(42),fill=RED); d.text((420,y+80),temps,font=F(34),fill=INK)
        yy=y+160
        for l in lignes:
            for w in textwrap.wrap(l,31):
                d.text((420,yy),w,font=F(34,False),fill=INK); yy+=46
            yy+=22
    out.save(path,quality=88)
planche(PLANS[:4], sys.argv[2]+"/storyboard-1.jpg"); planche(PLANS[4:], sys.argv[2]+"/storyboard-2.jpg")
