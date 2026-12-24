import numpy as np,cv2,sys
b=open('crush.raw','rb').read();n,n1,nt,t1,FR,_=np.frombuffer(b,np.int32,6);o=24
uv=np.frombuffer(b,np.float32,n*2,o).reshape(-1,2);o+=n*8;tri=np.frombuffer(b,np.int32,nt*3,o).reshape(-1,3);o+=nt*12;wl=np.frombuffer(b,np.float32,FR*3,o).reshape(-1,3);o+=FR*12;P=np.frombuffer(b,np.float32,n*FR*3,o).reshape(FR,n,3)
tex=cv2.resize(cv2.imread('screenshot.png')[:820,:1180],(1180,820))
def ren(p,yaw,pit):
  a,c=np.radians(yaw),np.radians(pit);Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]);Rx=np.array([[1,0,0],[0,np.cos(c),-np.sin(c)],[0,np.sin(c),np.cos(c)]])
  q=p@(Rx@Ry).T;T=q[tri];nr=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-6
  L=np.array([-.45,.6,.66]);sh=.25+.85*np.abs(nr@L);z=T[:,:,2].mean(1);im=np.zeros((600,800,3),np.uint8)
  cu=uv[tri].mean(1);col=tex[np.clip(((1-cu[:,1])*820).astype(int),0,819),np.clip((cu[:,0]*1180).astype(int),0,1179)].astype(float)+25
  col[t1:]=(45,60,80)
  k=1100/(1100-T[:,:,2]);xy=np.stack([400+T[:,:,0]*k*.6,300-T[:,:,1]*k*.6],-1)
  for i in np.argsort(z):cv2.fillConvexPoly(im,np.round(xy[i]*16).astype(np.int32),tuple(np.clip(col[i]*sh[i],0,255)),cv2.LINE_AA,4)
  return im
fr=[8,24,40,54,64,74,84,99];ims=[ren(P[f],28*min(1,f/40),14*min(1,f/40)) for f in fr];ims.append(ren(P[-1],140,14))
cv2.imwrite('vorschau.png',np.vstack([np.hstack(ims[i:i+3]) for i in(0,3,6)])[::2,::2])
