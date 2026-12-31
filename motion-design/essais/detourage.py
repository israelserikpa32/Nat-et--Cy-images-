"""Détoure la personne sur une plage d'images. usage : python3 detourage.py <travail> <rvm.onnx> <debut> <fin>  (numéros d'images, 30 i/s)"""
import onnxruntime as o,numpy as np,cv2,sys,os
W,M,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);so=o.SessionOptions();so.intra_op_num_threads=2;s=o.InferenceSession(M,so);os.makedirs(W+'/a',exist_ok=True)
r=[np.zeros((1,1,1,1),np.float32)]*4
for i in [a]*4+list(range(a,b)):
    x=cv2.resize(cv2.imread(f'{W}/f/{i:05d}.jpg'),(720,1280),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32).transpose(2,0,1)[None]/255
    _,p,*r=s.run(None,dict(src=x,r1i=r[0],r2i=r[1],r3i=r[2],r4i=r[3],downsample_ratio=np.array([.5],np.float32)));cv2.imwrite(f'{W}/a/{i:05d}.png',(p[0,0]*255).astype(np.uint8))
