"""Vérifie que chaque bras et chaque jambe est bien présent sur les images du personnage. usage : python3 controle.py <poses.json> <dossier>"""
import json,sys,math,numpy as np,cv2
D=json.load(open(sys.argv[1]));C=np.array([0,-13,1.7]);f=np.array([0,0,-.1])-C;f/=np.linalg.norm(f);r=np.array([1,0,0.]);u=np.cross(r,f);bad=[]
for k,d in D.items():
    im=cv2.imread(f'{sys.argv[2]}/{int(k):05d}.png',-1)
    if im is None:bad.append(k);continue
    if d['e']<.7:continue
    q=np.array(d['q']);S=im.shape[0];a=math.radians(d['yaw']);R=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]]);ok=True;e=d['e']
    for A,b,c in(((-.96,.05,0),0,1),((.96,.05,.1),2,3),((-.93,.02,-.85),4,5),((.17,.02,-.85),6,7)):
        A=np.array(A);B=A+(q[b]-A)*e;Z=A+(q[c]-A)*e
        for t in(.45,.6,.75,.88):
            p=R@((1-t)**2*A+2*t*(1-t)*B+t*t*Z)-C;z=p@f;x=S/2+p@r/z*104/36*S;y=S/2-p@u/z*104/36*S;ok&=im[int(np.clip(y,0,S-1)),int(np.clip(x,0,S-1)),3]>200
    if not ok:bad.append(k)
print(','.join(bad))
