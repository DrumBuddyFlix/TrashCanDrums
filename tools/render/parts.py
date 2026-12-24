import os;HERE=os.path.dirname(os.path.abspath(__file__));os.makedirs(HERE+'/out',exist_ok=True)
from lib import *
import sys,random
w=sys.argv[1];OUT=HERE+'/out/'
def knob():
  s=reset(256,256,ortho=2.3,samples=128);studio(1)
  dark=mat('d',(.035,.033,.03),.6,.38,bump=.05,scale=10)
  prof=[(.74,.34),(.78,.33),(.82,.28),(.88,.22),(.98,.04),(1.0,0)]
  N=240;v=[];f=[]
  for i in range(N):
    a=2*math.pi*i/N;k=1+.035*(1 if math.sin(a*30)>0 else -1)
    for j,(r,z) in enumerate(prof):
      kk=k if j>=3 else 1;v.append((r*kk*math.cos(a),r*kk*math.sin(a),z))
  P=len(prof)
  for i in range(N):
    for j in range(P-1):f.append((i*P+j,((i+1)%N)*P+j,((i+1)%N)*P+j+1,i*P+j+1))
  o=mesh('skirt',v,f,dark,smooth=False,bevel=.008,seg=2)
  y=mat('y',(.95,.68,.0),0,.3,rust=.10,bump=.05,scale=5,coat=.5)
  lathe('cap',[(0,.52),(.50,.515),(.62,.49),(.69,.43),(.71,.36),(.71,.30)],y)
  lathe('ring',[(.71,.34),(.722,.37),(.752,.37),(.765,.33)],mat('r',(.6,.56,.5),1,.25))
  render(OUT+'knob.png')
def rivet():
  s=reset(128,128,ortho=2.6,samples=128);studio(1)
  lathe('w',[(.55,.12),(.92,.10),(1.0,.04),(1.0,-.05)],mat('w',(.30,.26,.22),.9,.45,rust=.55,bump=.3,scale=3))
  lathe('h',[(0,.55),(.22,.53),(.42,.44),(.56,.29),(.63,.10),(.64,0)],mat('h',(.62,.57,.5),1,.32,rust=.35,bump=.25,scale=3,seed=4))
  shadowcatcher(4,-.02);render(OUT+'rivet.png')
def gauge():
  s=reset(480,480,ortho=2.3,samples=128);studio(.9)
  b=mat('b',(.42,.36,.30),1,.35,rust=.42,bump=.25,scale=3.2)
  lathe('bz',[(.80,.05),(.82,.22),(.86,.30),(.92,.32),(.98,.28),(1.03,.16),(1.06,0)],b,160)
  lathe('face',[(0,0),(.82,0)],mat('f',(.012,.012,.012),0,.6,bump=.1,scale=8),96)
  for k in range(8):
    a=math.radians(22.5+45*k);o=lathe('sc',[(0,.05),(.02,.05),(.034,.035),(.038,0)],mat('sc',(.7,.66,.6),1,.3),24);o.location=(.94*math.cos(a),.94*math.sin(a),.305)
  render(OUT+'gauge.png')
def glass():
  s=reset(400,400,ortho=2.0,samples=64)
  im=1
def lamp(on):
  s=reset(128,128,ortho=2.3,samples=160);studio(1)
  lathe('r',[(.62,.10),(.66,.30),(.74,.36),(.88,.30),(1.0,.08),(1.02,0)],mat('r',(.55,.52,.47),1,.3,rust=.15,bump=.1,scale=6))
  m=mat('j',(1,.72,0) if on else (.10,.075,.012),0,.15,emit=2.2 if on else 0,coat=1)
  lathe('j',[(0,.42),(.2,.40),(.4,.32),(.55,.2),(.66,.05)],m)
  render(OUT+('lamp1' if on else 'lamp0')+'.png')
