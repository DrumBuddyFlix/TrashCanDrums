import bpy,math,sys
from mathutils import Vector
def reset(w,h,ortho=2.2,samples=96,loc=(0,0,10),rot=(0,0,0),persp=None):
  bpy.ops.wm.read_factory_settings(use_empty=True)
  s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=samples;s.cycles.use_denoising=True
  s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=True
  s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
  s.view_settings.view_transform='Standard';s.view_settings.look='Medium High Contrast'
  s.cycles.max_bounces=6
  c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;o.location=loc;o.rotation_euler=rot
  if persp: c.lens=persp
  else: c.type='ORTHO';c.ortho_scale=ortho
  w_=bpy.data.worlds.new('w');s.world=w_;w_.use_nodes=True
  bg=w_.node_tree.nodes['Background'];bg.inputs[0].default_value=(.55,.6,.7,1);bg.inputs[1].default_value=.35
  return s
def area(loc,power,size,col=(1,1,1),target=(0,0,0)):
  l=bpy.data.lights.new('l','AREA');l.energy=power;l.size=size;l.color=col
  o=bpy.data.objects.new('l',l);bpy.context.scene.collection.objects.link(o);o.location=loc
  o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def studio(k=1):
  area((-4,5,7),520*k,2.2,(1,.95,.86));area((5,-3,6),110*k,4,(.7,.82,1));area((0,7,3),150*k,3,(1,1,1))
def mat(name,col,metal=0,rough=.5,rust=0,bump=0,scale=6,emit=0,wear=None,coat=0,seed=0):
  m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;b=n['Principled BSDF']
  b.inputs['Base Color'].default_value=(*col,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
  if coat:b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12
  if emit:b.inputs['Emission Color'].default_value=(*col,1);b.inputs['Emission Strength'].default_value=emit
  tc=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(seed,seed*1.7,seed*.3);L.new(tc.outputs['Object'],mp.inputs[0])
  if rust:
    nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=scale;nz.inputs['Detail'].default_value=12;nz.inputs['Roughness'].default_value=.68;L.new(mp.outputs[0],nz.inputs[0])
    r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.62-rust*.28;r.color_ramp.elements[1].position=.66-rust*.28;L.new(nz.outputs[0],r.inputs[0])
    nz2=n.new('ShaderNodeTexNoise');nz2.inputs['Scale'].default_value=scale*5;nz2.inputs['Detail'].default_value=8;L.new(mp.outputs[0],nz2.inputs[0])
    rc=n.new('ShaderNodeValToRGB');rc.color_ramp.elements[0].color=(.035,.012,.006,1);rc.color_ramp.elements[1].color=(.32,.1,.025,1);rc.color_ramp.elements[0].position=.35;rc.color_ramp.elements[1].position=.65;L.new(nz2.outputs[0],rc.inputs[0])
    mx=n.new('ShaderNodeMix');mx.data_type='RGBA';L.new(r.outputs[0],mx.inputs[0]);mx.inputs[6].default_value=(*col,1);L.new(rc.outputs[0],mx.inputs[7]);L.new(mx.outputs[2],b.inputs['Base Color']);m['mix']=mx.name
    mm=n.new('ShaderNodeMix');L.new(r.outputs[0],mm.inputs[0]);mm.inputs[2].default_value=metal;mm.inputs[3].default_value=0;L.new(mm.outputs[0],b.inputs['Metallic'])
    mr=n.new('ShaderNodeMix');L.new(r.outputs[0],mr.inputs[0]);mr.inputs[2].default_value=rough;mr.inputs[3].default_value=.9;L.new(mr.outputs[0],b.inputs['Roughness'])
  if bump:
    nb=n.new('ShaderNodeTexNoise');nb.inputs['Scale'].default_value=scale*2.5;nb.inputs['Detail'].default_value=10;L.new(mp.outputs[0],nb.inputs[0])
    bu=n.new('ShaderNodeBump');bu.inputs['Strength'].default_value=bump;bu.inputs['Distance'].default_value=.05;L.new(nb.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal'])
  return m
def mesh(name,v,f,m=None,smooth=True,bevel=0,seg=3,sub=0,solid=0):
  me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o)
  if m:me.materials.append(m)
  if smooth:me.shade_smooth()
  if solid:x=o.modifiers.new('s','SOLIDIFY');x.thickness=solid
  if bevel:x=o.modifiers.new('b','BEVEL');x.width=bevel;x.segments=seg;x.limit_method='ANGLE';x.harden_normals=True
  if sub:x=o.modifiers.new('u','SUBSURF');x.levels=sub;x.render_levels=sub
  return o
def lathe(name,prof,m,N=96,**k):
  v=[];f=[]
  for i in range(N):
    a=2*math.pi*i/N
    for r,z in prof:v.append((r*math.cos(a),r*math.sin(a),z))
  P=len(prof)
  for i in range(N):
    for j in range(P-1):
      f.append((i*P+j,((i+1)%N)*P+j,((i+1)%N)*P+j+1,i*P+j+1))
  o=mesh(name,v,f,m,**k);return o
def prism(name,pts,z0,z1,m,**k):
  n=len(pts);v=[(x,y,z0) for x,y in pts]+[(x,y,z1) for x,y in pts]
  f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
  return mesh(name,v,f,m,**k)
def rrect(w,h,r,n=8):
  p=[]
  for cx,cy,a0 in [(w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)]:
    for i in range(n+1):
      a=math.radians(a0+90*i/n);p.append((cx+r*math.cos(a),cy+r*math.sin(a)))
  return p
def render(path):
  bpy.context.scene.render.filepath=path;bpy.ops.render.render(write_still=True)
def shadowcatcher(size=6,z=0):
  o=mesh('sc',[(-size,-size,z),(size,-size,z),(size,size,z),(-size,size,z)],[(0,1,2,3)]);o.is_shadow_catcher=True;return o
