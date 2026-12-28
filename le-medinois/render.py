"""Video motion design 9:16 pour Le Medinois.
Usage : python3 render.py photo_boutique.jpg sortie.mp4   (necessite Pillow, numpy, ffmpeg)
"""
import sys, subprocess, tempfile, wave, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

W, H, FPS, DUR = 1080, 1920, 30, 15.0
RED, DARK, ORANGE, WHITE = (158,16,42), (84,6,22), (255,122,48), (255,255,255)
BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

src = Image.open(sys.argv[1]).convert("RGB")
K = src.width / 2000  # zones exprimees sur une base 2000x1500

def crop(box, bright=1.08):
    im = src.crop(tuple(int(v*K) for v in box))
    im = ImageEnhance.Brightness(im).enhance(bright)
    im = ImageEnhance.Color(im).enhance(1.15)
    return ImageEnhance.Contrast(im).enhance(1.08)

# Zones choisies pour exclure les passants de la route
FACADE = crop((0,180,1980,950))
MATELAS = crop((0,1095,850,1340))

def font(s): return ImageFont.truetype(BOLD, s)
def clamp(x): return max(0.0, min(1.0, x))
def out(x): return 1-(1-clamp(x))**3
def back(x):
    x = clamp(x)-1
    return 1 + 2.7*x**3 + 1.7*x**2

def text(img, s, y, size, color=WHITE, dx=0, scale=1.0, alpha=1.0, maxw=980):
    if alpha <= 0 or scale <= 0: return
    f = font(size)
    l,t,r,b = f.getbbox(s)
    if r-l > maxw:
        f = font(int(size*maxw/(r-l))); l,t,r,b = f.getbbox(s)
    layer = Image.new("RGBA", (r-l+20, b-t+20))
    ImageDraw.Draw(layer).text((10-l,10-t), s, font=f, fill=color+(int(255*clamp(alpha)),))
    if scale != 1.0:
        layer = layer.resize((max(1,int(layer.width*scale)), max(1,int(layer.height*scale))), Image.LANCZOS)
    img.paste(layer, (int((W-layer.width)/2+dx), int(y-layer.height/2)), layer)

def background(t, color=RED):
    img = Image.new("RGB", (W,H), color)
    d = ImageDraw.Draw(img, "RGBA")
    off = (t*90) % 240
    for i in range(-10, 14):
        x = i*240+off
        d.polygon([(x,0),(x+90,0),(x-710,H),(x-800,H)], fill=(255,255,255,10))
    return img

def cover(im, w, h, zoom):
    s = max(w/im.width, h/im.height)*zoom
    im = im.resize((int(im.width*s)+1, int(im.height*s)+1), Image.LANCZOS)
    x, y = (im.width-w)//2, (im.height-h)//2
    return im.crop((x,y,x+w,y+h))

def card(img, im, box, zoom, radius=44):
    x,y,w,h = box
    pic = cover(im,w,h,zoom).filter(ImageFilter.UnsharpMask(2,80,2))
    m = Image.new("L",(w,h),0)
    ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1), radius, fill=255)
    ImageDraw.Draw(img).rounded_rectangle((x-12,y-12,x+w+12,y+h+12), radius+10, fill=WHITE)
    img.paste(pic,(x,y),m)

def awning(img, p):
    """Store orange qui descend, repris de la devanture."""
    y = int(-260 + 420*out(p))
    d = ImageDraw.Draw(img)
    d.rectangle((0,y-400,W,y), fill=ORANGE)
    for i in range(6):
        d.pieslice((i*180,y-90,(i+1)*180,y+90), 0, 180, fill=ORANGE)

