from PIL import Image,ImageFilter,ImageEnhance
import numpy as np,cv2,base64,json,io
import os;HERE=os.path.dirname(os.path.abspath(__file__));O=HERE+'/out/';Z=HERE+'/../../assets/'
def put(k,im,q=84):
  b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,alpha_quality=90);open(Z+k+'.webp','wb').write(b.getvalue());print(k,im.size,len(b.getvalue()))
def L(n,s=None):
  im=Image.open(O+n+'.png').convert('RGBA')
  return im.resize(s,Image.LANCZOS) if s else im
put('sign',L('sign',(448,464)));put('hat',L('hat',(448,464)))
put('knob',L('knob',(128,128)));put('rivet',L('rivet',(56,56)),90)
put('gauge',L('gauge',(384,384)));put('lamp0',L('lamp0',(72,72)));put('lamp1',L('lamp1',(72,72)))
for k in('cap','capd','capy'):put(k,L(k,(160,96)),88)
put('playoff',L('playoff',(240,240)));put('playon',L('playon',(240,240)));put('wheel',L('wheel',(400,400)));
fr=np.asarray(L('frame',(1200,480))).astype(np.float32);S_=41
def tile(m,ax,ov):
  m=np.moveaxis(m,ax,0);n=m.shape[0];t=np.linspace(0,1,ov,dtype=np.float32)[:,None,None];t=t*t*(3-2*t)
  o=m[:n-ov].copy();o[:ov]=m[n-ov:]*(1-t)+m[:ov]*t;return np.moveaxis(o,0,ax)
mid=tile(fr[:,S_:-S_],1,140);fr=np.concatenate([fr[:,:S_],mid,fr[:,-S_:]],1)
mid=tile(fr[S_:-S_],0,90);fr=np.concatenate([fr[:S_],mid,fr[-S_:]],0)
put('frame',Image.fromarray(np.clip(fr,0,255).astype(np.uint8)),78)
pc=L('pcb').convert('RGB');put('pcb',ImageEnhance.Color(pc).enhance(.9),72)
# Rostblech: nahtlos + Relief
a=cv2.imread(HERE+'/../texturen/rustL.jpg').astype(np.float32);print('rust',a.shape)
def seam(a,ov,ax):
  a=np.moveaxis(a,ax,0);n=a.shape[0];t=np.linspace(0,1,ov,dtype=np.float32)[:,None,None];t=t*t*(3-2*t)
  o=a[:n-ov].copy();o[:ov]=a[n-ov:]*(1-t)+a[:ov]*t;return np.moveaxis(o,0,ax)
lum=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
big=cv2.GaussianBlur(a,(0,0),60);a=a/(big+1)*(big*.35+big.mean(axis=(0,1))*.65)
a=seam(seam(a,150,1),90,0)
H=cv2.GaussianBlur(cv2.cvtColor(np.clip(a,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),1.3)
T=np.pad(H,8,mode='wrap');gx=cv2.Sobel(T,cv2.CV_32F,1,0)[8:-8,8:-8];gy=cv2.Sobel(T,cv2.CV_32F,0,1)[8:-8,8:-8]
rel=np.clip((-gx-gy)*.55,-46,60)
a=np.clip(a*np.array([1.16,1.27,1.36],np.float32)+10+rel[...,None],0,255).astype(np.uint8)
im=Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB));put('plate',im,74);