/* TrashCan Drums – 3D-Schrottpresse (three.js)
   Der ganze Bildschirm wird eingefroren, zu Blech und in einer Kammer zum Klotz gepresst.
   Die Verformung ist vorab berechnet (crush-data.js, Quelle sim/crush.c) und wird hier nur abgespielt.
   Einheit = 1 CSS-Pixel, z zeigt zum Betrachter, der Bildschirm liegt bei z=0. Alles ist eine reine Funktion der Zeit t (Sekunden). */
(function(){
'use strict';
const T3=window.THREE;if(!T3)return;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,u)=>a+(b-a)*u,sat=v=>clamp(v,0,1);
const ss=(a,b,t)=>{const u=sat((t-a)/(b-a));return u*u*(3-2*u);};
const out3=u=>1-Math.pow(1-sat(u),3),in3=u=>Math.pow(sat(u),3);
const creep=(u,n,k)=>{u=sat(u);const e=u*u*(3-2*u)*.6+u*.4;return e-Math.sin(e*Math.PI*2*n)/(Math.PI*2*n)*k;}; // ruckelt wie echte Hydraulik
const h1=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const h3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);};
function noise(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 const L=(a,b,t)=>a+(b-a)*t;return L(L(L(h3(i,j,k),h3(i+1,j,k),u),L(h3(i,j+1,k),h3(i+1,j+1,k),u),v),L(L(h3(i,j,k+1),h3(i+1,j,k+1),u),L(h3(i,j+1,k+1),h3(i+1,j+1,k+1),u),v),w);}
const tri=f=>Math.abs(2*(f-Math.floor(f))-1); // scharfe Knicke statt weicher Wellen

