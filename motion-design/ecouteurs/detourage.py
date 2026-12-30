"""Detoure la personne image par image. usage : python3 detourage.py dossier_travail rvm_mobilenetv3_fp32.onnx (depuis ecouteurs/)"""
import onnxruntime as o,numpy as np,cv2,sys,json,os
W,M=sys.argv[1:3];s=o.InferenceSession(M);os.makedirs(W+'/a',exist_ok=True)
for t in json.load(open('decoupe.json')):
    r=[np.zeros((1,1,1,1),np.float32)]*4;a=round(t['debut']*30)
    for i in range(a,a+round(t['duree']*30)):
        x=cv2.resize(cv2.imread(f'{W}/f/{i:05d}.jpg'),(540,960))[:,:,::-1].astype(np.float32).transpose(2,0,1)[None]/255
        _,p,*r=s.run(None,dict(src=x,r1i=r[0],r2i=r[1],r3i=r[2],r4i=r[3],downsample_ratio=np.array([.5],np.float32)))
        m=np.clip((p[0,0]*255-20)*1.15,0,255).astype(np.uint8);cv2.imwrite(f'{W}/a/{i:05d}.png',cv2.merge([m*0+255]*3+[m]))
