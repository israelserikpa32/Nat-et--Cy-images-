"""Compose les images fixes du scénario. usage : python3 plans.py <travail>"""
import numpy as np,cv2,sys
N=sys.argv[1];W,H=1080,1920;Y,XX=np.mgrid[0:H,0:W].astype(np.float32)
rd=lambda f:cv2.imread(f,-1).astype(np.float32)/255
flou=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def alpha(t):
    m=np.clip((rd(f'{N}/m/{t}.png')-.12)/.6,0,1);b=(Y>1700).astype(np.float32);m2=np.maximum(m,flou((Y>1729).astype(np.float32),1.5))
    k=cv2.morphologyEx(m2,cv2.MORPH_CLOSE,np.ones((41,41),np.uint8));m2=np.where((Y>1380)&(XX>60),np.maximum(m2,np.where(k>.9,k,0)*(m2>.25)),m2);return flou(m2,1.1)[...,None]
def decor(i,cx,t,gain,sub,rays=0,fl=3,z=1.,dy=0):
    b=rd(f'{N}/bg/{i}.png')[:,:,:3];h,w=b.shape[:2];s=H/h*z;b=cv2.resize(b,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC);x=int(np.clip(cx*b.shape[1]-W/2,0,b.shape[1]-W));y=int((b.shape[0]-H)*dy);b=flou(b[y:y+H,x:x+W],fl)*gain
    f=rd(f'{N}/k/{t}.png')[:,:,:3];g=f.mean(2,keepdims=True);f=(g+(f-g)*.93)*np.array(sub[::-1],np.float32);a=alpha(t)
    bord=np.clip(flou(1-a[...,0],16)[...,None]*a,0,1)*(Y<1700)[...,None];f=1-(1-f)*(1-flou(b,40)*bord*.55)      # lumière du décor sur les contours
    im=b*(1-a)+f*a
    if rays:im=1-(1-im)*(1-np.clip(flou(b,60)-.45,0,1)*rays)
    return np.clip(im,0,1)
def perso(im,pose,x,y,h,shadow=1,rot=0,op=1,flouM=0,mask=None):
    p=rd(f'{N}/perso/{pose}.png');ys,xs=np.where(p[...,3]>.05);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1];s=h/p.shape[0];p=cv2.resize(p,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);ph,pw=p.shape[:2]
    p[...,:3]=np.clip((p[...,:3]-.5)*1.12+.47,0,1)*p[...,3:]
    M=cv2.getRotationMatrix2D((pw/2,ph/2),rot,1);M[:,2]+=[x-pw/2,y-ph];L=cv2.warpAffine(p,M,(W,H))
    if flouM:k=np.zeros((flouM,flouM),np.float32);k[np.arange(flouM),np.arange(flouM)]=1/flouM;G=cv2.filter2D(L,-1,k);w=.75;L=L*(1-w)+G*w
    if shadow:o=np.exp(-(((XX-x-h*.04)/(h*.3))**2+((Y-y+h*.03)/(h*.065))**2)*1.3)*.62*shadow;im=im*(1-o[...,None])
    a=L[...,3:]*op;return np.clip(im*(1-a)+L[...,:3]*op,0,1)
k=lambda t:rd(f'{N}/k/{t}.png')[:,:,:3]
def poudre(im,x,y,n,seed,dx=1.,e=260):
    r=np.random.default_rng(seed);L=np.zeros((H,W,3),np.float32)
    for _ in range(n):
        a,d=r.uniform(0,6.28),abs(r.normal(0,.55))*e;c=[(1.,.55,.16),(.1,.5,1.),(1,1,1)][r.integers(3)];q=(int(x+np.cos(a)*d*dx),int(y+np.sin(a)*d));cv2.circle(L,q,int(r.integers(2,9)),tuple(float(v)for v in c),-1,cv2.LINE_AA)
    L=flou(L,1)+flou(L,12)*1.6;return np.clip(1-(1-im)*(1-np.clip(L,0,1)),0,1)
P={}
P[1]=k('1.4')
P[2]=decor(8619,.6,'11.4',.95,(.93,.95,.86),rays=.35,z=1.32,dy=.98)
P[3]=decor(4149,.56,'24.5',1.08,(1.04,.92,.78),rays=.35)
P[4]=decor(1564,.775,'30.9',1.,(1.04,1.04,1.02),rays=.15)
P[5]=k('36.8')
P[6]=perso(k('48.0'),'salut',345,1745,620)
P[7]=perso(perso(k('52.0'),'saut',470,1440,520,0,-8,.22,60),'saut',640,1560,540,0,-14,1,18)
o=np.exp(-(((XX-690)/150)**2+((Y-1850)/26)**2))*.45;P[7]=P[7]*(1-(o*(P[7]>0).max(2))[...,None])
P[8]=perso(k('57.7'),'debout',850,1790,540)
P[9]=perso(k('60.5'),'debout',250,1112,430,.8)
P[10]=poudre(perso(k('63.4'),'flotte',845,960,410,0),845,900,26,3,.8,300)
P[11]=poudre(perso(k('65.9'),'flotte',900,930,410,0,6,.4),930,740,230,5,1,330)
for i,p in P.items():cv2.imwrite(f'{N}/p/{i}.jpg',(p*255).astype(np.uint8),[1,93])