def cap(kind):
  # Tastenkappe fuer border-image: 160x96, Radius
  s=reset(240,144,ortho=2.5,samples=128);studio(.95)
  col={'cap':(.055,.055,.058),'capd':(.03,.03,.032),'capy':(.95,.60,0)}[kind]
  m=mat('c',col,0 if kind=='capy' else .25,.42,rust=.0 if kind=='capy' else .07,bump=.06,scale=7,emit=.06 if kind=='capy' else 0,coat=.3)
  h=.10 if kind=='capd' else .22
  # Mulde
  prism('well',rrect(2.46,1.46,.20),-.12,-.02,mat('w',(.012,.011,.01),.3,.6),smooth=False,bevel=.02)
  n=10;pts=rrect(2.30,1.30,.17,n);inn=rrect(2.10,1.10,.13,n)
  P=len(pts);v=[(x,y,0) for x,y in pts]+[(x*.995,y*.99,h*.72) for x,y in pts]+[(x,y,h) for x,y in inn]
  f=[(i,(i+1)%P,P+(i+1)%P,P+i) for i in range(P)]+[(P+i,P+(i+1)%P,2*P+(i+1)%P,2*P+i) for i in range(P)]+[tuple(range(2*P,3*P))]
  mesh('cap',v,f,m,smooth=False,bevel=.022,seg=4)
  render(OUT+kind+'.png')
def play():
  s=reset(256,256,ortho=2.3,samples=128);studio(1)
  lathe('r',[(.74,.05),(.76,.26),(.84,.32),(.95,.27),(1.03,.08),(1.05,0)],mat('r',(.5,.46,.42),1,.33,rust=.35,bump=.2,scale=4),120)
  lathe('b',[(0,.20),(.35,.21),(.6,.26),(.68,.25),(.72,.18),(.72,0)],mat('b',(.03,.03,.032),.3,.35,bump=.05,scale=9,coat=.3),120)
  render(OUT+'play.png')
def playl(on):
  # Signalleuchte: Fresnel-Linse im genieteten Stahlring
  s=reset(384,384,ortho=2.5,samples=160);studio(1)
  lathe('r',[(.80,.05),(.82,.34),(.87,.42),(.98,.42),(1.08,.30),(1.14,.08),(1.16,0)],mat('r',(.42,.37,.32),1,.34,rust=.42,bump=.22,scale=3.5),160)
  for k in range(6):
    a=math.radians(30+60*k);o=lathe('sc',[(0,.07),(.03,.065),(.05,.04),(.056,0)],mat('sc',(.7,.66,.6),1,.3,rust=.2,scale=20),24);o.location=(.975*math.cos(a),.975*math.sin(a),.40)
  lathe('refl',[(0,.02),(.80,.10)],mat('refl',(1,.62,0) if on else (.30,.20,.03),.0,.4,emit=1.5 if on else .12),96)
  pr=[]
  R=.80
  for i in range(97):
    r=R*i/96;dome=.50*math.sqrt(max(0,1-(r/R)**2*.82));saw=((r/R*8)%1)*.050 if r>.16 else 0
    pr.append((r,dome+saw))
  m=mat('lens',(1,.66,.02) if on else (.95,.55,.03),0,.10,emit=.16 if on else 0,coat=1)
  b=m.node_tree.nodes['Principled BSDF'];b.inputs['Transmission Weight'].default_value=.35 if on else .75;b.inputs['IOR'].default_value=1.35
  lathe('lens',pr,m,160)
  render(OUT+('playon' if on else 'playoff')+'.png')
