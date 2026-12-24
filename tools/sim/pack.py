import numpy as np,gzip,base64
b=open('crush.raw','rb').read();n,n1,nt,t1,FR,_=np.frombuffer(b,np.int32,6);o=24
uv=np.frombuffer(b,np.float32,n*2,o);o+=n*8;tri=np.frombuffer(b,np.int32,nt*3,o);o+=nt*12;wl=np.frombuffer(b,np.float32,FR*3,o);o+=FR*12
P=np.frombuffer(b,np.float32,n*FR*3,o).reshape(FR,n,3);assert np.isfinite(P).all()
Q=np.round(P*6).astype(np.int32)
d=Q.copy();d[1]-=Q[0];d[2:]=Q[2:]-2*Q[1:-1]+Q[:-2]
d=np.ascontiguousarray(d.transpose(0,2,1));d=np.diff(d,axis=2,prepend=0);assert abs(d).max()<32767
z=((d<<1)^(d>>31)).astype(np.uint16).reshape(-1)
hd=np.array([n,n1,nt,t1,FR,6],np.int32).tobytes()
raw=hd+wl.tobytes()+uv.tobytes()+tri.astype(np.uint16).tobytes()+(z&255).astype(np.uint8).tobytes()+(z>>8).astype(np.uint8).tobytes()
g=gzip.compress(raw,9);print(len(raw)/1e6,len(g)/1e6)
open('../../js/crush-data.js','w').write("/* TrashCan Drums: vorab berechnete Blech-Simulation der Schrottpresse (Quelle: sim/crush.c) */\nwindow.CRUSH64='"+base64.b64encode(g).decode()+"';\n")
