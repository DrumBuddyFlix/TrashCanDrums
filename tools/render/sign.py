import os;HERE=os.path.dirname(os.path.abspath(__file__));os.makedirs(HERE+'/out',exist_ok=True)
from lib import *
import sys
which=sys.argv[1];sc=float(sys.argv[2]) if len(sys.argv)>2 else 1
s=reset(int(560*sc),int(580*sc),ortho=2.95,samples=110,loc=(0,0,0))
cam=s.camera;cam.data.type='PERSP';cam.data.lens=85
tgt=Vector((.13,.12,.1));cam.location=Vector((-.7,-1.0,9));
from mathutils import Matrix
zz=(cam.location-tgt).normalized();xx=Vector((0,1,0)).cross(zz).normalized();yy=zz.cross(xx)
cam.matrix_world=Matrix.Translation(cam.location)@Matrix((xx,yy,zz)).transposed().to_4x4()
cam.data.sensor_width=36;import math
cam.data.lens=36/(2*math.tan(math.atan(1.5/9.1)))
studio(.8)
area((-1.5,3,8),120,1,(1,1,1))
# Schild
octa=[(math.cos(math.radians(22.5+45*k)),math.sin(math.radians(22.5+45*k))) for k in range(8)]
edge=mat('edge',(.62,.58,.5),.2,.5,rust=.5,bump=.2,scale=3)
face=mat('face',(.6,.04,.03),0,.38,rust=.33,bump=.18,scale=1.9,coat=.25,seed=3.3)
n=face.node_tree.nodes;L=face.node_tree.links
img=n.new('ShaderNodeTexImage');img.image=bpy.data.images.load(HERE+'/sign_col.png')
tc=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(.5,.5,0);mp.inputs['Scale'].default_value=(.5,.5,1);L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],img.inputs[0])
L.new(img.outputs[0],n[face['mix']].inputs[6])
pl=prism('sign',octa,-.045,0,edge,smooth=False,bevel=.018)
inner=[(x*.985,y*.985) for x,y in octa];fc=prism('face',inner,-.01,.004,face,smooth=False,bevel=.004)
post=prism('post',rrect(.2,2.2,.03),-.16,-.05,mat('post',(.35,.34,.32),.8,.45,rust=.35,bump=.2,scale=5),smooth=False,bevel=.01);post.location=(0,-.55,0)
for y in(.8,-.8):
  b=lathe('bolt',[(0,.06),(.03,.058),(.05,.04),(.055,.004),(.075,.004),(.075,-.01)],mat('bolt',(.5,.48,.45),1,.35,rust=.3,scale=14),32);b.location=(0,y,.004)
# Helm: eine geschlossene Schale -> Kuppel und Krempe sind EIN Netz
hy=mat('hat',(.92,.55,.0),0,.32,rust=.0,bump=.05,scale=4,coat=.6)
hh=mat('hat2',(.95,.56,.0),0,.27,rust=.12,bump=.06,scale=7,coat=.5,seed=9)
N=144
prof=[(0,1.0),(.18,.985),(.36,.925),(.54,.82),(.7,.665),(.82,.48),(.90,.28),(.945,.1),(.96,.03)]  # r,z Kuppel
v=[];f=[]
def brim(a): # Krempenbreite: rundum schmal, vorne Schirm (a=0 -> +x)
  c=max(0,math.cos(a));return .13+.36*c**1.6
rows=len(prof)+5
for i in range(N):
  a=2*math.pi*i/N;ca,sa=math.cos(a),math.sin(a)
  ribs=sum(math.exp(-(((sa*1.0-off)/.05)**2)) for off in(0,.30,-.30))
  for r,z in prof:
    # Laengsrippen ueber den Scheitel
    y=r*sa;w=sum(h*math.exp(-((y-o)/.055)**4) for o,h in((0,.11),(.28,.075),(-.28,.075)))*min(1,max(0,(z-.12)/.3))
    k=1+w*.55
    v.append((r*ca*1.12*k,r*sa*.94,z*.80*(1+w)))
  b=brim(a);dr=.11*max(0,ca)**1.5
  R0=.96
  for t,zz in((.12,.005),(.45,-.015),(.85,-.03),(1,-.045),(1.0,-.075)):
    R=R0+b*t;v.append((R*ca*1.12 if ca<0 else (R0*1.12+b*t*1.05)*ca,R*sa*.94,zz-dr*t))
P=rows
for i in range(N):
  for j in range(P-1):
    f.append((i*P+j,((i+1)%N)*P+j,((i+1)%N)*P+j+1,i*P+j+1))
hat=mesh('hat',v,f,hh,solid=.035,sub=1)
# Innenband
band=lathe('band',[(.90,.10),(.88,-.02),(.86,-.02),(.86,.10)],mat('band',(.03,.03,.03),0,.8),96);band.scale=(1.1,.93,1)
import mathutils
e=bpy.data.objects.new('e',None);s.collection.objects.link(e)
hat.parent=e;band.parent=e
e.scale=(.50,)*3
# Helm-Hochachse zeigt nach oben rechts und leicht zum Betrachter; Schirm nach unten rechts
up=Vector((.40,.78,.50)).normalized()
front=Vector((-.12,-.52,.85));front=(front-up*front.dot(up)).normalized()
side=up.cross(front)
M=mathutils.Matrix((front,side,up)).transposed().to_4x4()
e.matrix_world=mathutils.Matrix.Translation(Vector((.67,.76,.10)))@M@mathutils.Matrix.Scale(.56,4)
sign=[pl,fc,post]+[o for o in s.objects if o.name.startswith('bolt')]
if which=='sign':
  for o in(hat,band):o.visible_camera=False
elif which=='hat':
  for o in sign:o.is_holdout=True
render(f'{HERE}/out/{which}.png')