/* ---------- Schnappschuss: die sichtbare Oberfläche auf ein Canvas malen ---------- */
function snapshot(root,A,scale){
 const RR=root.getBoundingClientRect(),R={left:0,top:0,width:innerWidth,height:innerHeight,right:innerWidth,bottom:innerHeight},cv=document.createElement('canvas');cv.width=Math.round(R.width*scale);cv.height=Math.round(R.height*scale);
 const c=cv.getContext('2d'),base=()=>c.setTransform(scale,0,0,scale,-R.left*scale,-R.top*scale);base();
 const rr=(x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();};
 const nine=(im,x,y,w,h,s,b)=>{const W=im.width,H=im.height;b=Math.min(b,w/2,h/2);const X=[0,s,W-s,W],Y=[0,s,H-s,H],P=[x,x+b,x+w-b,x+w],Q=[y,y+b,y+h-b,y+h];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const dw=P[i+1]-P[i],dh=Q[j+1]-Q[j];if(dw>0&&dh>0)c.drawImage(im,X[i],Y[j],X[i+1]-X[i],Y[j+1]-Y[j],P[i],Q[j],dw,dh);}};
 const tile=(im,r,w)=>{const h=im.height*w/im.width;c.save();c.beginPath();c.rect(r.left,r.top,r.width,r.height);c.clip();for(let y=r.top;y<r.bottom;y+=h)for(let x=r.left;x<r.right;x+=w)c.drawImage(im,x,y,w,h);c.restore();};
 const hole=(r,rad)=>{rr(r.left,r.top,r.width,r.height,rad);c.fillStyle='#0b0a08';c.fill();};
 {/* Riffelblech wie im Seitenhintergrund: 38° gedreht, abgedunkelt */const S=1.6*Math.max(R.width,R.height),h=A.riff.height*378/A.riff.width;c.save();c.translate(R.width/2,R.height/2);c.rotate(38*Math.PI/180);for(let y=-S/2;y<S/2;y+=h)for(let x=-S/2;x<S/2;x+=378)c.drawImage(A.riff,x,y,378.5,h+.5);c.restore();c.fillStyle='#00000059';c.fillRect(0,0,R.width,R.height);}
 c.save();c.shadowColor='#000';c.shadowBlur=30*scale;c.shadowOffsetY=14*scale;rr(RR.left,RR.top,RR.width,RR.height,12);c.fillStyle='#0c0c0c';c.fill();c.restore();
 const logo=new Path2D((document.querySelector('#hs path')||{getAttribute:()=>''}).getAttribute('d'));
 const visit=el=>{
  if(el.nodeType===3){const s=el.textContent.trim();if(!s)return;const p=el.parentElement,cs=getComputedStyle(p),rg=document.createRange();rg.selectNodeContents(el);const r=rg.getBoundingClientRect();if(!r.width)return;
   const host=p.closest('.vfd,.rn');c.save();if(host){const q=host.getBoundingClientRect();c.beginPath();c.rect(q.left,q.top,q.width,q.height);c.clip();}
   c.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;c.fillStyle=cs.color;c.textBaseline='middle';c.fillText(cs.textTransform==='uppercase'?s.toUpperCase():s,r.left,r.top+r.height/2);c.restore();return;}
  if(el.nodeType!==1)return;
  const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')return;
  const r=el.getBoundingClientRect(),m=q=>el.matches(q);if(r.height&&(r.bottom<-80||r.top>innerHeight+80))return;const cx=r.left+r.width/2,cy=r.top+r.height/2;
  if(m('.bgtags,.crum,.scrapped'))return;
  if(m('.rv6')){c.save();c.shadowColor='#000';c.shadowBlur=18*scale;c.shadowOffsetY=8*scale;c.fillStyle='#333';c.fillRect(r.left,r.top,r.width,r.height);c.restore();tile(A.plate,r,958);const b=parseFloat(cs.borderTopWidth)||14;
   const f=A.frame,k=b/41;/* Rahmen: Seiten gekachelt */const w=(f.width-82)*k,h=(f.height-82)*k;for(let x=r.left+b;x<r.right-b;x+=w){const d=Math.min(w,r.right-b-x);c.drawImage(f,41,0,d/k,41,x,r.top,d,b);c.drawImage(f,41,f.height-41,d/k,41,x,r.bottom-b,d,b);}
   for(let y=r.top+b;y<r.bottom-b;y+=h){const d=Math.min(h,r.bottom-b-y);c.drawImage(f,0,41,41,d/k,r.left,y,b,d);c.drawImage(f,f.width-41,41,41,d/k,r.right-b,y,b,d);}
   [[0,0,r.left,r.top],[1,0,r.right-b,r.top],[0,1,r.left,r.bottom-b],[1,1,r.right-b,r.bottom-b]].forEach(([i,j,x,y])=>c.drawImage(f,i?f.width-41:0,j?f.height-41:0,41,41,x,y,b,b));
   [[r.left-1,r.top-1],[r.right-16,r.top-1],[r.left-1,r.bottom-16],[r.right-16,r.bottom-16],[cx-8,r.top-1],[cx-8,r.bottom-16]].forEach(([x,y])=>c.drawImage(A.rivet,x,y,17,17));}
  else if(m('img')){const iw=el.naturalWidth,ih=el.naturalHeight,k=Math.max(r.width/iw,r.height/ih),sw=r.width/k,sh=r.height/k;c.drawImage(el,(iw-sw)/2,(ih-sh)*.45,sw,sh,r.left,r.top,r.width,r.height);return;}
  else if(m('svg.btitle')){const k=Math.min(r.width/1000,r.height/176);c.save();c.translate(r.left+26*k,r.top+150*k);c.rotate(-8*Math.PI/180);c.font=`${96*k}px "Saira Stencil One",Impact,sans-serif`;c.textBaseline='alphabetic';c.fillStyle='#f3efe6';c.fillText('TrashCan ',0,0);const w=c.measureText('TrashCan ').width;c.fillStyle='#ffe600';c.fillText('Drums',w,0);c.restore();return;}
  else if(m('svg.stk')){rr(r.left,r.top,r.width,r.height,6);c.fillStyle='#070707';c.fill();c.save();const k=r.width*.85/515;c.translate(r.left+r.width*.075-26*k,cy-97*k-10*k);c.scale(k,k);c.fillStyle='#ffe600';c.fill(logo,'evenodd');c.restore();return;}
  else if(m('.stopsign')){const w=el.offsetWidth,h=el.offsetHeight;c.save();c.shadowColor='#000';c.shadowBlur=14*scale;c.shadowOffsetY=8*scale;c.translate(cx,cy);c.rotate(-5*Math.PI/180);c.drawImage(A.sign,-w/2,-h/2,w,h);c.restore();return;}
  else if(m('.play'))c.drawImage(A.playoff,r.left,r.top,r.width,r.height);
  else if(m('.lamp')){c.drawImage(el.getAttribute('aria-pressed')==='true'?A.lamp1:A.lamp0,r.left,r.top,r.width,r.height);return;}
  else if(m('.knob')){const p=parseFloat(el.style.getPropertyValue('--p'))||0,ra=r.width/2,a0=Math.PI*.75;c.lineWidth=ra*.14;c.beginPath();c.arc(cx,cy,ra*.92,a0,a0+Math.PI*1.5);c.strokeStyle='#0c0a08';c.stroke();c.beginPath();c.arc(cx,cy,ra*.92,a0,a0+Math.PI*1.5*p);c.strokeStyle='#ffe600';c.stroke();const q=ra*.84;c.drawImage(A.knob,cx-q,cy-q,q*2,q*2);c.save();c.translate(cx,cy);c.rotate((-135+270*p)*Math.PI/180);c.fillStyle='#1a1200';c.fillRect(-q*.09,-q*.75,q*.18,q*.55);c.restore();return;}
  else if(m('.gauge')){c.drawImage(A.gauge,r.left,r.top,r.width,r.height);}
  else if(m('.pcb')){c.save();rr(r.left,r.top,r.width,r.height,4);c.clip();const h=250,w=A.pcb.width*h/A.pcb.height,o=parseFloat(cs.getPropertyValue('--px'))||0;for(let y=r.top;y<r.bottom;y+=h)for(let x=r.left+o;x<r.right;x+=w)c.drawImage(A.pcb,x,y,w,h);c.fillStyle=el.closest('.off')?'#000000a0':'#00000070';c.fillRect(r.left,r.top,r.width,r.height);c.restore();}
  else if(m('canvas')){try{c.drawImage(el,r.left,r.top,r.width,r.height);}catch(e){}return;}
  else if(m('.seg,.vtabs,.vfdbox'))hole(r,7);
  else if(m('.vfd,.kn output,.mlab,.pnote,.adisp,.alabs .sep')){hole(r,4);}
  else if(m('.grid')){const b=getComputedStyle(el,'::before'),l=parseFloat(b.left)||0;hole({left:r.left+l,top:r.top,width:r.width-l,height:r.height},8);}
  else if(m('.cell,.acell')){let f='#16140e',g=0;if(m('.a1,.acell.on:not(.lane)')){f='#ffe21a';g=10;}else if(m('.b1,.acell.lane.on')){f='#5fd4ea';g=10;}else if(m('.a2'))f='#5e4e00';else if(m('.b2'))f='#0c4a57';c.save();if(g){c.shadowColor=f;c.shadowBlur=g*scale;}rr(r.left,r.top,r.width,r.height,3);c.fillStyle=f;c.fill();c.restore();if(!m('.acell'))return;}
  if(m('.btn,.rn,.mb,.fxopen,.pats button[data-pat],.bpm button,.vbtn,.seg button[aria-checked=true],.vtabs button[aria-pressed=true]'))nine(m('.vtabs button,.mb.solo[aria-pressed=true],.pats button[aria-pressed=true]')?A.capy:A.cap,r.left,r.top,r.width,r.height,30,10);
  if(m('input,select')){if(m('[type=checkbox]')){rr(r.left,r.top,r.width,r.height,3);c.fillStyle='#ffe600';c.fill();return;}hole(r,5);c.font=`${cs.fontSize} ${cs.fontFamily}`;c.fillStyle=cs.color;c.textAlign='center';c.textBaseline='middle';c.fillText(el.value,cx,cy);c.textAlign='start';return;}
  if(el.ownerSVGElement&&/^(path|circle|rect)$/.test(el.tagName)){const M=el.getScreenCTM&&el.getScreenCTM();if(!M)return;c.save();c.transform(M.a,M.b,M.c,M.d,M.e,M.f);const n=k=>+el.getAttribute(k)||0;let P;if(el.tagName==='path')P=new Path2D(el.getAttribute('d'));else{P=new Path2D();if(el.tagName==='circle')P.arc(n('cx'),n('cy'),n('r'),0,7);else P.rect(n('x'),n('y'),n('width'),n('height'));}
   if(cs.fill!=='none'){c.fillStyle=cs.fill;c.fill(P);}if(cs.stroke!=='none'){c.strokeStyle=cs.stroke;c.lineWidth=parseFloat(cs.strokeWidth)||1;c.stroke(P);}c.restore();return;}
  if(m('defs,symbol,title,script,style,option'))return;
  el.childNodes.forEach(visit);};
 root.childNodes.forEach(visit);return cv;}

/* ---------- Bilder (TC_ART) und Simulation laden ---------- */
let AS=null,SIM=null;
async function assets(){if(AS)return AS;const o={},src=window.TC_ART;await Promise.all(['sign','knob','rivet','gauge','lamp0','lamp1','cap','capy','playoff','frame','pcb','plate','riff'].map(k=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{o[k]=i;ok();};i.onerror=()=>no(new Error('Bild '+k));i.src=src[k];})));return AS=o;}
async function sim(){if(SIM)return SIM;const b=atob(window.CRUSH64),z=new Uint8Array(b.length);for(let i=0;i<b.length;i++)z[i]=b.charCodeAt(i);const u=T3.gunzipSync(z),B=u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength),hd=new Int32Array(B,0,6),[n,n1,nt,t1,FR,Q]=hd;let o=24;
 const wl=new Float32Array(B,o,FR*3);o+=FR*12;const uv=new Float32Array(B,o,n*2);o+=n*8;const tri=new Uint16Array(B.slice(o,o+nt*6));o+=nt*6;const M=FR*n*3,lo=new Uint8Array(B,o,M),hi=new Uint8Array(B,o+M,M);
 const P=new Int16Array(M),v1=new Int32Array(n*3),p1=new Int32Array(n*3);let c=0;for(let f=0;f<FR;f++)for(let a=0;a<3;a++){let acc=0;for(let i=0;i<n;i++,c++){const w=lo[c]|hi[c]<<8;acc+=(w>>>1)^-(w&1);const k=i*3+a;v1[k]=f===0?0:v1[k]+acc;p1[k]=f===0?acc:p1[k]+v1[k];P[f*n*3+k]=p1[k];}}
 window.CRUSH64=null;return SIM={n,n1,nt,t1,FR,Q,wl,uv,tri,P,W:1180,H:820,S:254};}

