# harman.py <asil kareler> <sabitlenmis kareler> <cikti> <parca> <toplam>
# Sert kenarlar (yol, gövde, araba) yapay zekâdan; yumuşak doku (çalılık) asılla harmanlanır,
# yoksa yaprak kümeleri kesilmiş kâğıt gibi durur.
import cv2,glob,os,sys,numpy as np
cv2.setNumThreads(1)
src,ai,out,k,n=sys.argv[1:4]+[int(x) for x in sys.argv[4:6]];os.makedirs(out,exist_ok=True)
for p in sorted(glob.glob(src+'/*.jpg'))[k::n]:
    b=os.path.splitext(os.path.basename(p))[0]
    a=cv2.imread(f'{ai}/{b}.png').astype(np.float32);s=cv2.resize(cv2.imread(p).astype(np.float32),(a.shape[1],a.shape[0]),interpolation=cv2.INTER_CUBIC)
    g=cv2.cvtColor(np.clip(s,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
    e=cv2.GaussianBlur(np.abs(g-cv2.GaussianBlur(g,(0,0),3)),(0,0),6);m=np.clip((e-5)/7,0,1)[...,None]
    r=m*a+(1-m)*(.48*a+.52*s)
    r=r+.25*(r-cv2.GaussianBlur(r,(0,0),4))+.5*(r-cv2.GaussianBlur(r,(0,0),1.0))
    cv2.imwrite(f'{out}/{b}.png',np.clip(r,0,255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,1])
