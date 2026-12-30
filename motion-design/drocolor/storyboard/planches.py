"""Scénario en images Drocolor San-Pédro : génère planche-1.png et planche-2.png (python3 planches.py)."""
import base64, pathlib, random, subprocess
H = pathlib.Path(__file__).resolve().parent
F = H.parent.parent / 'fonts'
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
FAC = 'data:image/jpeg;base64,' + b64(H / 'facade.jpg')
LOG = 'data:image/png;base64,' + b64(H / 'logo-enseigne.png')
R, RD, Y, K, W = '#d20a11', '#8e0509', '#ffe600', '#101014', '#fff'
NUA = ['#f7d117', '#f08a00', '#e3342f', '#c2187a', '#6a3fb5', '#1f6fd1', '#10a5b8', '#1a9c4a', '#8cc63f', '#8a6a4a']
random.seed(7)

def t(x, y, s, size, fill=W, anchor='middle', extra=''):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-family="Inter" font-weight="800" {extra}>{s}</text>'
def rect(x, y, w, h, fill, rx=0, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" {extra}/>'
def speed(x, y, n=5, c=W):
    return ''.join(rect(x + random.randint(-20, 20), y + i * 16, random.randint(40, 90), 4, c, 2, 'opacity=".55"') for i in range(n))
def pot(x, y, c, label, rot=0, s=1.0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            f'<path d="M-52 -55 Q0 -125 52 -55" fill="none" stroke="#c9ccd1" stroke-width="5"/>'
            f'{rect(-56,-58,112,130,"#f4f4f4",8)}{rect(-56,-30,112,74,c)}{rect(-62,-66,124,14,"#c9ccd1",6)}'
            f'{t(0,6,"drocolor",22)}{t(0,30,label,13)}</g>')
def pin(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><ellipse cy="2" rx="22" ry="7" fill="#000" opacity=".35"/>'
            f'<path d="M0 0 C-12 -26 -34 -38 -34 -62 A34 34 0 1 1 34 -62 C34 -38 12 -26 0 0Z" fill="{R}" stroke="{W}" stroke-width="4"/>'
            f'<circle cy="-62" r="13" fill="{W}"/></g>')
def logo(x, y, w):
    h = w * 86 / 456
    return f'{rect(x-8,y-8,w+16,h+16,"#050505",10)}<image href="{LOG}" x="{x}" y="{y}" width="{w}" height="{h}"/>'

def s1():
    g = rect(0,0,360,640,'#77736d')
    g += ''.join(f'<ellipse cx="{random.randint(0,360)}" cy="{random.randint(0,640)}" rx="{random.randint(15,70)}" ry="{random.randint(10,50)}" fill="#3f3a34" opacity=".22"/>' for _ in range(22))
    for d in ['M40 0 L80 120 L60 190 L120 300 L105 360','M320 330 L260 430 L290 500 L230 640','M80 120 L150 150']:
        g += f'<path d="{d}" fill="none" stroke="#26221e" stroke-width="4"/>'
    g += '<path d="M200 470 q30 -30 60 0 q20 40 -30 60 q-50 0 -30 -60" fill="#b9b2a6"/>'
    return g + t(180,230,'VOS MURS',54) + t(180,285,'SONT',40) + t(180,372,'FATIGUÉS ?',58,R,extra=f'stroke="{W}" stroke-width="10" paint-order="stroke"')

def s2():
    g = rect(0,0,360,640,'#77736d')
    g += f'<path d="M0 0 H360 V330 Q330 370 310 335 Q290 420 262 345 Q220 362 190 340 Q165 450 135 345 Q100 365 75 338 Q50 400 30 345 L0 355Z" fill="{R}"/>'
    g += f'<g transform="translate(200 395) rotate(-8)">{rect(-150,-38,300,70,Y,34)}{rect(-150,-38,300,14,"#c9b500",7)}<path d="M150 -3 h22 v70 h-150 v60" fill="none" stroke="#c9ccd1" stroke-width="12"/>{rect(2,125,40,95,K,14)}</g>'
    return g + t(180,170,'ON CHANGE',48) + t(180,252,'TOUT !',82,Y) + speed(20,470)

def s3():
    g = rect(0,0,360,640,R)
    for i in range(14):
        g += f'<path d="M180 300 L{180+600*__import__("math").cos(i*0.449):.0f} {300+600*__import__("math").sin(i*0.449):.0f} L{180+600*__import__("math").cos(i*0.449+0.2):.0f} {300+600*__import__("math").sin(i*0.449+0.2):.0f}Z" fill="{RD}" opacity=".35"/>'
    g += logo(30,220,300) + pin(180,440,1.0)
    return g + t(180,520,'SAN-PÉDRO',56,Y,extra='font-style="italic"')

def s4():
    g = rect(0,0,360,640,K) + rect(0,500,360,140,'#1d1d24')
    g += t(180,130,'PEINTURES',52,Y)
    g += pot(78,370,'#1f6fd1','intérieur',-14) + pot(282,362,'#1a9c4a','extérieur',13) + pot(180,430,R,'bâtiment',0,1.35)
    return g + speed(10,200,4) + speed(270,190,4)

def s5():
    g = ''
    cols = ['#c9743a','#e9dcc3','#2f5d62']
    for i,c in enumerate(cols):
        g += rect(i*120,0,120,640,c)
        g += ''.join(f'<circle cx="{i*120+random.randint(4,116)}" cy="{random.randint(0,640)}" r="{random.randint(2,6)}" fill="#000" opacity=".16"/>' for _ in range(160))
    g += f'<path d="M0 640 L0 520 Q120 430 200 500 T360 460 L360 640Z" fill="{R}"/>'
    g += rect(0,250,360,110,K,0,'transform="rotate(-5 180 305)"')
    return g + t(180,322,'REVÊTEMENTS',42,W,extra='transform="rotate(-5 180 305)"') + t(180,575,'DU RELIEF, DU STYLE',24)

def s6():
    g = rect(0,0,360,640,Y)
    # rouleau, pinceau, bac, spatule
    g += f'<g transform="translate(95 330) rotate(-25)">{rect(-65,-60,130,52,R,24)}<path d="M65 -34 h16 v55 h-81 v35" fill="none" stroke="{K}" stroke-width="9"/>{rect(-14,56,28,100,K,12)}</g>'
    g += f'<g transform="translate(265 300) rotate(22)">{rect(-16,-10,32,130,"#a86b32",14)}{rect(-38,-50,76,48,"#c9ccd1",4)}<path d="M-38 -50 L-34 -120 Q0 -135 34 -120 L38 -50Z" fill="{K}"/></g>'
    g += f'<path d="M110 480 H310 L285 570 H135Z" fill="{K}"/><path d="M126 495 H294 L284 530 H136Z" fill="{R}"/>'
    g += t(180,125,'MATÉRIELS',50,K) + t(180,175,'&amp; OUTILLAGES',30,R)
    return g + speed(20,200,3,K) + speed(250,190,3,K)

def s7():
    g = rect(0,0,360,640,K)
    for i,c in enumerate(NUA):
        g += f'<g transform="rotate({-72+i*16} 180 640)">{rect(150,250,60,370,c,12)}{rect(158,262,44,8,W,4,"opacity=\".5\"")}</g>'
    g += f'<circle cx="180" cy="640" r="34" fill="{W}"/><circle cx="180" cy="625" r="8" fill="{K}"/>'
    return g + t(180,95,'VOUS HÉSITEZ ?',34) + t(180,155,'ON VOUS',40) + t(180,215,'CONSEILLE',52,Y)

def s8():
    g = rect(0,0,360,640,'#12234a')
    g += '<g transform="rotate(32 180 380)">'
    for x in range(-200,560,95):
        for y in range(-100,900,80):
            g += rect(x+8,y+8,random.randint(55,75),random.randint(40,60),'#1e3a75',5)
    g += rect(150,-200,62,1100,'#3b4f80') + t(188,560,'Rue de la République',17,W,extra='transform="rotate(-90 188 560)"') + '</g>'
    g += f'<path d="M20 640 C70 560 190 590 175 470 S150 400 196 372" fill="none" stroke="{Y}" stroke-width="10" stroke-dasharray="18 12" stroke-linecap="round"/>'
    g += rect(14,250,128,64,W,10) + t(78,276,'Centre National',13,K) + t(78,292,'de Transfusion',13,K) + t(78,308,'Sanguine',13,K)
    g += pin(218,372,1.15)
    return g + rect(18,60,324,120,K,16) + t(180,108,'EN FACE DU',30) + t(180,156,'CNTS',52,Y)

def s9():
    g = rect(0,0,360,640,R)
    g += f'<g transform="rotate(-3 180 340)">{rect(8,208,344,260,W,16)}<image href="{FAC}" x="16" y="216" width="328" height="244" preserveAspectRatio="xMidYMid slice"/></g>'
    # bouton lecture effacé de la capture
    return g + t(180,135,'C\'EST ICI !',64,Y,extra='font-style="italic"') + pin(300,215,.8) + t(180,540,'Rue de la République',26) + t(180,575,'San-Pédro',22)

def s10():
    g = rect(0,0,360,640,R) + rect(0,585,360,55,K)
    for i,c in enumerate(NUA): g += rect(i*36,573,36,12,c)
    g += logo(40,52,280) + t(180,160,'SAN-PÉDRO',34,Y) + t(180,215,'PASSEZ NOUS VOIR !',29)
    for i,n in enumerate(['07 10 668 844','07 08 252 300']):
        g += rect(28,240+i*76,304,62,W,31) + t(180,282+i*76,n,33,R)
    g += t(180,425,'Lun–Ven : 08h–17h',21) + t(180,455,'Samedi : 08h–12h',21)
    g += t(180,510,'Vos produits préférés,',22,Y) + t(180,540,'près de chez vous !',22,Y)
    return g + t(180,620,'En face du CNTS, rue de la République',14)

SHOTS = [
 (s1,'0,0–2,5 s','Vos murs sont fatigués ?','Zoom brutal, fissures qui courent, tremblement','Impact lourd + craquement'),
 (s2,'2,5–5 s','On change tout !','Rouleau qui balaie, la peinture coule','Whoosh + splash'),
 (s3,'5–7,5 s','Drocolor, à San-Pédro !','Logo qui claque, rayons qui tournent','Boom + pop'),
 (s4,'7,5–10 s','Des peintures…','Les pots tombent en rebondissant','3 pops sur le rythme'),
 (s5,'10–12,5 s','…des revêtements…','3 bandes de textures qui glissent','Swipe'),
 (s6,'12,5–15 s','…et tout le matériel !','Outils qui tourbillonnent puis se posent','Cliquetis + pop'),
 (s7,'15–18 s','La couleur vous fait hésiter ? On vous conseille.','Nuancier qui s\'ouvre en éventail','Cartes en rafale + tintement'),
 (s8,'18–22,5 s','Rue de la République, en face du Centre de Transfusion Sanguine.','Vue de dessus, itinéraire qui se trace, épingle qui tombe','Montée + impact'),
 (s9,'22,5–25 s','C\'est ici !','La photo claque comme un polaroïd','Déclic photo'),
 (s10,'25–30 s','Passez nous voir ! Vos produits préférés, près de chez vous.','Numéros qui entrent un par un, logo qui pulse','2 pops + impact final'),
]
FONTS = ''.join(f"@font-face{{font-family:Inter;font-weight:800;src:url(data:font/otf;base64,{b64(F/'Inter-Bold.otf')})}}" for _ in [0])

def card(i, sh):
    f, tc, vo, mv, sfx = sh
    return (f'<div class="c"><div class="h"><b>PLAN {i}</b><span>{tc}</span></div>'
            f'<svg viewBox="0 0 360 640" width="360" height="640">{f()}</svg>'
            f'<p class="v">« {vo} »</p><p><b>Mouvement :</b> {mv}</p><p><b>Son :</b> {sfx}</p></div>')

cards = [card(i+1, s) for i, s in enumerate(SHOTS)]
for n, (a, b, cols) in enumerate([(0,6,3),(6,10,2)], 1):
    html = (f'<meta charset="utf-8"><style>{FONTS}body{{margin:0;padding:24px;background:#fff;font-family:Inter,sans-serif;width:{cols*384}px}}'
            f'h1{{font-size:28px;margin:0 0 16px}}.g{{display:grid;grid-template-columns:repeat({cols},360px);gap:24px}}svg{{display:block;border-radius:14px}}'
            '.h{display:flex;justify-content:space-between;font-size:20px;margin-bottom:6px}p{margin:6px 0;font-size:16px;line-height:1.3}.v{font-size:19px;color:#d20a11;font-weight:800}</style>'
            f'<h1>Drocolor San-Pédro — scénario {n}/2 (30 s, 9:16)</h1><div class="g">{"".join(cards[a:b])}</div>')
    (H / f'planche-{n}.html').write_text(html)
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();for(const n of [1,2]){const p=await b.newPage({viewport:{width:n==1?1200:816,height:600},deviceScaleFactor:1.5});
await p.goto('file://'+process.argv[1]+'/planche-'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.argv[1]+'/planche-'+n+'.png',fullPage:true});}await b.close();})();"""
subprocess.run(['node', '-e', js, str(H)], check=True)
for n in (1, 2): (H / f'planche-{n}.html').unlink()