/* ---------- Texturen für die Maschine ---------- */
function cvs(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function tex(c,srgb=true){const t=new T3.CanvasTexture(c);t.colorSpace=srgb?T3.SRGBColorSpace:T3.NoColorSpace;t.anisotropy=4;return t;}
function steel(g,w,h,A,dark){g.fillStyle='#3b3834';g.fillRect(0,0,w,h);g.globalAlpha=.75;const k=1.1;const ph=958*A.plate.height/A.plate.width;for(let y=0;y<h;y+=ph*k)for(let x=0;x<w;x+=958*k)g.drawImage(A.plate,x,y,958*k,ph*k);g.globalAlpha=1;g.fillStyle=`rgba(18,17,16,${dark})`;g.fillRect(0,0,w,h);
 for(let i=0;i<w*h/2600;i++){g.strokeStyle=Math.random()<.6?'#ffffff16':'#00000050';g.lineWidth=.6+Math.random();const x=Math.random()*w,y=Math.random()*h,a=Math.random()*.7,l=10+Math.random()*70;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}}
function hazard(g,x,y,w,h,p){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#f2c800';g.fillRect(x,y,w,h);g.fillStyle='#0f0e0c';const L=w+h;for(let i=-L;i<L;i+=p*2){g.beginPath();g.moveTo(x+i,y+h);g.lineTo(x+i+p,y+h);g.lineTo(x+i+p+h,y);g.lineTo(x+i+h,y);g.closePath();g.fill();}
 for(let i=0;i<w*h/90;i++){g.fillStyle=Math.random()<.5?'#5a2a1190':'#1b1713a0';const a=Math.random()*3.2;g.fillRect(x+Math.random()*w,y+Math.random()*h,a,a*Math.random()*2);}g.restore();}
function logoOn(g,x,y,w,col){const p=document.querySelector('#hs path');if(!p)return;g.save();const k=w/515;g.translate(x-w/2-26*k,y-97*k-10*k);g.scale(k,k);g.fillStyle=col;g.fill(new Path2D(p.getAttribute('d')),'evenodd');g.restore();}

/* ---------- Bauhelm aus demselben Profil wie der gerenderte ---------- */
function makeHat(){const prof=[[0,1],[.18,.985],[.36,.925],[.54,.82],[.7,.665],[.82,.48],[.9,.28],[.945,.1],[.96,.03]],N=56,v=[],I=[];const W=prof.length+4;
 for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);for(const[r,z]of prof){const y=r*sa,w=[[0,.11],[.28,.075],[-.28,.075]].reduce((q,[o,h])=>q+h*Math.exp(-Math.pow((y-o)/.055,4)),0)*Math.min(1,Math.max(0,(z-.12)/.3));v.push(r*ca*1.12*(1+w*.55),r*sa*.94*(1+w*.55),z*.8*(1+w));}
  const c=Math.max(0,ca),b=.13+.36*Math.pow(c,1.6),dr=.11*Math.pow(c,1.5);for(const[t,z]of[[.12,.005],[.6,-.02],[1,-.045],[1,-.085]]){v.push(ca<0?(.96+b*t)*ca*1.12:(1.075+b*t*1.05)*ca,(.96+b*t)*sa*.94,z-dr*t);}}
 for(let i=0;i<N;i++)for(let j=0;j<W-1;j++){const a=i*W+j,b=a+W;I.push(a,b,b+1,a,b+1,a+1);}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(new Float32Array(v),3));g.setIndex(I);g.computeVertexNormals();
 const m=new T3.Mesh(g,new T3.MeshStandardMaterial({color:0xf6c800,roughness:.28,metalness:.05,side:T3.DoubleSide,emissive:0x5a4200,emissiveIntensity:.55}));m.castShadow=true;return m;}