def wheel():
  s=reset(420,420,ortho=2.3,samples=128)
  area((0,0,9),500,7);area((-3,4,6),200,3)
  red=mat('w',(.95,.60,0),.0,.35,rust=.30,bump=.2,scale=4,coat=.3)
  st=mat('s',(.4,.37,.33),1,.4,rust=.4,bump=.25,scale=4)
  # Torus als Kranz mit Griffmulden
  N=200;M=20;v=[];f=[]
  for i in range(N):
    a=2*math.pi*i/N;r0=.86+.03*math.cos(a*10)
    for j in range(M):
      b=2*math.pi*j/M;r=.135+.018*math.cos(a*10);v.append(((r0+r*math.cos(b))*math.cos(a),(r0+r*math.cos(b))*math.sin(a),.12+r*math.sin(b)))
  for i in range(N):
    for j in range(M):f.append((i*M+j,((i+1)%N)*M+j,((i+1)%N)*M+(j+1)%M,i*M+(j+1)%M))
  mesh('t',v,f,red)
  for k in range(5):
    a=math.radians(90+72*k);o=prism('sp',[(.14,-.075),(.8,-.05),(.8,.05),(.14,.075)],-.02,.12,red,smooth=False,bevel=.03);o.rotation_euler=(0,0,a)
  lathe('hub',[(0,.26),(.10,.26),(.17,.24),(.24,.16),(.26,0)],red,64)
  nut=prism('nut',[(.12*math.cos(math.radians(60*k)),.12*math.sin(math.radians(60*k))) for k in range(6)],.2,.34,st,smooth=False,bevel=.015)
  # Markierung am Kranz oben
  o=lathe('mk',[(0,.06),(.05,.055),(.075,.03),(.08,0)],mat('mk',(.02,.02,.02),0,.4),32);o.location=(0,.86,.25)
  render(OUT+'wheel.png')
def frame():
  s=reset(1500,600,ortho=5.0,samples=96);area((-6,8,9),1500,3,(1,.95,.86));area((6,-5,8),380,5,(.7,.82,1));area((0,8,5),320,6)
  m=mat('m',(.36,.30,.25),.9,.42,rust=.50,bump=.32,scale=2.6)
  # Winkelstahl-Rahmen: aussen Fase, oben Flaeche, innen Kante
  def ring(prof):
    v=[];f=[];n=4
    for r,z in prof:
      for x,y in((1,1),(-1,1),(-1,-1),(1,-1)):v.append((x*(r+1.5),y*r,z))
    for j in range(len(prof)-1):
      for i in range(4):f.append((j*4+i,(j+1)*4+i,(j+1)*4+(i+1)%4,j*4+(i+1)%4))
    return mesh('f',v,f,m,smooth=False,bevel=.012,seg=3)
  ring([(.995,-.02),(.985,.07),(.955,.10),(.86,.10),(.835,.075),(.825,-.05)])
  shadowcatcher(3,-.05)
  render(OUT+'frame.png')
