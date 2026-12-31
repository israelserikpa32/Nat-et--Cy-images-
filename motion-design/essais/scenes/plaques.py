"""Compose chaque image : décor, lumière, personnage, poussière. usage : python3 plaques.py <travail> <debut> <fin> [pas] [dossier]"""
import numpy as np,cv2,sys,json,os,functools
from multiprocessing import Pool
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');import anim
cv2.setNumThreads(1);N=sys.argv[1];C=json.load(open(N+'/carte.json'));TAU=C['tau'];W,H=1080,1920;OUT=N+'/'+(sys.argv[5]if len(sys.argv)>5 else 'p');os.makedirs(OUT,exist_ok=True)
Y,X=np.mgrid[0:H,0:W].astype(np.float32);flou=lambda a,s:cv2.GaussianBlur(a,(0,0),s);TABLE=flou((Y>1729).astype(np.float32),1.5)
def grand(a,s):q=cv2.resize(a,None,fx=1/s,fy=1/s,interpolation=cv2.INTER_AREA);return cv2.resize(flou(q,2.5),(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR)
def fract(seed):
    r=np.random.default_rng(seed);o=np.zeros((H,W),np.float32)
    for n,a in((5,.5),(12,.27),(30,.15),(80,.08)):o+=a*cv2.resize(r.random((n*2,n),dtype=np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    return o
BR=[fract(i)for i in range(3)]
F=dict(FORET=145,DESERT=372,PLAGE=539,MAISON=671)
DEC=dict(foret=(133,np.array([1.06,.95,.93],np.float32),(.93,.95,.86),.35),desert=(360,1.08,(1.04,.92,.78),.3),plage=(527,1.,(1.04,1.04,1.02),.12))
rush=lambda i:cv2.imread(f'{N}/f/{round(TAU[i]*30):05d}.jpg').astype(np.float32)/255
def alpha(i):
    a=cv2.imread(f'{N}/a/{round(TAU[i]*30):05d}.png',0);a=np.zeros((H,W),np.float32)if a is None else cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255
    m=np.clip((a-.12)/.6,0,1);k=cv2.resize(cv2.morphologyEx(cv2.resize(np.maximum(m,TABLE),(270,480),interpolation=cv2.INTER_AREA),cv2.MORPH_CLOSE,np.ones((11,11),np.uint8)),(W,H))
    bas=np.clip((Y-1300)/160,0,1);m=np.maximum(m,bas*np.where((k>.9)&(a>.1),k,0));return flou(np.maximum(m,TABLE),1.1)[...,None]
def decor(nom,i,f,a):
    d0,g,sub,ray=DEC[nom];n=max(1,i-d0+1);b=cv2.imread(f'{N}/d/{nom}/{n:04d}.jpg').astype(np.float32)/255;h,w=b.shape[:2]
    z={'foret':1.2,'desert':1.0,'plage':1.0}[nom]*(1.03+.05*n/240);s=H/h*z;bw,bh=W/s,H/s;cx=w*.5+np.sin(n/50)*6;x0=np.clip(cx-bw/2,0,w-bw);y0=(h-bh)*{'foret':.97,'desert':.3,'plage':.3}[nom]
    b=cv2.warpAffine(b,np.float32([[s,0,-x0*s],[0,s,-y0*s]]),(W,H),flags=cv2.INTER_CUBIC);b=np.clip(flou(b,{'foret':2.2,'desert':2.6,'plage':2.6}[nom])*g,0,1)
    if nom=='desert':                                       # air chaud qui tremble au loin
        dx=(np.sin(Y/13+n*.5)*1.6+np.sin(Y/29-n*.33)*1.8)*np.exp(-((Y-820)/330)**2);b=cv2.remap(b,X+dx.astype(np.float32),Y,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    l=f.mean(2,keepdims=True);f=(l+(f-l)*.93)*np.array(sub[::-1],np.float32);gb=grand(b,12)
    bord=np.clip(grand(1-a[...,0],7)[...,None]*a,0,1)*(Y<1700)[...,None];f=1-(1-f)*(1-gb*bord*.5);im=b*(1-a)+f*a
    im=1-(1-im)*(1-np.clip(gb-.45,0,1)*ray);return particules(np.clip(im,0,1),nom,n)
def points(L,x,y,r,c):
    for a,b,q,k in zip(x,y,r,c):cv2.circle(L,(int(a*8),int(b*8)),int(q*8),tuple(float(v)for v in k),-1,cv2.LINE_AA,3)
def particules(im,nom,n):
    r=np.random.default_rng(7);L=np.zeros((H//2,W//2,3),np.float32);t=n/30
    if nom=='foret':                                        # pollen dans la lumière
        m=46;x=(r.random(m)*W+np.sin(t*r.uniform(.4,1.2,m)+r.random(m)*6)*60+t*18)%W;y=(r.random(m)*1500-t*r.uniform(8,34,m))%1500;o=.35+.35*np.sin(t*2.5+r.random(m)*6)
        points(L,x/2,y/2,r.uniform(.8,2.6,m),np.array([.55,.95,1.])*o[:,None]);L=flou(L,1.4)
    elif nom=='desert':                                     # sable porté par le vent
        m=170;v=r.uniform(900,2100,m);x=(r.random(m)*1500+t*v)%1500-200;y=300+r.random(m)**.6*1600+np.sin(t*3+r.random(m)*6)*18
        for a,b,q,o in zip(x/2,y/2,v,r.uniform(.12,.5,m)):cv2.line(L,(int(a),int(b)),(int(a-q*.014),int(b+q*.0012)),(.42*o,.68*o,1.*o),1,cv2.LINE_AA)
        L=flou(L,.8)
    else:                                                   # embruns
        m=30;x=(r.random(m)*W+t*r.uniform(20,70,m))%W;y=(r.random(m)*1500+t*r.uniform(-25,10,m))%1500;points(L,x/2,y/2,r.uniform(.7,2.,m),np.ones((m,3))*r.uniform(.15,.45,m)[:,None]);L=flou(L,1.6)
    return 1-(1-im)*(1-np.clip(cv2.resize(L,(W,H)),0,1))
def fondu(champ,seuil,larg):return np.clip((seuil-champ)/larg,0,1)
def scene(i):
    f=rush(i);ph=[(k,F[k])for k in F];D=12
    if i<F['FORET']-6 or i>F['MAISON']+8:return f
    a=alpha(i);tr=lambda k,n:np.clip((i-(F[k]-6))/n,0,1);R=np.hypot((X-560)*1.25,Y-760)
    if i<F['FORET']+9:                                      # la forêt s'ouvre derrière lui
        p=tr('FORET',14)**1.35;ch=R+BR[0]*520;s=-60+p*2150;m=fondu(ch,s,70)[...,None];h=np.exp(-((ch-s)/75)**2)[...,None]*(1-p*.6)*(1-a*.93);return np.clip(f*(1-m)+decor('foret',i,f,a)*m+h*np.array([.72,1.,.9])*.7,0,1)
    if i<F['DESERT']-8:return decor('foret',i,f,a)
    if i<F['DESERT']+14:                                    # vague de sable
        p=np.clip((i-F['DESERT']+8)/20,0,1);p=p*p*(3-2*p);ch=X+(BR[1]-.5)*620+(H-Y)*.12;s=-330+p*2050;m=fondu(ch,s,60)[...,None];q=decor('foret',min(i,F['DESERT']+13),f,a)*(1-m)+decor('desert',i,f,a)*m
        k=np.exp(-((ch-s+40)/210)**2);t=i*160;g=cv2.warpAffine(BR[2],np.float32([[1,0,t%W],[0,1,0]]),(W,H),borderMode=cv2.BORDER_WRAP);g=cv2.blur(g+.5*np.random.default_rng(i).random((H,W),dtype=np.float32),(61,3));k=np.clip(k*(g*1.6-.1),0,.94)[...,None];return np.clip(q*(1-k)+np.array([.36,.62,.9])*k*(.75+.35*BR[0][...,None]),0,1)
    if i<F['PLAGE']-9:return decor('desert',i,f,a)
    if i<F['PLAGE']+14:                                     # une vague monte et lave l'image
        p=np.clip((i-F['PLAGE']+9)/21,0,1);p=p*p*(3-2*p);ch=(H-Y)+70*np.sin(X/170+i*.21)+34*np.sin(X/61-i*.33)+(BR[0]-.5)*260;s=-200+p*2750;m=fondu(ch,s-520,150)[...,None];q=decor('desert',min(i,360+238),f,a)*(1-m)+decor('plage',i,f,a)*m
        e=np.clip((s-ch)/40,0,1)*np.clip((ch-(s-640))/420,0,1);bul=cv2.warpAffine(BR[2],np.float32([[1,0,0],[0,1,-(i*26)%H]]),(W,H),borderMode=cv2.BORDER_WRAP);mousse=np.clip(np.exp(-((s-ch-40)/85)**2)*1.25+np.clip((bul-.5)*5,0,1)*np.exp(-((s-ch-150)/190)**2),0,1)[...,None]
        dy=np.clip(ch*0+22*np.sin(ch/38+i*.7)*e,-30,30).astype(np.float32);q=cv2.remap(q.astype(np.float32),X+dy,Y+dy*.6,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT);eau=np.stack([.82+.1*bul,.68+.2*bul,.18+.35*bul],-1);e=(e*.86)[...,None];q=q*(1-e)+eau*e;return np.clip(q*(1-mousse)+np.array([1,.99,.96])*mousse,0,1)
    if i<F['MAISON']-6:return decor('plage',i,f,a)
    p=tr('MAISON',13)**1.5;ch=R+BR[1]*300;s=1750*(1-p)-60;m=fondu(ch,s,40)[...,None];h=np.exp(-((ch-s)/45)**2)[...,None]*(p<1)*(1-a*.93);return np.clip(f*(1-m)+decor('plage',min(i,527+209),f,a)*m+h*.8,0,1)
# ---------- personnage (repères de l'image Blender : haut du sigle et semelles)
HAUT,BAS,CX=.128,.872,.485
def sprite(i):
    q=f'{N}/pa/{i:05d}.png';p=cv2.imread(q,-1)if os.path.exists(q)else None;return None if p is None else p.astype(np.float32)/255
def perso(im,i):
    t=TAU[i];p=sprite(i)
    if p is None:return im
    x,y,h,rot,sq,sol=anim.ecran(t);e=anim.etat(t)['e'];x1,y1=anim.ecran(t+1/30)[:2];x0,y0=anim.ecran(t-1/30)[:2];vx,vy=(x1-x0)/2,(y1-y0)/2
    y+=(1-min(1,max(0,e)))*h*.085;c=p[...,:3];p[...,:3]=np.clip((c-.5)*1.12+.47,0,1)*(p[...,3:]);S=p.shape[0];s=h/((BAS-HAUT)*S);sx=s*(1+(1-sq)*.55);sy=s*sq
    A=np.float32([[1,0,x],[0,1,y],[0,0,1]]);r=np.radians(-rot);py=-h*.45
    Rm=np.array([[1,0,0],[0,1,py],[0,0,1]])@np.array([[np.cos(r),-np.sin(r),0],[np.sin(r),np.cos(r),0],[0,0,1]])@np.array([[1,0,0],[0,1,-py],[0,0,1]])
    M=(A@Rm@np.array([[sx,0,-CX*S*sx],[0,sy,-BAS*S*sy],[0,0,1]]))[:2].astype(np.float32);v=np.hypot(vx,vy);n=int(min(9,max(1,v/7)));L=np.zeros((H,W,4),np.float32)
    for k in range(n):
        q=M.copy();u=(k/(n-1)-.5)*.6 if n>1 else 0;q[0,2]+=vx*u;q[1,2]+=vy*u;L+=cv2.warpAffine(p,q,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)/n
    L=np.clip(L,0,1)
    if t>58.3:L[...,:3]*=np.array([.97,.98,1.])
    if sol>.02:
        yb=y+(1-e if e<1 else 0)*0;o=np.exp(-(((X-x-h*.03)/(h*.3))**2+((Y-yb+h*.025)/(h*.06))**2)*1.3)*.6*sol;o2=np.exp(-(((X-x-h*.08)/(h*.42))**2+((Y-yb-h*.02)/(h*.12))**2))*.22*sol;im=im*(1-np.maximum(o,o2)[...,None])
    return np.clip(im*(1-L[...,3:])+L[...,:3],0,1)
def lueur(im,L,s=9,g=1.5):L=flou(L,.9)+cv2.resize(flou(cv2.resize(L,(W//4,H//4),interpolation=cv2.INTER_AREA),s/2.5),(W,H))*g;return 1-(1-im)*(1-np.clip(L,0,1))
COL=np.array([(1.,.55,.16),(.12,.5,1.),(1,1,1),(.95,.35,.1)])
@functools.lru_cache(1)
def grains():
    k=max(i for i,t in enumerate(TAU)if t<=anim.CLAC+.01);p=sprite(k);x,y,h,rot,sq,_=anim.ecran(anim.CLAC);S=p.shape[0];s=h/((BAS-HAUT)*S);r=np.random.default_rng(3);ys,xs=np.where(p[...,3]>.6);j=r.integers(0,len(ys),2600);c=p[ys[j],xs[j],:3]
    px,py=x+(xs[j]-CX*S)*s,y+(ys[j]-BAS*S)*s;a=np.arctan2(py-(y-h*.5),px-x)+r.normal(0,.5,2600);v=np.abs(r.normal(0,1,2600))*430+60;return px,py,np.cos(a)*v,np.sin(a)*v,np.clip(c*1.15+.05,0,1),r.uniform(1.6,6.2,2600),r.uniform(.6,1.8,2600),r.random(2600)*6
def magie(im,i):
    t=TAU[i];L=np.zeros((H,W,3),np.float32)
    if 40.75<t<44.95:                                       # la poussière se rassemble dans la paume
        r=np.random.default_rng(5);m=70;u=(i-C0)/30;ph=(u*.85+r.random(m))%1;a=r.random(m)*6.28+u*3+ph*3;d=(1-ph)**1.4*250;o=np.sin(ph*np.pi)*min(1,u*3);points(L,330+np.cos(a)*d,1585+np.sin(a)*d*.55-40*ph,r.uniform(1.5,4.5,m)*(1.1-ph*.5),COL[r.integers(0,3,m)]*o[:,None]);im=lueur(im,L,12,1.8)
    if 48.44<t<49.1:                                        # bras et jambes sortent
        r=np.random.default_rng(6);u=(t-48.44)/.66;m=60;a=r.random(m)*6.28;d=150+oq(u)*r.uniform(80,330,m);points(L,325+np.cos(a)*d,1440+np.sin(a)*d,r.uniform(1.5,5,m)*(1-u*.7),COL[r.integers(0,4,m)]*(1-u));im=lueur(im,L)
    if 62.0<t<anim.CLAC:                                    # il flotte
        x,y,h=anim.ecran(t)[:3];r=np.random.default_rng(8);m=44;u=i/30;ph=(u*r.uniform(.5,1,m)+r.random(m))%1;g=min(1,(t-62.)/.4);points(L,x+(r.random(m)-.5)*h*.75+np.sin(u*3+r.random(m)*6)*14,y-10+ph*190,r.uniform(1.2,3.8,m)*(1-ph*.6),COL[r.integers(0,3,m)]*(np.sin(ph*np.pi)*g)[:,None]*.9);im=lueur(im,L,10,1.7)
    if t>anim.CLAC-.001:                                    # clac : il part en poussière
        u=t-anim.CLAC;px,py,vx,vy,c,rr,life,f=grains();k=(1-np.exp(-u*4.2))/4.2;x=px+vx*k+np.sin(u*3+f)*20*u;y=py+vy*k+60*u*u-35*u*np.sin(f);o=np.clip(1-u/life,0,1)**1.1;g=o>.02;points(L,x[g],y[g],(rr*(1-.45*u/1.7))[g],c[g]*o[g][:,None])
        A=np.clip(flou((L.max(2)>0.02).astype(np.float32),.8),0,1)[...,None]*np.clip(1.1-u*.8,0,1);im=im*(1-A*.75)+L*A*.75;im=lueur(im,L*.55,11,1.5);X0,Y0,h0=anim.ecran(anim.CLAC)[:3];e=np.exp(-u*13)*np.exp(-(((X-X0)/330)**2+((Y-Y0+h0*.5)/330)**2));im=1-(1-im)*(1-e[...,None]*np.array([1,.95,.88]))
    return im
oq=lambda p:1-(1-min(1,max(0,p)))**3;C0=min(i for i,t in enumerate(TAU)if t>40.7)
def une(i):
    im=scene(i);t=TAU[i]
    if t<=anim.CLAC:im=perso(im,i)
    cv2.imwrite(f'{OUT}/{i:05d}.jpg',(np.clip(magie(im,i),0,1)*255+.5).astype(np.uint8),[1,95])
if __name__=='__main__':
    a,b=int(sys.argv[2]),int(sys.argv[3]);L=range(a,min(b,len(TAU)),int(sys.argv[4])if len(sys.argv)>4 else 1)
    with Pool(4)as p:p.map(une,L,chunksize=4)
