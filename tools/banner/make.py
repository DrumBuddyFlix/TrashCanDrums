import numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageOps, ImageEnhance
import os;HERE=os.path.dirname(os.path.abspath(__file__));U=HERE+'/../originale/'
rng=np.random.default_rng(7)
W,H=2400,760
def load(f,box,blur_boxes=()):
    im=Image.open(U+f).convert('RGB')
    for bb in blur_boxes:
        soft=ImageEnhance.Brightness(im.filter(ImageFilter.GaussianBlur(30))).enhance(.3)
        m=Image.new('L',im.size,0);ImageDraw.Draw(m).rectangle(bb,fill=255);m=m.filter(ImageFilter.GaussianBlur(45))
        im=Image.composite(soft,im,m)
    return im.crop(box)
def grade(im,keep_yellow=True,contrast=1.35):
    a=np.asarray(im).astype(np.float32)/255
    r,g,b=a[...,0],a[...,1],a[...,2]
    lum=.3*r+.59*g+.11*b
    lum=np.clip((lum-.5)*contrast+.47,0,1)**1.1
    # warm dark tint
    out=np.stack([lum*1.02,lum*.96,lum*.88],-1)
    if keep_yellow:
        mx=a.max(-1);mn=a.min(-1);sat=(mx-mn)/(mx+1e-5)
        yel=(r>.45)&(g>.4)&(b<.55*g)&(sat>.35)&(np.abs(r-g)<.28)
        m=Image.fromarray((yel*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
        m=np.asarray(m).astype(np.float32)/255*0.95
        ycol=np.stack([np.clip(lum*1.25+.15,0,1),np.clip(lum*1.15+.12,0,1),lum*.15],-1)
        out=out*(1-m[...,None])+ycol*m[...,None]
    return Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
def fit(im,w,h):
    return ImageOps.fit(im,(w,h),Image.LANCZOS,centering=(.5,.45))
panels=[
 # (file, crop, target box, blur)
 ('50efdab8-image.png',(0,250,2110,1230),(560,0,1860,760),[(880,300,1060,620),(2030,300,2422,520)]),
 ('e90545b0-image.png',(40,60,920,740),(0,0,560,380),[]),
 ('a34f6297-image.png',(280,70,860,470),(0,380,560,760),[]),
 ('805cf259-image.png',(906,908,1700,1600),(1860,0,2400,380),[]),
 ('9f03a373-image.png',(640,40,1608,700),(1860,380,2400,760),[]),
]
canvas=Image.new('RGB',(W,H),(10,9,8))
for f,crop,(x0,y0,x1,y1),bl in panels:
    im=load(f,crop,[(b[0],b[1],b[2],b[3]) for b in bl])
    im=fit(im,x1-x0,y1-y0)
    im=grade(im)
    canvas.paste(im,(x0,y0))
a=np.asarray(canvas).astype(np.float32)/255
# grunge: multi-scale noise darkening + rust tint at edges
def noise(scale,shape=(H,W)):
    small=rng.random((shape[0]//scale+2,shape[1]//scale+2)).astype(np.float32)
    return np.asarray(Image.fromarray((small*255).astype(np.uint8)).resize((shape[1],shape[0]),Image.BICUBIC)).astype(np.float32)/255
n=(noise(160)*.5+noise(40)*.3+noise(8)*.2)
grime=np.clip((n-.45)*2.2,0,1)
a=a*(1-grime[...,None]*.45)
yy,xx=np.mgrid[0:H,0:W]
d=np.minimum(np.minimum(xx,W-1-xx)/W*4,np.minimum(yy,H-1-yy)/H*3)
edge=np.clip(1-d,0,1)**2
rust=np.array([.42,.17,.05])
rmask=np.clip(edge*1.2*(noise(60)*.8+.4),0,1)[...,None]*.75
a=a*(1-rmask)+ (a*.4+rust*.8)*rmask
# vignette
v=np.clip(1-(((xx-W/2)/(W*.62))**2+((yy-H*.45)/(H*.85))**2),0,1)**.7
a=a*(.35+.65*v[...,None])
# fine grain + scratches
a=a+(rng.random((H,W,1)).astype(np.float32)-.5)*.06
img=Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))
d=ImageDraw.Draw(img,'RGBA')
for _ in range(140):
    x=rng.uniform(0,W);y=rng.uniform(0,H);l=rng.uniform(20,220);ang=rng.normal(-.2,.5)
    d.line([(x,y),(x+np.cos(ang)*l,y+np.sin(ang)*l)],fill=(230,220,200,int(rng.uniform(15,55))),width=1)
# torn seams between panels
def seam_v(x,y0,y1):
    pts=[];y=y0
    while y<y1: pts.append((x+rng.uniform(-7,7),y)); y+=rng.uniform(10,26)
    pts.append((x,y1))
    d.line(pts,fill=(5,4,3,255),width=14); d.line([(p[0]+5,p[1]) for p in pts],fill=(110,60,25,120),width=2)
def seam_h(y,x0,x1):
    pts=[];x=x0
    while x<x1: pts.append((x,y+rng.uniform(-6,6))); x+=rng.uniform(10,26)
    pts.append((x1,y))
    d.line(pts,fill=(5,4,3,255),width=12); d.line([(p[0],p[1]+5) for p in pts],fill=(110,60,25,120),width=2)
seam_v(560,0,H);seam_v(1860,0,H);seam_h(380,0,560);seam_h(380,1860,W)
img=img.filter(ImageFilter.UnsharpMask(2,60,2))
img.save('banner.jpg',quality=78,optimize=True,progressive=True)
img.resize((1200,380),Image.LANCZOS).save('banner_vorschau.jpg',quality=85)
import os;print(os.path.getsize('banner.jpg'))