def pcb():
  random.seed(7);W,H=6.0,2.2
  s=reset(1200,440,ortho=6.0,samples=96);studio(1.5);area((-6,6,6),700,2,(1,.95,.85))
  g=mat('g',(.012,.075,.035),0,.42,bump=.06,scale=9,coat=.35)
  mesh('pcb',[(-3.1,-1.2,0),(3.1,-1.2,0),(3.1,1.2,0),(-3.1,1.2,0)],[(0,1,2,3)],g)
  tr=mat('tr',(.02,.13,.06),0,.35,coat=.4);so=mat('so',(.75,.73,.7),1,.25);cu=mat('cu',(.75,.45,.15),1,.3)
  bk=mat('bk',(.015,.015,.016),0,.45,bump=.05,scale=12);al=mat('al',(.75,.75,.78),1,.28);bl=mat('bl',(.02,.05,.16),0,.35,coat=.4);be=mat('be',(.6,.42,.22),0,.45,coat=.3);ye=mat('ye',(.85,.5,.02),0,.4);wh=mat('wh',(.6,.6,.56),0,.5)
  G=.1
  def seg(x0,y0,x1,y1,wd=.028):
    dx,dy=x1-x0,y1-y0;l=math.hypot(dx,dy) or 1;nx,ny=-dy/l*wd/2,dx/l*wd/2
    prism('t',[(x0+nx,y0+ny),(x0-nx,y0-ny),(x1-nx,y1-ny),(x1+nx,y1+ny)][::-1],0,random.uniform(.006,.016),tr,smooth=False)
  def pad(x,y,r=.04):
    o=lathe('p',[(0,.035),(r*.5,.03),(r,.004)],so,16);o.location=(x,y,0)
  for _ in range(110):
    x=random.randint(-29,29)*G;y=random.randint(-11,11)*G;pad(x,y,.032)
    for k in range(random.randint(1,3)):
      dx,dy=random.choice([(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)]);n=random.randint(2,7)*G
      seg(x,y,x+dx*n,y+dy*n);x+=dx*n;y+=dy*n
    pad(x,y,.03)
  occ=[]
  def free(x,y,w,h):
    if abs(x)+w>3 or abs(y)+h>1.1:return False
    for a,b,c,d in occ:
      if abs(x-a)<w+c+.05 and abs(y-b)<h+d+.05:return False
    occ.append((x,y,w,h));return True
  def put(fn,w,h,n):
    c=0
    for _ in range(400):
      if c>=n:break
      x=random.uniform(-3,3);y=random.uniform(-1.1,1.1)
      if free(x,y,w,h):fn(x,y);c+=1
  def ic(x,y):
    o=prism('ic',rrect(.62,.30,.02,2),.05,.17,bk,smooth=False,bevel=.012);o.location=(x,y,0)
    for k in range(6):
      for q in(-1,1):
        l=prism('l',rrect(.045,.12,.008,1),.0,.07,so,smooth=False,bevel=.01);l.location=(x-.25+.1*k,y+q*.19,0)
    d=lathe('dot',[(0,.002),(.02,.002)],wh,12);d.location=(x-.25,y-.08,.171)
  def elko(x,y):
    r=random.choice([.12,.15,.17]);m=random.choice([bk,bl])
    o=lathe('e',[(0,.40),(r*.72,.40),(r*.86,.41),(r*.98,.38),(r,.33),(r,0)],m,40);o.location=(x,y,0)
    t=lathe('et',[(0,.405),(r*.74,.404)],al,40);t.location=(x,y,.004)
    for a in(0,90):
      c=prism('x',[(-r*.6,-.006),(r*.6,-.006),(r*.6,.006),(-r*.6,.006)],0,.004,bk,smooth=False);c.location=(x,y,.408);c.rotation_euler=(0,0,math.radians(a+45))
  def res(x,y,ang=None):
    ang=random.choice([0,90]) if ang is None else ang
    pf=[(0,-.16),(.045,-.16),(.055,-.12),(.043,-.08),(.043,.08),(.055,.12),(.045,.16),(0,.16)]
    e=bpy.data.objects.new('e',None);bpy.context.scene.collection.objects.link(e)
    o=lathe('r',pf,be,24);o.parent=e
    for z,c in((-.1,ye),(-.045,bk),(.01,mat('rr',(.5,.03,.02),0,.4)),(.1,cu)):
      b=lathe('b',[(.0565 if abs(z)>.07 else .0455,z-.012),(.0565 if abs(z)>.07 else .0455,z+.012)],c,24);b.parent=e
    w_=lathe('w',[(.009,-.27),(.009,.27)],so,8);w_.parent=e
    e.location=(x,y,.06);e.rotation_euler=(math.pi/2,0,math.radians(ang))
    a=math.radians(ang)
    for q in(-1,1):pad(x-math.sin(a)*q*.27,y+math.cos(a)*q*.27,.045)
  def ker(x,y):
    o=lathe('k',[(0,.10),(.06,.09),(.095,.05),(.10,0)],ye,24);o.location=(x,y,.02);o.scale=(1,.45,1.6)
  def smd(x,y):
    o=prism('s',rrect(.13,.07,.005,1),0,.05,bk,smooth=False,bevel=.006);o.location=(x,y,0)
    for q in(-1,1):
      a=prism('s',rrect(.035,.08,.005,1),0,.055,so,smooth=False,bevel=.006);a.location=(x+q*.06,y,0)
  put(ic,.34,.26,5);put(res,.24,.24,14);put(elko,.18,.18,13);put(ker,.11,.07,14);put(smd,.1,.06,36)
  render(OUT+'pcb.png')
{'playon':lambda:playl(1),'playoff':lambda:playl(0),'frame':frame,'knob':knob,'rivet':rivet,'gauge':gauge,'lamp0':lambda:lamp(0),'lamp1':lambda:lamp(1),'cap':lambda:cap('cap'),'capd':lambda:cap('capd'),'capy':lambda:cap('capy'),'play':play,'wheel':wheel,'pcb':pcb}[w]()