/* ---------- Blech-Netz aus der Simulation ---------- */
function makeSheet(S,first,X,map,riff){ // first=true: Bildschirm-Blech, sonst Bodenblech
 const i0=first?0:S.n1,i1=first?S.n1:S.n,N=i1-i0,t0=first?0:S.t1,t1=first?S.t1:S.nt,g=new T3.BufferGeometry(),pos=new Float32Array(N*3),uv=new Float32Array(N*2),idx=new Uint16Array((t1-t0)*3);
 for(let i=0;i<idx.length;i++)idx[i]=S.tri[t0*3+i]-i0;
 for(let i=0;i<N;i++){const a=S.uv[(i0+i)*2]-.5,b=S.uv[(i0+i)*2+1]-.5;uv[i*2]=X.port?.5-b:a+.5;uv[i*2+1]=X.port?a+.5:b+.5;}
 g.setAttribute('position',new T3.BufferAttribute(pos,3).setUsage(T3.DynamicDrawUsage));g.setAttribute('normal',new T3.BufferAttribute(new Float32Array(N*3),3).setUsage(T3.DynamicDrawUsage));g.setAttribute('uv',new T3.BufferAttribute(uv,2));g.setIndex(new T3.BufferAttribute(idx,1));
 const U={uLit:{value:0},uP:{value:0},uPx:{value:new T3.Vector2(X.W,X.H)},uFlash:{value:0},uRiff:{value:riff},uTop:{value:first?1:0}};
 const mat=new T3.MeshStandardMaterial({map,metalness:.35,roughness:.5,side:T3.DoubleSide,envMapIntensity:1});
 mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform float uLit,uP,uFlash,uTop;uniform vec2 uPx;uniform sampler2D uRiff;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float gW,gR,gH;vec3 gRaw;`)
 .replace('#include <map_fragment>',`vec2 px=vMapUv*uPx;float fb=vn(px*.05)*.5+vn(px*.16)*.3+vn(px*.6)*.2;vec3 tx=texture2D(map,vMapUv).rgb;
 mat2 ro=mat2(.788,-.616,.616,.788);vec3 rf=texture2D(uRiff,ro*px/vec2(378.,216.)).rgb;
 vec3 back=mix(vec3(.10,.085,.075),vec3(.21,.075,.025),smoothstep(.40,.62,fb))*(.7+.6*vn(px*.9));
 float fr=gl_FrontFacing?1.:0.;vec3 col=uTop>.5?mix(back,tx,fr):mix(rf*1.5,back*1.3,.25);gRaw=col;
 vec3 nn=normalize(vNormal);float cv=length(fwidth(nn))/max(length(fwidth(px)),1e-4);
 float crease=smoothstep(.035,.16,cv)*uP;
 gW=clamp(crease*smoothstep(.38,.60,vn(px*.35)*.6+vn(px*1.3)*.4)*1.1+uP*smoothstep(.72,.80,vn(px*vec2(.05,.6))*.55+vn(px*.8)*.45)*.7,0.,1.);
 gR=uP*smoothstep(.58,.74,fb)*.34*(1.-gW);
 col=mix(col,vec3(.24,.075,.022)*(.5+vn(px*.8)),gR);col=mix(col,vec3(.56,.54,.51),gW*.85);
 diffuseColor.rgb=col*mix(1.,1.28,uLit);gH=dot(uTop>.5?tx:rf,vec3(.33))*(uTop>.5?2.2:9.)*fr+vn(px*.22)*2.2*uP;`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(roughness,.30,gW),.9,gR);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(mix(metalness,.95,gW),.05,gR);')
 .replace('#include <normal_fragment_maps>',`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 fl=normalize(cross(sx,sy));if(dot(fl,normal)<0.)fl=-fl;normal=normalize(mix(normal,fl,.30*uP));
 vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);vec3 gr=sign(det)*(dFdx(gH)*r1+dFdy(gH)*r2);normal=normalize(abs(det)*normal-gr*.9*uLit);}`)
 .replace('#include <opaque_fragment>','outgoingLight=mix(gRaw,outgoingLight,uLit);outgoingLight+=vec3(1.,.10,.02)*uFlash*(.25+gRaw);\n#include <opaque_fragment>');};
 const mesh=new T3.Mesh(g,mat);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;return{mesh,U,g,pos,i0,N};}

/* ---------- Zeitplan (Sekunden nach dem Standbild) ---------- */
const TL={jaws:.5,go:1.7,x1:6.0,yin:5.0,y0:6.25,y1:9.3,front:8.1,z0:9.35,z1:10.7,hold:11.15,open:11.3,drop:12.7,land:13.02,hat:13.7,hatOn:14.25,end:15.4};
/* Zeit → Simulationsfortschritt 0..1 (die Kammerwände stecken in den Daten) */
function simU(t){if(t<TL.go)return 0;if(t<TL.x1)return .015+creep((t-TL.go)/(TL.x1-TL.go),7,.75)*.52;if(t<TL.y0)return .535;if(t<TL.y1)return .535+creep((t-TL.y0)/(TL.y1-TL.y0),6,.75)*.325;if(t<TL.z0)return .86;return .86+.14*creep((t-TL.z0)/(TL.z1-TL.z0),3,.6);}

/* ---------- Szene aufbauen ---------- */
const nap=()=>new Promise(r=>setTimeout(r,12));
async function build(plug,opt){
 const A=await assets(),S=await sim();await nap();
 const W=innerWidth,H=innerHeight,port=H>W,RW=port?H:W,RH=port?W:H; // Hochformat: ganze Anlage um 90° gedreht
 const s=Math.round(clamp(Math.min(W,H)*.31,116,300)),D=Math.max(W,H)*.62+H*.55,dpr=Math.min(devicePixelRatio||1,2);
 const cv=document.createElement('canvas');cv.id='press3d';cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:80;touch-action:none;opacity:0';
 const R=new T3.WebGLRenderer({canvas:cv,alpha:false,antialias:true,powerPreference:'high-performance'});R.setPixelRatio(dpr);R.setSize(W,H,false);R.setClearColor(0x000000,1);R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFShadowMap;R.toneMapping=T3.NoToneMapping;
 const X={A,S,W,H,port,RW,RH,s,D,cv,R};cur=X;
 const sc=X.sc=new T3.Scene(),cam=X.cam=new T3.PerspectiveCamera(2*Math.atan(H/2/D)*180/Math.PI,W/H,20,D*5);cam.position.set(0,0,D);
 const world=X.world=new T3.Group(),rig=X.rig=new T3.Group();if(port)rig.rotation.z=Math.PI/2;world.add(rig);sc.add(world);
 {const e=new T3.Scene(),bx=new T3.BoxGeometry(1,1,1),add=(x,y,z,a,b,c,col,k)=>{const m=new T3.Mesh(bx,new T3.MeshBasicMaterial({color:new T3.Color(col).multiplyScalar(k),side:T3.DoubleSide}));m.position.set(x,y,z);m.scale.set(a,b,c);e.add(m);};
  add(0,0,0,40,40,40,0x161514,1);add(-9,9,11,11,2.4,.2,0xfff0d8,11);add(7,10,9,11,1.4,.2,0xfff4e4,7);add(12,-2,3,.2,11,5,0x8fb0dc,5);add(-13,-4,2,.2,8,5,0xff9a40,3);add(0,6,-13,12,2,.2,0x9fc0e8,5);
  const pm=new T3.PMREMGenerator(R);sc.environment=pm.fromScene(e,.03,.1,60).texture;pm.dispose();sc.environmentIntensity=.85;}
 const sun=X.sun=new T3.DirectionalLight(0xfff0da,3.0);sun.position.set(-.55*D,.75*D,.95*D);sun.castShadow=true;const q=Math.max(W,H)*.72;Object.assign(sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:10,far:D*3});const sm=Math.min(R.capabilities.maxTextureSize,2048);sun.shadow.mapSize.set(sm,sm);sun.shadow.bias=-.0008;sun.shadow.normalBias=2.4;sun.shadow.radius=2.5;
 const rim=X.rim=new T3.DirectionalLight(0x8fb4e6,1.5);rim.position.set(.9*D,.35*D,-.7*D);sc.add(sun,rim,new T3.HemisphereLight(0xcfd8e6,0x2a1c12,.4));
 const beacon=X.beacon=new T3.PointLight(0xff5a10,0,0,0);sc.add(beacon);
 await nap();
 /* Standbild als Textur */
 const mt=Math.min(R.capabilities.maxTextureSize,2048),snapC=snapshot(plug,A,Math.min(1.75,Math.max(1.25,dpr),mt/W,mt/H)),snapT=X.snapT=tex(snapC);snapT.anisotropy=8;const rc=cvs(512,512*216/378|0,(g,w,h)=>g.drawImage(A.riff,0,0,w,h)),rf=tex(rc);rf.wrapS=rf.wrapT=T3.RepeatWrapping;X.rf=rf;
 await nap();
 X.top=makeSheet(S,true,X,snapT,rf);X.bot=makeSheet(S,false,X,snapT,rf);rig.add(X.top.mesh,X.bot.mesh);
 const core=X.core=new T3.Mesh(new T3.BoxGeometry(1,1,1),new T3.MeshStandardMaterial({color:0x130d09,metalness:.2,roughness:.95}));core.visible=false;rig.add(core);
 /* Maschine */
 const HJ=X.HJ=s*1.42,JT=X.JT=Math.max(60,s*.40),JL=RH*1.12,std=o=>new T3.MeshStandardMaterial(o);
 const chrome=std({color:0xd0cdc8,metalness:1,roughness:.17}),dark=std({color:0x24211e,metalness:.75,roughness:.45}),yel=std({color:0xe8b000,metalness:.1,roughness:.38});
 const jt=(w,h,fn)=>std({map:tex(cvs(w,h,fn)),metalness:.5,roughness:.5});const plateM=jt(1024,512,(g,w,h)=>steel(g,w,h,A,.40));
 const shd=o=>{o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true;});return o;},box=(w,h,d,m)=>new T3.Mesh(new T3.BoxGeometry(w,h,d),m),rod=(len,rad,m)=>{const c=new T3.Mesh(new T3.CylinderGeometry(rad,rad,len,32),m);c.rotation.z=Math.PI/2;return c;};
 function jaw(len,wide,rods,logo){ // drückt in +x, Druckfläche bei x=0, z mittig
  const g=new T3.Group(),tw=Math.round(wide*2),tl=Math.round(Math.min(2048,len*2)),k=tl/len;
  const top=jt(tw,tl,(c,w,h)=>{steel(c,w,h,A,.30);const z=Math.round(22*k);c.save();c.translate(w,0);c.rotate(Math.PI/2);hazard(c,0,0,h,z,16*k);c.restore();c.fillStyle='#000a';c.fillRect(w-z-3,0,3,h);for(let y=30*k;y<h;y+=62*k)c.drawImage(A.rivet,6*k,y,13*k,13*k);
   if(logo){c.save();c.translate(w*.40,h/2);c.rotate(port&&logo===1?Math.PI/2:-Math.PI/2);logoOn(c,0,0,Math.min(170,len*.22)*k,'#f2c800');c.restore();}});
  const fw=256,fh=Math.round(Math.min(2048,256*len/HJ)),face=jt(fw,fh,(c,w,h)=>{steel(c,w,h,A,.25);for(const x of[24,w]){c.save();c.translate(x,0);c.rotate(Math.PI/2);hazard(c,0,0,h,24,20);c.restore();}for(let y=40;y<h;y+=90)for(const x of[48,w-62])c.drawImage(A.rivet,x,y,14,14);});
  const b=box(wide,len,HJ,[face,plateM,plateM,plateM,top,top]);b.position.x=-wide/2;g.add(b);
  for(const y of[-.5,.5]){const e=box(wide*1.04,10,HJ*1.03,dark);e.position.set(-wide/2,y*len,0);g.add(e);}
  const bk=box(wide*.5,len*.78,HJ*.70,dark);bk.position.x=-wide*1.25;g.add(bk);
  rods.forEach(y=>{const rad=Math.min(HJ*.15,34),c=rod(3000,rad,chrome);c.position.set(-wide-1500,y,0);g.add(c);const f=rod(wide*.36,rad*1.9,yel);f.position.set(-wide*1.62,y,0);g.add(f);const f2=rod(wide*.14,rad*2.3,dark);f2.position.set(-wide*1.5,y,0);g.add(f2);
   for(const q of[-1,1]){const gs=box(wide*.8,7,HJ*.6,plateM);gs.position.set(-wide*1.8,y+q*rad*2.6,0);g.add(gs);}});return shd(g);}
 const rl=RH>520?[-JL*.29,0,JL*.29]:[-RH*.27,RH*.27];
 X.L=jaw(JL,JT,rl,1);X.Rr=jaw(JL,JT,rl,2);X.Rr.rotation.z=Math.PI;await nap();X.B=jaw(s-6,JT*1.3,[0]);X.T=jaw(s-6,JT*1.3,[0]);X.B.rotation.z=Math.PI/2;X.T.rotation.z=-Math.PI/2;rig.add(X.L,X.Rr,X.B,X.T);
 const stamp=logo=>{const g=new T3.Group(),w=s-8,t=jt(640,640,(c,W_,H_)=>{steel(c,W_,H_,A,.2);const b=54;hazard(c,0,0,W_,b,40);hazard(c,0,H_-b,W_,b,40);c.save();c.translate(0,H_);c.rotate(-Math.PI/2);hazard(c,b,0,H_-2*b,b,40);c.restore();c.save();c.translate(W_,0);c.rotate(Math.PI/2);hazard(c,b,0,H_-2*b,b,40);c.restore();c.strokeStyle='#000';c.lineWidth=6;c.strokeRect(b+3,b+3,W_-2*b-6,H_-2*b-6);if(logo){c.save();c.translate(W_/2,H_/2);if(port)c.rotate(Math.PI/2);logoOn(c,0,0,400,'#ffe600');c.restore();}[[78,78],[W_-122,78],[78,H_-122],[W_-122,H_-122]].forEach(([x,y])=>c.drawImage(A.rivet,x,y,44,44));});
  const b=box(w,w,s*.34,[plateM,plateM,plateM,plateM,t,plateM]);b.position.z=s*.17;g.add(b);return shd(g);};
 X.F=stamp(true);X.K=stamp(false);X.K.rotation.y=Math.PI;rig.add(X.F,X.K);
 {const c=new T3.Mesh(new T3.CylinderGeometry(s*.16,s*.16,3000,32),chrome);c.rotation.x=Math.PI/2;c.position.z=s*.34+1500;X.K.add(shd(c));}
 await nap();
 /* Drehknöpfe als echte Teile auf dem Blech */
 X.kn=[];{const P=S.P,cap=std({map:tex(cvs(128,128,(c)=>{c.drawImage(A.knob,0,0,128,128);c.fillStyle='#1a1200';c.fillRect(58,20,12,34);})),metalness:.15,roughness:.4}),kg=new T3.CylinderGeometry(.92,1,1,28);kg.rotateX(Math.PI/2);
  [...plug.querySelectorAll('.knob')].map(e=>e.getBoundingClientRect()).filter(b=>b.width&&b.bottom>0&&b.top<H).slice(0,40).forEach((b,i)=>{const u=(b.left+b.width/2)/W,v=1-(b.top+b.height/2)/H,a=X.port?v:u,c=X.port?1-u:v;let bi=0,bd=9;for(let k=0;k<S.n1;k++){const d=(S.uv[k*2]-a)**2+(S.uv[k*2+1]-c)**2;if(d<bd){bd=d;bi=k;}}
   const m=new T3.Mesh(kg,[dark,cap,dark]);const rr=b.width*.42;m.scale.set(rr,rr,rr*.75);m.castShadow=m.receiveShadow=true;world.add(m);X.kn.push({m,bi,rr,off:TL.go+1.2+h1(i*3.3)*5.2,vx:(h1(i+9)-.5)*300,vz:260+h1(i+4)*420,vy:80+h1(i+6)*260,rx:(h1(i+1)-.5)*14,ry:(h1(i+2)-.5)*14});});}
 /* Helm */
 const hat=X.hat=makeHat(),sg=opt.sign,hs=X.hs=(sg&&sg.width?Math.min(sg.width,sg.height/1.036):180)*.18;hat.scale.setScalar(hs);world.add(hat);const vis=sg&&sg.width&&sg.bottom>0&&sg.top<H;X.hx=vis?sg.left+sg.width*.69-W/2:W*.3;X.hy=vis?H/2-(sg.top+sg.height*.285):H*.8;
 const basis=(up,f)=>{up.normalize();f.addScaledVector(up,-f.dot(up)).normalize();return new T3.Quaternion().setFromRotationMatrix(new T3.Matrix4().makeBasis(f,new T3.Vector3().crossVectors(up,f),up));};
 X.q0=basis(new T3.Vector3(.40,.78,.50),new T3.Vector3(-.12,-.52,.85));X.q1=basis(new T3.Vector3(-.10,1,.10),new T3.Vector3(.35,-.1,1));
 /* schwarzer Boden mit Lichtkegel */
 X.fy=-s*.5-s*.42;X.floorM=new T3.MeshStandardMaterial({color:0x1b1a1a,metalness:.1,roughness:.55,transparent:true,opacity:0,alphaMap:tex(cvs(256,256,g=>{const q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'#fff');q.addColorStop(.35,'#999');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,256,256);}),false),envMapIntensity:.25});
 const fl=X.floor=new T3.Mesh(new T3.PlaneGeometry(s*7,s*7),X.floorM);fl.rotation.x=-Math.PI/2;fl.position.y=X.fy;fl.receiveShadow=true;fl.visible=false;world.add(fl);
 /* Blechfetzen, Staub, Funken */
 X.deb=[];const bg=new T3.BoxGeometry(1,1,1),rustM=std({color:0x5a2c17,metalness:.4,roughness:.8}),grn=std({color:0x0f4a2b,metalness:.2,roughness:.5});for(let i=0;i<70;i++){const m=new T3.Mesh(bg,[dark,rustM,chrome,grn,rustM][i%5]),z=2.5+h1(i)*6;m.scale.set(z*(1+h1(i+5)*2.6),z*(.7+h1(i+9)),Math.max(1.2,z*.25));m.visible=false;world.add(m);X.deb.push({m,t0:TL.go+.2+h1(i+3)*8.6,a:h1(i+11),b:h1(i+13),c:h1(i+15),rx:(h1(i+17)-.5)*18,ry:(h1(i+19)-.5)*18});}
 const soft=X.soft=tex(cvs(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.35,'#ffffff80');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64);}));
 X.dust=[];const dg=new T3.PlaneGeometry(1,1);for(let i=0;i<40;i++){const m=new T3.Mesh(dg,new T3.MeshBasicMaterial({map:soft,color:0x7d6a56,transparent:true,opacity:0,depthWrite:false}));m.visible=false;m.renderOrder=5;world.add(m);X.dust.push(m);}
 X.NS=260;X.sp=new Float32Array(X.NS*3);const g2=new T3.BufferGeometry();g2.setAttribute('position',new T3.BufferAttribute(X.sp,3));X.sparks=new T3.Points(g2,new T3.PointsMaterial({map:soft,color:0xffb43a,size:8,transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));X.sparks.frustumCulled=false;world.add(X.sparks);
 X.buf=new Float32Array(S.n*3);X.lastU=-1;
 X.crane=new T3.Group();return X;}

const G=1500,impact=(t,t0,a,k=7,f=46)=>{const d=t-t0;return d<0?0:a*Math.exp(-k*d)*Math.cos(d*f);};
/* Netz für den Fortschritt u stellen: weiche Interpolation zwischen den gerechneten Bildern, auf dieses Bildschirmformat skaliert */
function pose(X,u,t){const S=X.S,F=S.FR-1,f=clamp(u*F,0,F),i1=Math.min(F-1,Math.floor(f)),w=f-i1,i0=Math.max(0,i1-1),i2=i1+1,i3=Math.min(F,i1+2),n3=S.n*3,P=S.P,o0=i0*n3,o1=i1*n3,o2=i2*n3,o3=i3*n3;
 const c0=-.5*w+w*w-.5*w*w*w,c1=1-2.5*w*w+1.5*w*w*w,c2=.5*w+2*w*w-1.5*w*w*w,c3=-.5*w*w+.5*w*w*w;
 const wl=k=>S.wl[i1*3+k]*(1-w)+S.wl[i2*3+k]*w,wx=wl(0),wy=wl(1),wz=wl(2),k1=X.s/S.S;
 const mapW=(v,h0,R0)=>{const p=clamp((h0+2-v)/(h0+2-S.S/2),0,1);return lerp(R0/2,X.s/2,p);};
 const jx=mapW(wx,S.W/2,X.RW),jy=mapW(wy,S.H/2,X.RH),jz=wz*k1,sx=jx/wx/S.Q,sy=jy/wy/S.Q,sz=k1/S.Q,fl=ss(TL.go-.25,TL.go+.7,t),b=X.buf;
 for(let k=0;k<S.n;k++){const a=k*3;b[a]=(P[o0+a]*c0+P[o1+a]*c1+P[o2+a]*c2+P[o3+a]*c3)*sx;b[a+1]=(P[o0+a+1]*c0+P[o1+a+1]*c1+P[o2+a+1]*c2+P[o3+a+1]*c3)*sy;b[a+2]=(P[o0+a+2]*c0+P[o1+a+2]*c1+P[o2+a+2]*c2+P[o3+a+2]*c3)*sz;
  if(fl<1){const rx=(S.uv[k*2]-.5)*X.RW,ry=(S.uv[k*2+1]-.5)*X.RH,rz=k<S.n1?0:-22*k1;b[a]=lerp(rx,b[a],fl);b[a+1]=lerp(ry,b[a+1],fl);b[a+2]=lerp(rz,b[a+2],fl);}}
 for(const m of[X.top,X.bot]){m.pos.set(b.subarray(m.i0*3,(m.i0+m.N)*3));m.g.attributes.position.needsUpdate=true;m.g.computeVertexNormals();}
 X.j={jx,jy,jz};}

function update(X,t){const{W,H,s,D,S}=X,u=simU(t),tc=Math.min(t,TL.z1+.02);
 if(Math.abs(u-X.lastU)>1e-6||t<TL.go+.75){pose(X,u,t);X.lastU=u;}
 const{jx,jy,jz}=X.j,op=in3((t-TL.open)/1.5),far=X.RW/2+X.JT*2.6,farY=X.RH/2+X.JT*2.8,co=clamp((u-.8)/.2,0,1);
 /* Backen: heranfahren, mit dem Blech drücken, zurück */
 const jX=lerp(lerp(far,jx,out3((t-TL.jaws)/(TL.go-TL.jaws))),far*1.5,op);X.L.position.x=-jX;X.Rr.position.x=jX;X.L.visible=X.Rr.visible=t>TL.jaws&&op<1;
 const jY=lerp(lerp(farY,jy,ss(TL.yin,TL.y0,t)),farY*1.5,op);X.B.position.y=-jY;X.T.position.y=jY;X.B.visible=X.T.visible=t>TL.yin&&op<1;
 const fz=lerp(lerp(D*1.15,jz,ss(TL.front,TL.z0,t)),D*1.6,in3((t-TL.open-.35)/1.5)),bz=lerp(lerp(D*1.5,jz,ss(TL.front-.5,TL.z0-.2,t)),D*2.4,in3((t-TL.open)/1.7));X.F.position.z=fz;X.K.position.z=-bz;X.F.visible=t>TL.front&&t<TL.open+1.85;X.K.visible=t>TL.front-.5&&t<TL.open+1.7;
 X.core.visible=u>.93;X.core.scale.set(jx*1.78,jy*1.78,jz*1.78);
 for(const m of[X.top,X.bot]){m.U.uLit.value=ss(0,.9,t);m.U.uP.value=ss(.02,.45,u);m.U.uFlash.value=t<1.7?Math.pow(Math.max(0,Math.sin(t*9)),2)*.22*(1-ss(1.2,1.7,t)):0;}
 /* Würfel: fällt auf den schwarzen Boden, dreht sich langsam, wird beim Neu-Öffnen weggekickt */
 const w=X.world,ft=t-TL.drop,fall=ft<0?0:Math.min(s*.42,s*.42*Math.pow(ft/(TL.land-TL.drop),2)),bnc=t>TL.land?Math.abs(Math.sin(Math.min(1,(t-TL.land)/.3)*Math.PI))*s*.035*(t<TL.land+.3?1:0):0,by=-fall+bnc;
 X.rig.position.y=by;const ex=X.exitT==null?0:t-X.exitT;X.rig.position.x=ex>0?W*1.9*ex*ex+W*.9*ex:0;if(ex>0){X.rig.position.y=by+Math.max(0,900*ex-1500*ex*ex)*s/250;X.rig.rotation.set(0,ex*3,(X.port?Math.PI/2:0)-ex*7);}
 /* Kamera: vom Bildschirm weg in die Schräge, dann um den Klotz herum */
 const a1=ss(TL.go+.2,TL.x1+.6,t),a2=ss(TL.front,TL.z1,t),a3=ss(TL.open,TL.end,t),idle=Math.max(0,t-TL.end);const yaw=(-.62*a1+.30*a2-.16*a3)-(idle*.22+Math.sin(idle*.0)*0),pit=.20*a1+.02*a2+.13*a3;
 const zoom=s/Math.min(W,H),dEnd=D*clamp(zoom*2.55,.62,.95),dist=lerp(lerp(lerp(D,D*1.22,ss(.1,TL.go+.6,t)),D*1.02,ss(TL.go+1.6,TL.x1,t)),dEnd,ss(TL.y0,TL.open+1.4,t)),msg=ss(TL.end-.9,TL.end,t),ty=lerp(0,-s*.20,a3)-msg*s*(H>W?.62:.60);
 X.cam.position.set(Math.sin(yaw)*Math.cos(pit)*dist,Math.sin(pit)*dist+ty,Math.cos(yaw)*Math.cos(pit)*dist);X.cam.lookAt(0,ty,0);
 {const k=yaw*.75;X.sun.position.set((-.55*Math.cos(k)+.95*Math.sin(k))*D,.80*D,(.95*Math.cos(k)+.55*Math.sin(k))*D);X.rim.position.set((.9*Math.cos(k)-.7*Math.sin(k))*D,.35*D,(-.7*Math.cos(k)-.9*Math.sin(k))*D);const q=t<TL.y1?Math.max(W,H)*.72:s*2.6;if(X.sq!==q){X.sq=q;Object.assign(X.sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q});X.sun.shadow.camera.updateProjectionMatrix();}}
 const al=t>TL.jaws&&t<TL.open+.6?1:0;X.beacon.intensity=al*2.4*(.5+.5*Math.sin(t*8));X.beacon.position.set(Math.cos(t*7)*W*.6,H*.35,s*1.6+Math.sin(t*7)*s);
 const fo=ss(TL.open+.3,TL.drop,t);X.floor.visible=fo>0;X.floorM.opacity=fo*.95;
 /* Drehknöpfe reiten auf dem Blech und springen ab */
 {const pa=X.top.pos,na=X.top.g.attributes.normal.array,rz=X.port,v=new T3.Vector3(),nn=new T3.Vector3(),Z=new T3.Vector3(0,0,1);for(const k of X.kn){const i=k.bi*3,e=t-k.off;if(e>1.6||t<.02&&false){k.m.visible=false;continue;}
  if(e<=0||!k.p){v.set(pa[i],pa[i+1],pa[i+2]);nn.set(na[i],na[i+1],na[i+2]);if(rz){v.set(-v.y,v.x,v.z);nn.set(-nn.y,nn.x,nn.z);}if(nn.z<0&&t<TL.go+.5)nn.negate();const gr=ss(0,.8,t);k.m.scale.z=k.rr*.75*Math.max(.02,gr);v.addScaledVector(nn,k.m.scale.z*.5);k.m.visible=t>.25;k.m.position.copy(v);k.m.quaternion.setFromUnitVectors(Z,nn);if(e>0){k.p=v.clone();k.q=k.m.quaternion.clone();}else{k.p=null;}}
  if(e>0){k.m.visible=true;k.m.position.set(k.p.x+k.vx*e,k.p.y+k.vy*e-G*.55*e*e,k.p.z+k.vz*e);k.m.quaternion.copy(k.q).multiply(new T3.Quaternion().setFromEuler(new T3.Euler(k.rx*e,k.ry*e,0)));}}}
 /* Helm: springt ab und landet am Ende auf dem Klotz */
 {const e=t-(TL.go+.35),h=X.hat;h.visible=true;if(e<=0){h.position.set(X.hx,X.hy,X.hs*.30*ss(0,.6,t));h.quaternion.copy(X.q0);}
  else if(t<TL.hat){h.position.set(X.hx+W*.10*e,X.hy+H*1.35*e-H*.42*e*e,60+420*e);h.quaternion.copy(X.q0).premultiply(new T3.Quaternion().setFromAxisAngle(new T3.Vector3(.8,.3,.5).normalize(),e*7));h.visible=e<1.5;}
  else{const ry=-s*.42+s*.5+X.hs*.03,q=sat((t-TL.hat)/(TL.hatOn-TL.hat)),d=t-TL.hatOn;let y=ry+(1-q*q)*H*1.1,wob=0;if(d>0){const b=.34;if(d<b)y=ry+4*s*.16*(d/b)*(1-d/b);wob=Math.exp(-3.2*d)*Math.sin(d*15)*.22;}const kx=ex>0?-60*ex:0;h.position.set(s*.02+kx,y+(ex>0?Math.max(-s,260*ex-1700*ex*ex):0),s*.02);h.quaternion.copy(X.q1).premultiply(new T3.Quaternion().setFromEuler(new T3.Euler(wob+(1-q)*2.2,0,wob*.7+(1-q)*1.1)));}}
 /* Blechfetzen fallen ins Schwarze */
 for(const d of X.deb){const e=t-d.t0;d.m.visible=e>0&&e<1.7;if(!d.m.visible){d.p=null;continue;}if(!d.p){const ax=u<.53?(d.a<.5?-1:1)*jx:(d.a*2-1)*s*.5,ay=u<.53?(d.b*2-1)*jy:(d.b<.5?-1:1)*jy;d.p=X.port?[-ay,ax]:[ax,ay];}
  d.m.position.set(d.p[0]+(d.c-.5)*360*e,d.p[1]+(120+200*d.b)*e-G*.55*e*e,jz*.5+(200+300*d.a)*e);d.m.rotation.set(d.rx*e,d.ry*e,d.c*6);}
 X.dust.forEach((m,i)=>{const at=i<14?TL.z1-.05:TL.land,pw=i<14?.7:1,e=t-at,L=1.4+h1(i)*1.1,on=e>0&&e<L;m.visible=on;if(!on)return;const a=h1(i+60)*6.283,q=e/L,rr=s*(.55+out3(q)*.9*h1(i+7));if(i<14)m.position.set(Math.cos(a)*rr,Math.sin(a)*rr,0);else m.position.set(Math.cos(a)*rr,X.fy+s*.10+q*s*.12*h1(i),Math.sin(a)*rr);m.quaternion.copy(X.cam.quaternion);const z=s*(.30+q*.9);m.scale.set(z,z,1);m.material.opacity=.34*pw*(1-q)*Math.min(1,e*9);});
 {let any=false;const at=[TL.go+.1,TL.go+1.4,TL.go+2.8,TL.y0+.3,TL.y0+1.6,TL.z1-.1];for(let i=0;i<X.NS;i++){const g=i%6,e=t-at[g]-h1(i)*.4,l=.35+h1(i+1)*.55,o=i*3;if(e<0||e>l){X.sp[o+2]=-1e5;continue;}any=true;const a=h1(i+2)*6.283,v=160+h1(i+3)*380,sg=i&1?1:-1;let x=g<3?sg*jx:g<5?(h1(i+4)*2-1)*s*.5:Math.cos(a)*s*.5,y=g<3?(h1(i+4)*2-1)*jy:g<5?sg*jy:Math.sin(a)*s*.5;if(X.port)[x,y]=[-y,x];X.sp[o]=x+Math.cos(a)*v*e;X.sp[o+1]=y+Math.sin(a)*v*e-700*e*e;X.sp[o+2]=jz*.6+260*e;}X.sparks.visible=any;if(any)X.sparks.geometry.attributes.position.needsUpdate=true;}
 const sk=impact(t,TL.go,6)+impact(t,TL.y0,5)+impact(t,TL.z1,14,6)+impact(t,TL.land,7)+(t>TL.go&&t<TL.x1||t>TL.y0&&t<TL.y1?Math.sin(t*83)*.8:0);w.position.set(sk*.5,sk,0);}

/* ---------- Ablauf ---------- */
let cur=null;
const CUES=S=>[[0,()=>S.thud()],[TL.jaws,()=>{S.hydr(1.2);S.ghost();}],[TL.go,()=>{S.clang();S.crunch();S.creak(4);S.hydr(4.2);S.cracks(16,4200);}],[TL.go+.35,()=>S.ping()],[TL.go+1.5,()=>S.crunch()],[TL.go+2.9,()=>{S.crunch();S.ping();}],[TL.yin,()=>S.hydr(1.1)],[TL.y0,()=>{S.clang();S.crunch();S.creak(2.8);S.hydr(2.9);S.cracks(13,2900);}],[TL.y0+1.6,()=>S.crunch()],[TL.z0,()=>{S.hydr(1.3);S.creak(1.2);S.cracks(7,1200);}],[TL.z1,()=>S.slam()],[TL.open,()=>S.hydr(1.4)],[TL.land,()=>{S.thud();S.clang();}],[TL.hatOn,()=>S.knock()],[TL.hatOn+.34,()=>S.knock(.5)]];
/* Schritt 1: drei Signaltöne, das Bild steht, im Hintergrund wird die Szene vorbereitet */
function alarm(S){const o=document.createElement('div');o.id='pressAlarm';o.innerHTML='<i></i><b></b><b></b>';document.body.appendChild(o);const beep=k=>{S.beep();o.firstChild.animate([{opacity:0},{opacity:1,offset:.12},{opacity:.85,offset:.5},{opacity:0}],{duration:620});};
 o.querySelectorAll('b').forEach((b,i)=>b.animate([{transform:`translateY(${i?100:-100}%)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1)',fill:'both'}));beep();const ts=[setTimeout(beep,800),setTimeout(beep,1600)];return{end:new Promise(r=>setTimeout(r,2450)),off(){ts.forEach(clearTimeout);o.remove();}};}