def intro(t):
    img = background(t)
    awning(img, t/0.6)
    text(img,"LE",700,170, scale=back((t-.3)/.45))
    text(img,"MÉDINOIS",910,220, scale=back((t-.5)/.45))
    w = int(700*out((t-1.0)/.5))
    if w: ImageDraw.Draw(img).rectangle((540-w//2,1055,540+w//2,1071), fill=ORANGE)
    text(img,"Équipez votre maison",1180+60*(1-out((t-1.3)/.5)),72, alpha=(t-1.3)/.4)
    return img

def facade(t):
    img = background(t, DARK)
    text(img,"NOTRE BOUTIQUE",340,96, dx=-900*(1-out(t/.4)))
    text(img,"vous attend",460,80, ORANGE, dx=900*(1-out((t-.2)/.4)))
    card(img, FACADE, (40,int(760+900*(1-out(t/.6))),1000,390), 1.0+0.02*t/3)
    text(img,"LE MÉDINOIS",1580,90, alpha=(t-.8)/.4)
    return img

def matelas(t):
    img = background(t)
    card(img, MATELAS, (int(60+1100*(1-out(t/.35))),600,960,580), 1.0+0.04*t/2.6)
    text(img,"MATELAS",1400,130, scale=back((t-.2)/.35))
    text(img,"chez Le Médinois",1540,56, ORANGE, alpha=(t-.45)/.3)
    return img

def rayons(t):
    img = background(t, DARK)
    for i,(mot,y) in enumerate([("LITS",620),("MATELAS",920),("MEUBLES",1220)]):
        text(img,mot,y,170, dx=(-1)**i*1100*(1-out((t-i*.35)/.4)))
    text(img,"pour toute la maison",1450,66, ORANGE, alpha=(t-1.2)/.4)
    return img

def cta(t):
    img = background(t)
    awning(img, t/.5)
    text(img,"PASSEZ NOUS VOIR",560,100, scale=back((t-.2)/.4))
    text(img,"ou appelez le",700,64, ORANGE, alpha=(t-.6)/.3)
    p = back((t-.9)/.45)
    if p > 0:
        w,h = int(960*p), int(230*p)
        pulse = 1+0.025*np.sin(t*6) if t>1.5 else 1
        ImageDraw.Draw(img).rounded_rectangle((540-w//2,920-h//2,540+w//2,920+h//2), h//2, fill=WHITE)
        text(img,"05 07 69 88 44",920,112, RED, scale=p*pulse, maxw=840)
    text(img,"LE MÉDINOIS",1400,130, alpha=(t-1.4)/.4)
    text(img,"Équipez votre maison",1520,58, alpha=(t-1.7)/.4)
    return img

SCENES = [(0,3.0,intro),(3.0,5.8,facade),(5.8,8.4,matelas),(8.4,11.4,rayons),(11.4,DUR,cta)]

def frame(t):
    for k,(a,b,fn) in enumerate(SCENES):
        if a <= t < b:
            img = fn(t-a)
            q = (t-a)/0.25
            if k and q < 1:  # transition : balayage orange
                d = ImageDraw.Draw(img); x = int(out(q)*(W+200))
                d.polygon([(x,0),(W+200,0),(W+200,H),(x-200,H)], fill=ORANGE)
            return img
    return SCENES[-1][2](DUR-SCENES[-1][0])

def music(path, sr=44100):
    """Rythme original synthetise (aucun droit d'auteur tiers)."""
    a = np.zeros(int(DUR*sr)); rng = np.random.default_rng(1); beat = 60/110
    def add(t, sig):
        i = int(t*sr); n = min(len(sig), len(a)-i)
        if n > 0: a[i:i+n] += sig[:n]
    def tone(f, d, decay, amp):
        x = np.arange(int(d*sr))/sr
        return amp*np.sin(2*np.pi*f*x)*np.exp(-x*decay)*np.minimum(1,x*300)
    bass = [110,110,146.8,130.8]; lead = [440,554.4,659.3,554.4,587.3,740,659.3,554.4]
    for n in range(int(DUR/beat)+1):
        t = n*beat
        add(t, tone(60,.25,18,.8))
        for off in (.5,.75):
            x = np.arange(int(.05*sr))/sr
            add(t+off*beat, .09*np.diff(rng.standard_normal(len(x)+1))*np.exp(-x*90))
        add(t+.5*beat, tone(bass[(n//4)%4], .3, 7, .35))
        add(t, tone(lead[n%8], .35, 9, .16)); add(t+.75*beat, tone(lead[(n+3)%8], .25, 11, .11))
    a *= np.minimum(1, (DUR-np.arange(len(a))/sr)/1.0)
    a = (a/np.abs(a).max()*0.8*32767).astype(np.int16)
    with wave.open(path,"wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes(a.tobytes())

wav = os.path.join(tempfile.mkdtemp(), "m.wav"); music(wav)
p = subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24",
    "-s",f"{W}x{H}","-r",str(FPS),"-i","-","-i",wav,"-c:v","libx264","-preset","slow","-crf","24",
    "-pix_fmt","yuv420p","-c:a","aac","-b:a","96k","-movflags","+faststart","-shortest",sys.argv[2]],
    stdin=subprocess.PIPE)
for i in range(int(DUR*FPS)):
    p.stdin.write(frame(i/FPS).tobytes())
p.stdin.close()
assert p.wait() == 0
