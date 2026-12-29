# stab.py <asil kareler> <yz kareler> <cikti> <genislik> <yukseklik> [bas son]
# Hareket telafili 5 kare ortalama: akış ASIL kareden hesaplanır, uyuşmayan yer karışmaz.
# Önce: Real-ESRGAN (realesrgan-ncnn-vulkan -n realesrgan-x4plus -s 4) asıl karenin ~%40'a küçültülmüş hâline
# uygulanır; bu adım titremeyi alır, rengi asla eşitler. Sonra SVT-AV1: crf 32-41, enable-variance-boost=1.
import cv2,glob,os,sys,numpy as np
cv2.setNumThreads(1)
src,ai,out,W,H=sys.argv[1:4]+[int(x) for x in sys.argv[4:6]]
A=sorted(glob.glob(src+'/*'));N=len(A);b,e=(int(sys.argv[6]),int(sys.argv[7])) if len(sys.argv)>7 else (0,N)
os.makedirs(out,exist_ok=True)
fw=960;fh=round(960*H/W);cs={}
def S(i):
    if ('s',i) not in cs:
        im=cv2.imread(A[i]);cs['s',i]=(cv2.resize(im,(fw,fh),interpolation=cv2.INTER_AREA))
    return cs['s',i]
def I(i):
    if ('a',i) not in cs:
        n=os.path.splitext(os.path.basename(A[i]))[0]
        im=cv2.resize(cv2.imread(f'{ai}/{n}.jpg'),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
        lo=cv2.resize(cv2.resize(im,(fw,fh),interpolation=cv2.INTER_AREA).astype(np.float32),(fw,fh))
        d=cv2.GaussianBlur(S(i).astype(np.float32)-lo,(0,0),12)
        cs['a',i]=im+cv2.resize(d,(W,H))
    return cs['a',i]
dis=cv2.DISOpticalFlow_create(1)
gy,gx=np.mgrid[:H,:W].astype(np.float32);sy,sx=np.mgrid[:fh,:fw].astype(np.float32)
for t in range(b,min(e,N)):
    o=f'{out}/{os.path.splitext(os.path.basename(A[t]))[0]}.png'
    if os.path.exists(o): continue
    c=S(t);cg=cv2.cvtColor(c,6);acc=I(t).copy();ws=np.ones((H,W,1),np.float32)
    for k,g in((-1,.9),(1,.9),(-2,.6),(2,.6)):
        j=t+k
        if not 0<=j<N: continue
        f=dis.calc(cg,cv2.cvtColor(S(j),6),None)
        w=cv2.remap(S(j),sx+f[...,0],sy+f[...,1],1,borderMode=cv2.BORDER_REPLICATE)
        er=cv2.GaussianBlur(np.abs(w.astype(np.float32)-c).mean(2),(0,0),2)
        m=g*np.exp(-(er/5)**2);m[(sx+f[...,0]<0)|(sx+f[...,0]>fw-1)|(sy+f[...,1]<0)|(sy+f[...,1]>fh-1)]=0
        F=cv2.resize(f,(W,H))*np.float32([W/fw,H/fh]);M=cv2.resize(m.astype(np.float32),(W,H))[...,None]
        acc+=M*cv2.remap(I(j),gx+F[...,0],gy+F[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);ws+=M
    r=acc/ws;r+=.45*(r-cv2.GaussianBlur(r,(0,0),1.1))
    cv2.imwrite(o+'.tmp.png',np.clip(r,0,255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,1]);os.replace(o+'.tmp.png',o)
    for q in [q for q in cs if q[1]<t-2]: del cs[q]