async function run(plug,opt){let X;const al=alarm(opt.sound);
 try{X=await build(plug,opt);update(X,0);if(X.R.compileAsync)await X.R.compileAsync(X.sc,X.cam);X.cv.style.opacity='0';document.body.appendChild(X.cv);for(const k of[TL.x1,TL.z1,TL.end,0]){update(X,k);X.lastU=-1;X.R.render(X.sc,X.cam);await nap();}X.kn.forEach(k=>k.p=null);X.deb.forEach(d=>d.p=null);update(X,0);X.R.render(X.sc,X.cam);const gl=X.R.getContext();if(gl.isContextLost())throw new Error('WebGL-Kontext verloren');}
 catch(e){console.warn('Press3D',e);window.Press3D.error=String(e&&e.message||e);al.off();dispose();return false;}
 if(!opt.manual)await al.end;
 const cues=CUES(opt.sound).sort((a,b)=>a[0]-b[0]);let ci=0,t=0,last=performance.now(),slow=0,nf=0;
 X.cv.style.opacity='1';al.off();opt.hide();
 let fail=null;
 await new Promise(done=>{const step=X.step=t2=>{while(ci<cues.length&&cues[ci][0]<=t2){try{cues[ci][1]();}catch(e){}ci++;}update(X,t2);X.R.render(X.sc,X.cam);};let sent=false;
  if(opt.manual){X.finish=done;return;}
  /* Ein Fehler mitten in der Animation beendet sie, danach übernimmt die 2D-Presse */
  const fr=now=>{try{frame(now);}catch(e){console.warn('Press3D',e);if(!sent)fail=e;sent=true;if(X.gone)X.gone();done();}};
  const frame=now=>{if(cur!==X)return done();const dt=Math.min(.09,(now-last)/1000);if(sent&&X.exitT==null&&dt<.030){requestAnimationFrame(fr);return;}last=now;t+=dt;X.now=t;nf++;if(nf<40&&dt>.034)slow++;if(nf===40&&slow>20){X.R.setPixelRatio(1);X.sun.shadow.mapSize.set(1024,1024);if(X.sun.shadow.map){X.sun.shadow.map.dispose();X.sun.shadow.map=null;}}step(t);if(t>=TL.end&&!sent){sent=true;done();}if(X.exitT!=null&&t>X.exitT+.75){if(X.gone)X.gone();return;}requestAnimationFrame(fr);};requestAnimationFrame(fr);});
 if(fail){window.Press3D.error=String(fail.message||fail);dispose();return false;}
 return true;}
/* beim Neu-Öffnen: Klotz wird weggeschnippt */
function exit(S){const X=cur;if(!X||X.now==null)return Promise.resolve();S.clang();S.flick();S.ping();return new Promise(r=>{X.gone=r;X.exitT=X.now;setTimeout(r,1600);});}
function dispose(){const X=cur;cur=null;const c=document.getElementById('press3d');if(c)c.remove();if(X&&X.sc){X.sc.traverse(o=>{if(o.geometry)o.geometry.dispose();[].concat(o.material||[]).forEach(m=>{if(m.map)m.map.dispose();m.dispose();});});if(X.rf)X.rf.dispose();if(X.sc.environment)X.sc.environment.dispose();X.R.dispose();if(X.R.forceContextLoss)X.R.forceContextLoss();}}
window.Press3D={run,exit,dispose,assets,sim,get cur(){return cur;},TL,error:''};
})();
