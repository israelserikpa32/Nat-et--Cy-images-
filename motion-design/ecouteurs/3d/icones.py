import cv2,numpy as np,sys
U=sys.argv[1]
# centres des icones releves sur les photos (repere 1500x2000) : (colonne, rangee, x, y, nom)
P={'5dc2944e':[(0,0,578,1104,'appel'),(1,0,788,1123,'reglages'),(0,1,670,1179,'ajout'),(1,1,905,1204,'ecran'),(0,2,780,1268,'messages')],
'651c52a0':[(0,0,722,1085,'meteo'),(1,0,895,1068,'jeux'),(0,1,735,1221,'calendrier'),(1,1,928,1202,'appareil-photo'),(0,2,752,1397,'galerie'),(1,2,975,1377,'contacts')],
'607034ca':[(0,0,727,834,'dictaphone'),(1,0,919,833,'lampe'),(0,1,738,968,'anc'),(1,1,956,968,'ecouteurs'),(0,2,756,1145,'musique'),(1,2,1007,1143,'reveil')],
'2521612d':[(0,0,678,1023,'localiser'),(1,0,860,1042,'minuteur'),(0,1,673,1188,'bascule'),(1,1,875,1209,'appareil'),(0,2,665,1401,'assistant'),(1,2,897,1422,'navigation')]}
STX,STY,R=200,228,84
for f,L in P.items():
    im=cv2.imread(f'{U}/{f}-image.jpg');k=im.shape[1]/1500
    src=np.float32([(x*k,y*k)for _,_,x,y,_ in L]);dst=np.float32([(150+c*STX,150+r*STY)for c,r,*_ in L])
    H,_=cv2.findHomography(src,dst,0);w=cv2.warpPerspective(im,H,(500,760),flags=cv2.INTER_LANCZOS4);cv2.imwrite(f'w_{f}.png',w)
    for c,r,x,y,n in L:
        cx,cy=150+c*STX,150+r*STY;t=w[cy-120:cy+120,cx-120:cx+120].copy()
        # recentrage : cercle du disque lumineux
        hsv=cv2.cvtColor(t,cv2.COLOR_BGR2HSV);v=hsv[:,:,2];_,m=cv2.threshold(v,0,255,cv2.THRESH_OTSU);
        if f=='5dc2944e':t=cv2.copyMakeBorder(w,200,200,200,200,cv2.BORDER_CONSTANT)[cy+30:cy+370,cx+30:cx+370].copy();v=cv2.cvtColor(t,cv2.COLOR_BGR2GRAY);_,m=cv2.threshold(cv2.GaussianBlur(v,(5,5),0),(70 if n=='reglages' else 85),255,0);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7)))
        C=t.shape[0]//2;m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9)))
        cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);g=[q for q in cs if cv2.pointPolygonTest(q,(C,C),True)>-40]
        (ex,ey),(a,b),ang=cv2.fitEllipse(max(g,key=cv2.contourArea))
        a1=np.radians(ang);Rm=np.array([[np.cos(a1),-np.sin(a1)],[np.sin(a1),np.cos(a1)]]);A=Rm@np.diag([2*R/a,2*R/b])@Rm.T
        if not(.4<a/(2*R)<2.3 and .4<b/(2*R)<2.3):A=np.eye(2);ex,ey=C,C
        M=np.hstack([A,(np.array([R,R])-A@[ex,ey]).reshape(2,1)]);q=cv2.warpAffine(t,M,(2*R,2*R),flags=cv2.INTER_LANCZOS4)
        q=cv2.rotate(q,cv2.ROTATE_90_CLOCKWISE);q=cv2.addWeighted(q,1.35,cv2.GaussianBlur(q,(0,0),2),-.35,0)
        al=np.zeros((2*R*4,2*R*4),np.uint8);cv2.circle(al,(R*4,R*4),(R-3)*4,255,-1);al=cv2.resize(al,(2*R,2*R),interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'ic/{n}.png',np.dstack([q,al]))
