{
const VER=(document.currentScript&&/[?&]v=([\d.]+)/.exec(document.currentScript.src)||[])[1]||'';/* Version aus index.html */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* textures: rust blotches + scratches, generated once */
{const rnd=(a,b)=>a+Math.random()*(b-a);
 const u=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")';
 const sd=()=>Math.floor(rnd(1,999)),S1=sd(),S2=sd();
 const F=(id,bf,oct,seed,m)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${bf}" numOctaves="${oct}" seed="${seed}"/><feColorMatrix values="${m}"/></filter>`;
 const plates=(W,H,cols,rows,rv)=>{let p='',r='',sh='',bleed='';const tones=['#00000055','#ffffff0c','#00000033','#3a1a0840','#00000020','#1a0e0650'];
  const xs=[0],ys=[0];for(let i=1;i<cols;i++)xs.push(Math.round(W*i/cols+rnd(-30,30)));xs.push(W);for(let j=1;j<rows;j++)ys.push(Math.round(H*j/rows+rnd(-20,20)));ys.push(H);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=xs[i],y=ys[j],w=xs[i+1]-x,h=ys[j+1]-y;p+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${tones[Math.floor(rnd(0,tones.length))]}"/>`;
   const pts=[];const nx=Math.max(2,Math.round(w/rv)),ny=Math.max(2,Math.round(h/rv));for(let k=0;k<=nx;k++){pts.push([x+14+(w-28)*k/nx,y+14],[x+14+(w-28)*k/nx,y+h-14]);}for(let k=1;k<ny;k++){pts.push([x+14,y+14+(h-28)*k/ny],[x+w-14,y+14+(h-28)*k/ny]);}
   pts.forEach(([a,b])=>{bleed+=`<circle cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" r="${rnd(9,16).toFixed(0)}" fill="url(#bl)"/>`;sh+=`<circle cx="${(a+1.6).toFixed(0)}" cy="${(b+2.2).toFixed(0)}" r="6.4" fill="#000" opacity=".6"/>`;r+=`<circle cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" r="5.6" fill="url(#rv)"/>`;});}
  let seams='';xs.slice(1,-1).forEach(x=>{seams+=`<path d="M${x} 0V${H}" stroke="#090706" stroke-width="3"/><path d="M${x+2} 0V${H}" stroke="#6a6156" stroke-opacity=".35"/>`;});ys.slice(1,-1).forEach(y=>{seams+=`<path d="M0 ${y}H${W}" stroke="#090706" stroke-width="3"/><path d="M0 ${y+2}H${W}" stroke="#6a6156" stroke-opacity=".35"/>`;});
  return {p,seams,r,sh,bleed};};
 const L1=plates(1400,1200,4,4,62);
 const rust=`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1200"><defs><radialGradient id="rv" cx=".38" cy=".32"><stop offset="0" stop-color="#a39888"/><stop offset=".35" stop-color="#5e554b"/><stop offset="1" stop-color="#171310"/></radialGradient><radialGradient id="bl"><stop offset="0" stop-color="#7a300c" stop-opacity=".85"/><stop offset="1" stop-color="#5a2208" stop-opacity="0"/></radialGradient></defs>${L1.p}${F('g','.005',4,S1+3,'0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 0 0 0 -1.35')}${F('a','.003 .5',2,S1,'0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.2 0 0 0 -.52')}${F('b','.011',6,S2,'0 0 0 0 .3  0 0 0 0 .11  0 0 0 0 .03  10 0 0 0 -4.6')}${F('c','.011',6,S2,'0 0 0 0 .56  0 0 0 0 .22  0 0 0 0 .06  12 0 0 0 -6.6')}${F('c2','.06',3,S1+7,'0 0 0 0 .8  0 0 0 0 .52  0 0 0 0 .3  14 0 0 0 -9.2')}${F('o','.018',4,S2+4,'0 0 0 0 .03  0 0 0 0 .02  0 0 0 0 .01  7 0 0 0 -3.9')}${F('u','.5',2,S2+8,'0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .42  6 0 0 0 -4.4')}${F('d','.8',1,S1,'0 0 0 0 .06  0 0 0 0 .02  0 0 0 0 .01  9 0 0 0 -5.5')}${F('e','.07 .004',3,S1+5,'0 0 0 0 .38  0 0 0 0 .13  0 0 0 0 .03  8 0 0 0 -4.7')}<rect width="100%" height="100%" filter="url(#g)" opacity=".95"/><rect width="100%" height="100%" filter="url(#a)" opacity=".35"/><rect width="100%" height="100%" filter="url(#o)" opacity=".85"/><rect width="100%" height="100%" filter="url(#u)" opacity=".25"/><rect width="100%" height="100%" filter="url(#d)" opacity=".8"/>${L1.seams}${L1.bleed}${L1.sh}${L1.r}</svg>`;
 const rust2=`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200">${F('b','.05',4,S1+9,'0 0 0 0 .4  0 0 0 0 .14  0 0 0 0 .04  10 0 0 0 -5')}${F('d','.9',1,S2,'0 0 0 0 .08  0 0 0 0 .03  0 0 0 0 .01  9 0 0 0 -5.6')}<rect width="100%" height="100%" filter="url(#b)"/><rect width="100%" height="100%" filter="url(#d)"/></svg>`;
 const crum=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><filter id="k" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".012" numOctaves="3" seed="${S1}"/><feDiffuseLighting surfaceScale="7" lighting-color="#fff"><feDistantLight azimuth="225" elevation="38"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#k)"/></svg>`;
 let l='';for(let i=0;i<70;i++){const x=rnd(0,600),y=rnd(0,400),a=rnd(-.5,.5)+(Math.random()<.3?1.4:0),len=rnd(8,90);l+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a)*len).toFixed(1)} ${(Math.sin(a)*len).toFixed(1)}" stroke="${Math.random()<.7?'#fff':'#000'}" stroke-opacity="${rnd(.05,.16).toFixed(2)}" stroke-width="${rnd(.5,1.3).toFixed(1)}"/>`;}
 const scr=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">${l}</svg>`;
 const r=document.documentElement.style;r.setProperty('--tx',u(rust));r.setProperty('--tx2',u(rust2));r.setProperty('--scr',u(scr));r.setProperty('--crum',u(crum));window.__tex={'--tx':rust,'--tx2':rust2,'--scr':scr,'--crum':crum};r.setProperty('--barrelP','url("'+new URL('assets/barrelP.jpg',document.baseURI).href+'")');r.setProperty('--barrel2P','url("'+new URL('assets/barrel2P.jpg',document.baseURI).href+'")');r.setProperty('--plateP','url("'+new URL('assets/plateP.jpg',document.baseURI).href+'")');}


const INST=[
 {name:'Bassfass',b:'Rand'},{name:'Alukiste',b:'Kante'},{name:'Leiter',b:'offen'},{name:'Wand',b:'Deckel'},{name:'Tonne High',b:'Rand'},{name:'Tonne Low',b:'gedämpft'},{name:'Röhren',b:'tief'},{name:'Eimer',b:'Seite'},{name:'Splash',b:'gestoppt'},{name:'Chimes',b:'abwärts'},{name:'Besen',a:'Fegen',b:'Klopfen'}];
const NI=INST.length;
/* Jede der vier Varianten (Schrittwert 1 bis 4) hat eigene Regler, dazu kommt ein Pegel je Spur */
const DEF={pitch:0,decay:1,drive:.2,rust:.12,pan:0,vol:.8},RNG={pitch:[-12,12],decay:[.3,2.5],drive:[0,1],rust:[0,1],pan:[-1,1],vol:[0,1]};
const INST0=()=>INST.map(()=>({vol:.8,mute:false,solo:false,v:[null,{...DEF},{...DEF},{...DEF},{...DEF}]}));
const CH={A:1,a:2,B:3,b:4};const leise=v=>v===2||v===4;const isB=v=>v>=3;
/* Presets: Platz 0 ist der Start-Beat, danach je ein Platz pro HotSpot-Mitglied, alphabetisch. Die Codes stehen in js/grooves.js, leer = noch nicht gebaut. Die Platznummer steckt in jedem Groove-Link: neue Namen hinten anhängen, Titel dürfen sich ändern */
const MEMBER=[['Andi',"Andi's Groove"],['Flix',"Flix's Groove"],['Lucas',"Lucas' Groove"],['Martin',"Martin's Groove"],['Robin',"Robin's Groove"],['Tilman',"Tili's Bounce"],['Yannic',"Yannic's Groove"]],NM=MEMBER.length,PK=['Schrottplatz-Swag',...MEMBER.map(m=>m[1])];
const FXDEF={drive:{on:false,mode:'dist',amt:.35,tone:.7,out:0,mix:1},crush:{on:false,bits:8,mix:.5,out:0},
 filt:{on:false,hp:.15,lp:.8,res:.2,midG:0,midF:.5,midQ:.35,out:0},
 echo:{on:false,time:'1/8.',fb:.35,mix:.25,tone:.6,mod:.15,out:0},
 hall:{on:true,type:'room',size:.5,damp:.4,pre:.15,mix:.25,out:0},
 press:{on:true,mode:'comp',thr:.4,ratio:.25,att:.2,rel:.4,make:.3,depth:.6,rate:'1/4',shape:.4,out:0}};
const LEAN0=[0,1,-1,0,0,0,0,-1,0,0,1];
const parse=rows=>INST.map((_,i)=>[...(rows[i]||'.'.repeat(rows[0].length))].map(c=>CH[c]||0));
/* Rohfassung: jede Note liegt auf einem von 48 Zeitpunkten im Takt (passt auf 1/8, 1/8T, 1/16 und 1/16T). Das Raster ist nur die Ansicht darauf, ein Rasterwechsel verliert deshalb nichts */
const TK=48,cellOf=(t,N)=>Math.min(N-1,Math.ceil(t*N/TK-.5));
const toRaw=(pat,N)=>pat.map(row=>{const r=Array(TK).fill(0);row.forEach((v,s)=>{if(v>0)r[s*TK/N]=v;});return r;});
const fromRaw=(raw,N)=>raw.map(r=>{const o=Array(N).fill(0);r.forEach((v,t)=>{if(v>0&&t*N%TK===0)o[t*N/TK]=v;});r.forEach((v,t)=>{if(v>0){const s=cellOf(t,N);o[s]=o[s]||v;}});return o;});
const ARR0=()=>({bars:8,cells:Array(16).fill(-1),
 pre:[],mfx:{filt:{f:.35,res:.35,on:Array(16).fill(0)},sweep:{dir:1,on:Array(16).fill(0)},drive:{amt:.5,out:0,on:Array(16).fill(0)},echo:{amt:.45,fb:.5,on:Array(16).fill(0)},hall:{amt:.5,on:Array(16).fill(0)}}});
const fresh=()=>{const s={inst:INST0(),res:16,view:'seq',arr:ARR0(),pats:[0,1,2,3].map(()=>parse(['.'.repeat(16)])),cur:0,next:null,bpm:96,swing:0,human:.15,swag:0,lean:[...LEAN0],master:.8,fx:JSON.parse(JSON.stringify(FXDEF))};
 s.pat=s.pats[0];s.names=[PK[0],'','',''];/* Preset je Pattern, leer = eigenes */s.raw=s.pats.map(p=>toRaw(p,s.res));return s;};
let S=fresh();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- audio graph: instruments → Verzerrer → Schrott → Filter → (Echo, Hall) → Presse → Master ---------- */
let offl=false,ac=null,sum,master,fx,noiseBuf,crackBuf,ins=[],G={},irKey='',irEnv=null;
const curve=d=>{const n=1025,c=new Float32Array(n),k=d*50;for(let i=0;i<n;i++){const x=i*2/(n-1)-1;c[i]=(1+k)*x/(1+k*Math.abs(x));}return c;};
const stairs=b=>{const n=4097,c=new Float32Array(n),q=Math.pow(2,b)/2;for(let i=0;i<n;i++){const x=i*2/(n-1)-1;c[i]=Math.round(x*q)/q;}return c;};
const ECHO={'1/16':.25,'1/8T':1/3,'1/8':.5,'1/8.':.75,'1/4':1,'1/4.':1.5};
/* Kennlinien der Zerre */
function driveFn(mode,a){
 if(mode==='soft'){const k=1+a*3;return x=>Math.tanh(x*k)/Math.tanh(k);}
 if(mode==='grunge'){const k=2+a*18;return x=>{const y=x>0?1-Math.exp(-x*k):-(1-Math.exp(x*k*.55))*.75;return Math.abs(y)<.04*a?0:y;};}
 if(mode==='high'){const k=40+a*260;return x=>(1+k)*x/(1+k*Math.abs(x));}
 const k=a*50+.01;return x=>(1+k)*x/(1+k*Math.abs(x));}
function driveCurve(mode,a){const n=2049,c=new Float32Array(n),f=driveFn(mode,a);for(let i=0;i<n;i++)c[i]=f(i*2/(n-1)-1);return c;}
/* Hallfahnen: Hall, Room, Spring */
/* Rauschen und Hallfahne kommen aus festen Zufallsfolgen: Jeder Start und jeder Bounce klingt gleich */
function makeIR(type,size,sr){const zf=festeFolge(4711);
 const len=type==='room'?.25+size*.9:type==='spring'?1+size*2.4:1.2+size*3.3,N=Math.floor(sr*len),b=ac?ac.createBuffer(2,N,sr):null,env=new Float32Array(120);
 for(let c=0;c<2;c++){const d=b?b.getChannelData(c):new Float32Array(N);
  if(type==='hall'){for(let i=0;i<N;i++){const p=i/N;d[i]=(zf()*2-1)*Math.pow(1-p,3)*Math.min(1,i/(sr*.02));}}
  else if(type==='room'){for(let i=0;i<N;i++){const p=i/N;d[i]=(zf()*2-1)*Math.exp(-p*6);}for(let k=0;k<9;k++){const at=Math.floor(sr*(.004+zf()*.045));if(at<N)d[at]+=(zf()<.5?-1:1)*(.9-k*.08);}}
  else{const per=sr*(.028+c*.004);for(let i=0;i<N;i++)d[i]=(zf()*2-1)*.05*Math.exp(-i/N*4);
   for(let s=0;s*per<N;s++){const st=Math.floor(s*per),amp=Math.pow(.86,s);for(let j=0;j<sr*.024&&st+j<N;j++){const tt=j/sr,f=3600-tt/.024*3100;d[st+j]+=Math.sin(2*Math.PI*f*tt*.5)*amp*.55*(1-j/(sr*.024));}}}
  if(c===0)for(let k=0;k<120;k++){let m=0;const a=Math.floor(k/120*N),z=Math.floor((k+1)/120*N);for(let i=a;i<z;i+=4)m=Math.max(m,Math.abs(d[i]));env[k]=m;}}
 return{buf:b,env};}
/* Vor der ersten Berührung gibt es keinen Ton (die Demo-Presse läuft dann stumm), sonst bleiben iPhone und iPad stumm */
let touched=false;['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,()=>{touched=true;},{capture:true,passive:true}));
function audio(){
 if(ac){if(!offl&&ac.state==='suspended')ac.resume();return ac;}
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC||!touched)return null;
 try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
 /* gleiche Abtastrate wie der Bounce: So kommen Rauschen, Hall und Sättigung live und im Bounce aus denselben Werten */
 try{ac=new AC({sampleRate:44100});}catch(e){ac=new AC();}
 buildGraph();return ac;}
function buildGraph(){const sr=ac.sampleRate;
 noiseBuf=ac.createBuffer(1,sr*2,sr);{const zf=festeFolge(815),d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=zf()*2-1;}
 crackBuf=ac.createBuffer(1,sr*2,sr);{const zf=festeFolge(915),d=crackBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(zf()<.015?(zf()*2-1):0)+(zf()*2-1)*.08;}
 const n=()=>ac.createGain(),bq=t=>{const f=ac.createBiquadFilter();f.type=t;return f;};
 sum=n();
 G.dDry=n();G.dDl=n();G.dDl.gain.value=.125;G.dLin=ac.createWaveShaper();G.dLin.oversample='4x';G.dLin.curve=new Float32Array([-1,1]);G.dDr=n();G.dDr.gain.value=8;G.dPre=bq('highpass');G.dIn=n();G.dSh=ac.createWaveShaper();G.dSh.oversample='4x';G.dTone=bq('lowpass');G.dOut=n();G.dWet=n();G.dMix=n();
 G.cDry=n();G.cSh=ac.createWaveShaper();G.cWet=n();G.cSum=n();
 G.hpf=bq('highpass');G.filt=bq('lowpass');G.mid=bq('peaking');G.fOut=n();G.bus=n();
 G.dry=n();G.eSend=n();G.delay=ac.createDelay(4);G.fb=n();G.eTone=bq('lowpass');G.eOut=n();
 G.lfo=ac.createOscillator();G.lfo.frequency.value=.55;G.lfoG=n();G.lfo.connect(G.lfoG).connect(G.delay.delayTime);G.lfo.start();
 G.hSend=n();G.hPre=ac.createDelay(1);G.hDamp=bq('lowpass');G.conv=ac.createConvolver();G.hOut=n();
 G.comp=ac.createDynamicsCompressor();G.make=n();G.pump=n();
 G.lim=ac.createDynamicsCompressor();G.lim.threshold.value=-1;G.lim.ratio.value=20;G.lim.attack.value=.001;G.lim.release.value=.08;
 master=n();master.gain.value=S.master;
 /* Der trockene Weg läuft durch einen gleich gebauten, geraden Verzerrer: gleiche Verzögerung wie die Zerre, beim Mischen löscht sich nichts aus */
 sum.connect(G.dDl).connect(G.dLin).connect(G.dDr).connect(G.dDry).connect(G.dMix);sum.connect(G.dPre).connect(G.dIn).connect(G.dSh).connect(G.dTone).connect(G.dOut).connect(G.dWet).connect(G.dMix);
 G.dMix.connect(G.cDry).connect(G.cSum);G.dMix.connect(G.cSh).connect(G.cWet).connect(G.cSum);
 G.cSum.connect(G.hpf).connect(G.filt).connect(G.mid).connect(G.fOut).connect(G.bus);
 G.bus.connect(G.dry).connect(G.comp);
 G.bus.connect(G.eSend).connect(G.delay);G.delay.connect(G.eTone).connect(G.fb).connect(G.delay);G.delay.connect(G.eOut).connect(G.comp);
 G.bus.connect(G.hSend);G.eOut.connect(G.hSend);G.hSend.connect(G.hPre).connect(G.hDamp).connect(G.conv).connect(G.hOut).connect(G.comp);
 G.comp.connect(G.make).connect(G.pump);G.lim.connect(master);{/* weiche Endbegrenzung: bis 80 % linear, darüber sanft bis Vollaussteuerung */const pre=n(),sh=ac.createWaveShaper(),N=4097,c=new Float32Array(N);pre.gain.value=.25;for(let i=0;i<N;i++){const x=(i*2/(N-1)-1)*4,a=Math.abs(x);c[i]=Math.sign(x)*(a<.8?a:.8+.18*Math.tanh((a-.8)/.18));}sh.curve=c;master.connect(pre).connect(sh).connect(ac.destination);}
 /* Master-Kette (Arrangement): Filter → Zerre → (Echo, Halle als Sends) → Limiter */
 G.mF=bq('lowpass');G.mF.frequency.value=20000;G.mF.Q.value=.7;G.mH=[0,1].map(i=>{const h=bq('highpass');h.frequency.value=10;h.Q.value=i*4;return h;});/* Filterfahrt */G.mDd=n();G.mDin=n();G.mDsh=ac.createWaveShaper();G.mDsh.oversample='2x';G.mDo=n();G.mDw=n();G.mDw.gain.value=0;G.mSum=n();G.trim=n();G.trim.gain.value=.7;/* Reserve vor dem Limiter */
 G.mES=n();G.mES.gain.value=0;G.mDel=ac.createDelay(3);G.mFb=n();G.mEt=bq('lowpass');G.mEt.frequency.value=3200;G.mEO=n();
 G.mHS=n();G.mHS.gain.value=0;G.mConv=ac.createConvolver();G.mHO=n();G.mHO.gain.value=.9;
 G.pump.connect(G.mH[0]).connect(G.mH[1]).connect(G.mF);G.mF.connect(G.mDd).connect(G.mSum);G.mF.connect(G.mDin).connect(G.mDsh).connect(G.mDo).connect(G.mDw).connect(G.mSum);G.trim.connect(G.lim);G.mSum.connect(G.trim);
 G.mSum.connect(G.mES).connect(G.mDel);G.mDel.connect(G.mEt).connect(G.mFb).connect(G.mDel);G.mDel.connect(G.mEO).connect(G.trim);
 G.mSum.connect(G.mHS);G.mEO.connect(G.mHS);G.mHS.connect(G.mConv).connect(G.mHO).connect(G.trim);
 G.mConv.buffer=makeIR('hall',.85,sr).buf;mParams();
 /* Pressengeräusche und Gong gehen an Effekten und Kompressoren vorbei direkt zum Ausgang: Safari liefert dort vereinzelt ungültige Werte (NaN), die in Echo, Hall und Kompressor sonst dauerhaft hängen bleiben */
 fx=n();fx.gain.value=.75*S.master;{const pre=n(),sh=ac.createWaveShaper(),N=2049,c=new Float32Array(N);pre.gain.value=.25;for(let i=0;i<N;i++)c[i]=.95*Math.tanh((i*2/(N-1)-1)*4);sh.curve=c;fx.connect(pre).connect(sh).connect(ac.destination);}
 if(!offl){G.watch=ac.createAnalyser();G.watch.fftSize=256;G.lim.connect(G.watch);}
 ins=INST.map((_,i)=>{const g=n();g.gain.value=S.inst[i].vol;g.connect(sum);return{g,ch:[]};});
 INST.forEach((_,i)=>applyInst(i));applyFx();}
/* ---------- Humanize: eine Gruppe von Trommlern ----------
   Kein Zufall beim Drehen: Jede Stellung klingt immer gleich, live wie im Bounce. Drei Zutaten:
   CREW  je Instrument ein Spielertyp: lag -1..1 = immer etwas früh oder spät, los 0..1 = wie ungleichmäßig. Das Bassfass ist der Anker
   HAND  Mitspieler, die denselben Schlag leiser, leicht verstimmt und knapp davor oder danach spielen. Sie machen es groß
   Kurven: bis 30 % lebendig, bis 70 % Gruppe, bis 90 % große Truppe, ganz oben Stolpern. Die 1 bleibt immer exakt, damit der Loop sauber schließt */
const CREW=[[0,.12,0],[-.35,.4,3],[.5,.6,3],[.7,.5,3],[-.6,.6,3],[.25,.35,3],[-.45,.8,3],[.85,.9,3],[.3,.5,3],[.6,1,1],[-.2,.5,3]].map(([lag,los,n])=>({lag,los,n}));
const HAND=[null,{ab:.1,lev:.55,st:.25,pan:-.55},{ab:.35,lev:.5,st:-.35,pan:.5},{ab:.6,lev:.45,st:.5,pan:-.25}];
const kurve=(p,x)=>{for(let k=1;k<p.length;k++)if(x<=p[k][0]){const[a,b]=p[k-1],[c,d]=p[k];return b+(d-b)*(x-a)/(c-a);}return p[p.length-1][1];};
const HT=[[0,0],[.3,.01],[.7,.028],[.9,.04],[1,.06]],HW=[[0,0],[.3,.009],[.7,.022],[.9,.034],[1,.055]];/* Sekunden: Versatz der Spieler, Streuung der Mitspieler */
const engT=x=>Math.min(x,.3*15/S.bpm);/* nie mehr als ein knappes Drittel einer 16tel */
const handN=(i,w)=>i===10&&w===1?1:CREW[i].n;
const handOn=(i,w,k)=>k>handN(i,w)?0:HAND[k].lev*Math.max(0,Math.min(1,(S.human-HAND[k].ab)/.3));
/* Mit Mitspielern wird es breiter, nicht einfach lauter: Die Summe wird ausgeglichen */
function handLev(i,w,k){let e=1;for(let q=1;q<4;q++)e+=handOn(i,w,q)**2;return(k?handOn(i,w,k):1)/Math.sqrt(e);}
let HUM=null;/* feste Zahlen je Spur und Stelle im Takt */
const humTab=()=>HUM||(HUM=INST.map((_,i)=>Array.from({length:TK},(_,t)=>{const r=festeFolge(9001+i*131+t*17);r();return Array.from({length:5},r);})));
const humOf=(i,s)=>humTab()[i][s*TK/S.res];
function humT(i,s){if(s===0||S.human<=0)return 0;const c=CREW[i],chaos=Math.max(0,(S.human-.9)/.1),o=c.lag*.6+(humOf(i,s)[0]*2-1)*c.los*(.5+.5*chaos);return Math.max(-1,Math.min(1,o))*engT(kurve(HT,S.human));}
const humV=(i,s)=>s===0?1:1-humOf(i,s)[1]*S.human*.3;
function handT(i,s,k){const u=humOf(i,s)[1+k],W=engT(kurve(HW,S.human));if(s===0)return W*(.1+.2*u);/* auf der 1 nur ganz knapp danach, nie davor */return W*(u<.35?-(.2+u/.35*.3):.25+(u-.35)/.65*.75);}

/* Kanal einer Variante: Sättigung → Pegel → Pan → Spur. Entsteht beim ersten Schlag. Ghost Notes werden erst hinter der Sättigung leiser, davor würde sie den Unterschied wegdrücken */
const istGhost=(i,w)=>leise(w)&&!(VL[i]&&VL[i][w])&&!TON[i];
const chLev=(i,w,k=0)=>{const p=S.inst[i].v[w];return p.vol/.8/(1+p.drive*.7)*(istGhost(i,w)?GHOSTV:1)*handLev(i,w,k);};
const chPan=(i,w,k=0)=>Math.max(-1,Math.min(1,S.inst[i].v[w].pan+(k?HAND[k].pan*(i%2?1:-1):0)));
/* k = 0 ist der Spieler selbst, 1 bis 3 sind die Mitspieler aus dem Humanize-Rad */
function chan(i,w,k=0){const t=ins[i],x=w+k*10;if(t.ch[x])return t.ch[x];const p=S.inst[i].v[w],sh=ac.createWaveShaper(),g=ac.createGain(),pn=ac.createStereoPanner?ac.createStereoPanner():null;sh.oversample='2x';sh.curve=curve(p.drive);g.gain.value=chLev(i,w,k);sh.connect(g);
 if(pn){pn.pan.value=chPan(i,w,k);g.connect(pn).connect(t.g);}else g.connect(t.g);return t.ch[x]={sh,g,pn,dr:p.drive};}
function applyInst(i){if(!ac)return;const n=ins[i],t=ac.currentTime;n.g.gain.setTargetAtTime(S.inst[i].vol,t,.02);
 n.ch.forEach((c,x)=>{const w=x%10,k=Math.floor(x/10),p=S.inst[i].v[w];if(c.dr!==p.drive){c.dr=p.drive;c.sh.curve=curve(p.drive);}c.g.gain.setTargetAtTime(chLev(i,w,k),t,.02);if(c.pn)c.pn.pan.setTargetAtTime(chPan(i,w,k),t,.02);});}
const P={hp:v=>20*Math.pow(100,v),lp:v=>300*Math.pow(200/3,v),res:f=>.6+f.res*9,midF:v=>150*Math.pow(60,v),midQ:v=>.3*Math.pow(30,v),
 thr:v=>-2-v*40,ratio:v=>1.5+v*18,att:v=>.0005+v*.08,rel:v=>.03+v*.6,make:v=>1+v*2,eTone:v=>800*Math.pow(20,v),damp:v=>1500*Math.pow(12,1-v)};
let irT=0;
/* Zerre ohne Lautstärkesprung: eingebauter Ausgleich in dB je Art und Drive, nachgemessen als gehörrichtige Lautheit am Master. arr ist die Zerre im Arrangement. Nach jeder Änderung an driveFn oder den Vorpegeln neu messen */
const ZK_A=[0,.05,.15,.35,.6,1],ZK={dist:[-1.9,-7.7,-8.2,-6.4,-4.2,-1.5],grunge:[-2.3,-5.3,-5.8,-4,-1.7,0],high:[-3.4,-4.2,-5,-5.6,-6,-6.2],soft:[-3.7,-4.8,-6.5,-8.1,-8.5,-8.2],arr:[0,-.5,-1.5,-.3,0,0]};
const zk=(m,a)=>Math.pow(10,kurve(ZK_A.map((x,k)=>[x,ZK[m][k]]),a)/20);
function applyFx(){if(!ac)return;const f=S.fx,t=ac.currentTime,set=(p,v)=>p.setTargetAtTime(v,t,.015),dbg=m=>Math.pow(10,(m.out||0)/20);
 const d=f.drive,a=d.amt;
 if(d.on){const m=d.mode,pre={dist:1+a*9,grunge:1+a*14,high:3+a*40,soft:1+a*3}[m],comp={dist:1/(1+a*4),grunge:1/(1+a*5),high:.3,soft:1/(1+a*.8)}[m];
  G.dSh.curve=driveCurve(m,a);set(G.dPre.frequency,m==='high'?180:10);set(G.dIn.gain,pre);
  set(G.dTone.frequency,(m==='high'?600*Math.pow(12,d.tone):900*Math.pow(20,d.tone)));set(G.dOut.gain,comp*1.14*zk(m,a));set(G.dWet.gain,d.mix*dbg(d));set(G.dDry.gain,(1-d.mix)*dbg(d));}
 else{set(G.dWet.gain,0);set(G.dDry.gain,1);}
 G.cSh.curve=stairs(f.crush.bits);set(G.cWet.gain,f.crush.on?f.crush.mix*dbg(f.crush):0);set(G.cDry.gain,f.crush.on?(1-f.crush.mix)*dbg(f.crush):1);
 const fl=f.filt;
 if(fl.on){set(G.hpf.frequency,P.hp(fl.hp));set(G.filt.frequency,P.lp(fl.lp));set(G.hpf.Q,P.res(fl));set(G.filt.Q,P.res(fl));set(G.mid.gain,fl.midG);set(G.fOut.gain,dbg(fl));}
 else{set(G.hpf.frequency,10);set(G.filt.frequency,20000);set(G.hpf.Q,.7);set(G.filt.Q,.7);set(G.mid.gain,0);set(G.fOut.gain,1);}
 set(G.mid.frequency,P.midF(fl.midF));set(G.mid.Q,P.midQ(fl.midQ));
 const e=f.echo;set(G.delay.delayTime,Math.min(3.9,ECHO[e.time]*60/S.bpm));set(G.fb.gain,e.fb*.9);set(G.eTone.frequency,P.eTone(e.tone));set(G.lfoG.gain,e.mod*.004);set(G.eSend.gain,e.on?e.mix:0);set(G.eOut.gain,dbg(e));
 const h=f.hall;set(G.hSend.gain,h.on?h.mix*.9:0);set(G.hPre.delayTime,h.pre*.12);set(G.hDamp.frequency,P.damp(h.damp));set(G.hOut.gain,dbg(h));
 const key=h.type+':'+h.size.toFixed(2);if(key!==irKey){irKey=key;clearTimeout(irT);irT=setTimeout(()=>{const r=makeIR(h.type,h.size,ac.sampleRate);G.conv.buffer=r.buf;irEnv=r.env;if(typeof drawWin==='function')drawWin();},irKey?120:0);}
 const c=f.press;
 if(c.on){set(G.comp.threshold,P.thr(c.thr));set(G.comp.ratio,P.ratio(c.ratio));set(G.comp.attack,P.att(c.att));set(G.comp.release,P.rel(c.rel));set(G.make.gain,P.make(c.make)*dbg(c));}
 else{set(G.comp.threshold,0);set(G.comp.ratio,1);set(G.make.gain,1);}
 if(!(c.on&&c.mode==='pump')){G.pump.gain.cancelScheduledValues(t);set(G.pump.gain,1);}
 set(master.gain,S.master);set(fx.gain,.75*S.master);}
/* Wächter: steht im Klangweg ein ungültiger Wert, wird er neu aufgebaut */
const wBuf=new Float32Array(256);let heals=0;
function healAudio(){if(!ac||offl||!G.watch||ac.state!=='running')return;G.watch.getFloatTimeDomainData(wBuf);if(wBuf.every(Number.isFinite))return;heals++;console.warn('Klangweg neu aufgebaut',heals);if(ghost)ghostStop();else rebuildGraph();}
function rebuildGraph(){try{G.lfo.stop();G.lim.disconnect();master.disconnect();fx.disconnect();}catch(e){}clearTimeout(irT);irKey='';G={};buildGraph();if(playing)mAuto(songBar,0);}
setInterval(healAudio,250);

/* iOS: Ton freischalten (Gesten-Freigabe + Stummschalter umgehen) */
let silentEl=null;
function unlock(){const a=audio();if(!a)return;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
 if(a.state!=='running')a.resume().catch(()=>{});
 try{const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0);}catch(e){}
 if(!silentEl){try{const sr=8000,n=800,buf=new ArrayBuffer(44+n*2),v=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  silentEl=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));silentEl.loop=true;silentEl.setAttribute('playsinline','');silentEl.play().catch(()=>{});}catch(e){}}}
['touchend','pointerup','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ac&&ac.state!=='running')ac.resume().catch(()=>{});});

function env(g,t,peak,dec,att=.002){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(peak,.0002),t+att);g.gain.exponentialRampToValueAtTime(.0001,t+att+dec);}
function osc(dst,t,type,f,amp,dec,f2,gl){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;/* sonst schwingt der Oszillator je nach Startsample kurz mit 440 Hz an und jeder Schlag klingt anders */o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+gl);env(g,t,amp,dec);o.connect(g).connect(dst);o.start(t);o.stop(t+dec+.05);}
function noise(dst,t,amp,dec,ft,ff,q=1,buf=noiseBuf){const s=ac.createBufferSource();s.buffer=buf;s.loop=true;const f=ac.createBiquadFilter();f.type=ft;f.frequency.value=ff;f.Q.value=q;const g=ac.createGain();env(g,t,amp,dec);s.connect(f).connect(g).connect(dst);s.start(t,vr()*1.5);s.stop(t+dec+.05);}
function metal(dst,t,base,ratios,amp,dec,type='sine'){ratios.forEach((r,k)=>osc(dst,t,type,base*r*(1+(vr()-.5)*.006),amp/(1+k*.4),dec*(1-k*.06)));}
function hp(dst,f){const h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=f;h.connect(dst);return h;}
/* Feste Töne: jede der vier Stufen (A laut, A leise, B laut, B leise) klingt bei jedem Schlag gleich. Tonale Instrumente haben je Stufe einen eigenen Ton (Halbtöne über dem Grundton der A- oder B-Stimme), alle anderen werden leise zu Ghost Notes (GHOSTV, GHOSTD) */
const TON={2:[0,2,-3,5],3:[0,4,0,3],6:[0,3,0,7],9:[0,5,0,5]};
const tonOf=(i,v)=>TON[i]?TON[i][v-1]||0:0;
/* Leise Schritte: mit eigenem Ton oder Klang nur etwas zurückgenommen, sonst Ghost Notes, also deutlich leiser und kürzer */
const velOf=(i,v)=>!leise(v)?1:VL[i]&&VL[i][v]?.8:TON[i]?.42:1,GHOSTV=.25,GHOSTD=.6;
/* Kleine Unregelmäßigkeiten im Klang: hit() stellt dafür je Stimme eine feste Zahlenfolge ein, Pressengeräusche bleiben zufällig */
let vr=Math.random;
const festeFolge=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const V=[
 (d,t,m,D)=>{osc(d,t,'sine',96*m,1,.55*D,40*m,.13);noise(d,t,.45,.035,'lowpass',1800*m,.8);metal(d,t+.002,74*m,[1,1.6,2.3,3.05],.12,.45*D,'triangle');},
 (d,t,m,D)=>{noise(d,t,.85,.17*D,'bandpass',2300*m,.9);metal(hp(d,800),t,380*m,[1,1.37,1.82,2.4,3.1],.13,.2*D,'square');osc(d,t,'sine',245*m,.45,.09*D,190*m,.05);for(let k=0;k<3;k++)noise(d,t+.008+vr()*.03,.15,.02,'bandpass',4000+vr()*2000,3);},
 (d,t,m,D)=>{metal(d,t,1150*m,[1,1.52,2.31,2.97],.17,.14*D);noise(d,t,.32,.035*D,'highpass',6500,.7);},
 (d,t,m,D)=>{metal(d,t,520*m,[1,1.47,2.09,2.56,3.2],.28,.45*D,'triangle');noise(d,t,.3,.025,'bandpass',3000,1.5);metal(d,t+.006,690*m,[1,1.5,2.2],.1,.3*D,'triangle');},
 (d,t,m,D)=>{osc(d,t,'sine',172*m,.9,.3*D,118*m,.14);metal(d,t,212*m,[1,1.71,2.43,3.1,3.9],.22,.5*D,'triangle');noise(d,t,.3,.03,'bandpass',1500,1);},
 (d,t,m,D)=>{osc(d,t,'sine',118*m,1,.45*D,74*m,.2);metal(d,t,142*m,[1,1.58,2.2,2.95],.2,.6*D,'triangle');noise(d,t,.35,.04,'lowpass',1200,.8);},
 (d,t,m,D)=>{osc(d,t,'sine',220*m,.8,.32*D,196*m,.08);osc(d,t,'sine',440*m,.15,.18*D);noise(d,t,.6,.25*D,'bandpass',220*m,14);noise(d,t,.25,.02,'bandpass',2500,1);},
 (d,t,m,D)=>{osc(d,t,'sine',78*m,.95,.32*D,52*m,.12);noise(d,t,.7,.12*D,'lowpass',420*m,1.2);noise(d,t,.3,.02,'bandpass',1200,2);},
 (d,t,m,D)=>{const h=hp(d,3000);noise(h,t,.5,.55*D,'bandpass',6500*m,.6);metal(h,t,520*m,[1,1.37,1.83,2.41,2.98,3.55,4.27],.13,.65*D,'triangle');},
 (d,t,m,D)=>{for(let k=0;k<10;k++){const f=(2600+k*260+vr()*120)*m;osc(d,t+k*.035*D,'sine',f,.075,1.3*D);osc(d,t+k*.035*D,'sine',f*2.76,.02,.5*D);}},
 (d,t,m,D)=>{const len=.75*D,env2=(g,pk)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+len*.38);g.gain.setValueAtTime(pk,t+len*.5);g.gain.exponentialRampToValueAtTime(.0001,t+len);};
  const s=ac.createBufferSource();s.buffer=noiseBuf;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(1500*m,t);f.frequency.linearRampToValueAtTime(4300*m,t+len*.6);f.frequency.linearRampToValueAtTime(2400*m,t+len);const g=ac.createGain();env2(g,.5);s.connect(f).connect(g).connect(d);s.start(t,vr());s.stop(t+len+.05);
  const c=ac.createBufferSource();c.buffer=crackBuf;c.loop=true;const h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=2800;const g2=ac.createGain();env2(g2,.9);c.connect(h).connect(g2).connect(d);c.start(t,vr());c.stop(t+len+.05);
  noise(d,t+len*.2,.12,len*.7,'lowpass',450,.7);}];
const VB=[
 (d,t,m,D)=>{noise(d,t,.7,.02,'bandpass',3200*m,2);metal(d,t,410*m,[1,1.5,2.3,3.1],.25,.18*D,'triangle');osc(d,t,'sine',120*m,.5,.12*D,70*m,.06);},
 (d,t,m,D)=>{noise(d,t,.9,.09*D,'highpass',3500*m,.8);metal(d,t,620*m,[1,1.41,1.9,2.7],.2,.14*D,'square');osc(d,t,'sine',420*m,.3,.05,300*m,.03);},
 (d,t,m,D)=>{metal(d,t,1150*m,[1,1.52,2.31,2.97,3.6],.16,.9*D);noise(d,t,.25,.35*D,'highpass',6000,.7);},
 (d,t,m,D)=>{metal(d,t,380*m,[1,1.33,1.87,2.42,3.05,3.9],.24,1.1*D,'triangle');noise(d,t,.35,.4*D,'bandpass',2600,1.2);},
 (d,t,m,D)=>{metal(d,t,520*m,[1,1.62,2.31,2.9],.22,.35*D,'triangle');noise(d,t,.5,.02,'bandpass',4000,2);},
 (d,t,m,D)=>{osc(d,t,'sine',110*m,1,.18*D,70*m,.08);noise(d,t,.4,.05,'lowpass',600,1);},
 (d,t,m,D)=>{osc(d,t,'sine',110*m,.9,.45*D,98*m,.1);noise(d,t,.55,.35*D,'bandpass',110*m,16);noise(d,t,.2,.02,'bandpass',1800,1);},
 (d,t,m,D)=>{osc(d,t,'sine',190*m,.7,.1*D,140*m,.05);noise(d,t,.6,.06*D,'bandpass',1500*m,1.5);},
 (d,t,m,D)=>{const h=hp(d,3000);noise(h,t,.55,.09,'bandpass',6500*m,.6);metal(h,t,520*m,[1,1.37,1.83,2.41,2.98],.13,.1,'triangle');},
 (d,t,m,D)=>{for(let k=0;k<10;k++){const f=(5200-k*260+vr()*120)*m;osc(d,t+k*.035*D,'sine',f,.075,1.2*D);}},
 /* Klopfen mit dem Stockende: harter Holzschlag */(d,t,m,D)=>{osc(d,t,'sine',185*m,1.25,.09*D,110*m,.04);osc(d,t,'triangle',620*m,.55,.045*D,480*m,.02);metal(d,t,430*m,[1,2.31,3.86],.26,.08*D);noise(d,t,.9,.025,'bandpass',1500*m,2);noise(d,t,.3,.012,'highpass',4200,.7);}];
/* Eigene Klänge für leise Schritte (Schrittwert 2 oder 4). Besen A leise: kurzes, trockenes „Sch“ auf den Punkt statt des langen Fegens */
const VL={10:{2:(d,t,m,D)=>{noise(d,t,.95,.085*D,'bandpass',3600*m,.7);noise(d,t,.5,.06*D,'highpass',6200,.7);noise(d,t,.6,.07*D,'highpass',2800,.7,crackBuf);}}};
function hit(i,t,v=1,extra=0,w=1,k=0){/* w = Schrittwert 1 bis 4, k = Mitspieler */
 if(!audio())return;t=t??ac.currentTime+.005;
 const b=isB(w),own=VL[i]&&VL[i][w],gh=istGhost(i,w),p=S.inst[i].v[w],m=2**((p.pitch+extra)/12),D=p.decay*(gh?GHOSTD:1),g=ac.createGain();g.gain.value=v;g.connect(chan(i,w,k).sh);
 vr=festeFolge(i*2+(b?1:0)+1+k*100);
 try{(own||(b?VB:V)[i])(g,t,m,D);if(p.rust>.01)noise(g,t,p.rust*.5,.2*D,'bandpass',1400*m,.7,crackBuf);}finally{vr=Math.random;}}
function siren(){if(!audio())return;const t=ac.currentTime,f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=1800;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.05);g.gain.setValueAtTime(.12,t+.8);g.gain.exponentialRampToValueAtTime(.0001,t+.9);f.connect(g).connect(fx);
 for(const det of[0,7]){const o=ac.createOscillator();o.type='sawtooth';for(let k=0;k<5;k++)o.frequency.setValueAtTime((k%2?390:520)+det,t+k*.18);o.connect(f);o.start(t);o.stop(t+.95);}}
function crunch(){if(!audio())return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;f.type='lowpass';f.frequency.value=1500;f.Q.value=1;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.45,t+.15);g.gain.setValueAtTime(.45,t+1.4);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);s.connect(f).connect(g).connect(fx);s.start(t);s.stop(t+1.9);
 for(let k=0;k<30;k++){const tt=t+Math.random()*1.6;metal(fx,tt,150+Math.random()*750,[1,1.47,2.09,2.56,3.2],.06+Math.random()*.12,.08+Math.random()*.35,Math.random()<.5?'square':'triangle');if(k%6===0)osc(fx,tt,'sine',70,.4,.18,40,.15);}}
function crack(t){if(!audio())return;t=t??ac.currentTime;noise(fx,t,.9,.014,'highpass',1800,.7);noise(fx,t,.55,.07,'bandpass',260+Math.random()*200,1.4);metal(fx,t,300+Math.random()*900,[1,1.47,2.09],.08,.12,'square');}
function creak(dur){if(!audio())return;const t0=ac.currentTime,out=ac.createGain();out.gain.value=.5;out.connect(fx);
 const fs=[260+Math.random()*120,780+Math.random()*200,1650+Math.random()*400].map(f=>{const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=22;b.connect(out);return b;});
 const clk=ac.createBuffer(1,Math.floor(ac.sampleRate*.003),ac.sampleRate);{const d=clk.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);}
 let t=t0,rate=30+Math.random()*30;while(t<t0+dur){rate=Math.min(160,Math.max(18,rate+(Math.random()-.45)*26));const s=ac.createBufferSource(),g=ac.createGain();s.buffer=clk;g.gain.value=1.4+Math.random()*1.6;s.connect(g);fs.forEach(f=>g.connect(f));s.start(t);t+=1/rate;}
 const o=ac.createOscillator(),bp=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(48,t0);for(let k=1;k<10;k++)o.frequency.linearRampToValueAtTime(42+Math.random()*30,t0+dur*k/10);bp.type='bandpass';bp.frequency.value=190;bp.Q.value=5;env(g,t0,.22,dur,.08);o.connect(bp).connect(g).connect(fx);o.start(t0);o.stop(t0+dur+.1);}
function thud(){if(!audio())return;const t=ac.currentTime;osc(fx,t,'sine',95,1,.6,32,.4);noise(fx,t,.6,.3,'lowpass',600,.8);metal(fx,t,180,[1,1.71,2.43,3.1],.15,.7,'triangle');}
function gong(){if(!audio())return;const t=ac.currentTime+.005,o=ac.createGain();o.gain.value=1;o.connect(fx);
 osc(o,t,'sine',310,.55,.09,150,.06);noise(o,t,.6,.03,'bandpass',900,1.6);noise(o,t,.35,.012,'highpass',3000,.7);
 [[1,.32],[1.51,.22],[2.27,.17],[2.92,.12],[3.61,.09],[4.88,.06],[5.74,.04]].forEach(([r,a],k)=>{const f=188*r;osc(o,t,'sine',f,a,4.2-k*.42);osc(o,t,'sine',f*1.004,a*.5,3.6-k*.35);});
 noise(o,t,.12,1.4,'bandpass',2200,6);}
function flick(){if(!audio())return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;f.type='bandpass';f.Q.value=2;f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(6000,t+.45);env(g,t,.3,.5,.05);s.connect(f).connect(g).connect(fx);s.start(t);s.stop(t+.6);osc(fx,t,'triangle',900,.12,.3,2600,.12);}



/* ---------- knobs ---------- */
const FMT={st:v=>(v>0?'+':'')+v+' HT',pct:v=>Math.round(v*100)+' %',x:v=>v.toFixed(2)+'×',pan:v=>Math.abs(v)<.01?'Mitte':(v<0?'L ':'R ')+Math.round(Math.abs(v)*100),sw:v=>Math.round(v*100)+' %',bits:v=>v+' Bit',hz:v=>v+''};
function getV(b){const p=b.split('.');if(p[0]==='g')return S[p[1]];if(p[0]==='m')return S.arr.mfx[p[1]][p[2]];if(p[0]==='f')return S.fx[p[1]][p[2]];const n=S.inst[+p[0].slice(1)];return p[2]?n.v[p[1]][p[2]]:n[p[1]];}
function setV(b,v){const p=b.split('.');if(p[0]==='m'){S.arr.mfx[p[1]][p[2]]=v;mParams();mAuto(songBar,0);}else if(p[0]==='g'){S[p[1]]=v;applyFx();if(p[1]==='human')INST.forEach((_,i)=>applyInst(i));if(p[1]==='swing'||p[1]==='human'||p[1]==='swag')renderCells();if(p[1]==='swag')drawWin();}else if(p[0]==='f'){S.fx[p[1]][p[2]]=v;applyFx();drawMini();drawWin();}else{const i=+p[0].slice(1);if(p[2])S.inst[i].v[p[1]][p[2]]=v;else S.inst[i][p[1]]=v;applyInst(i);}$$(`.knob[data-b="${b}"]`).forEach(renderKnob);}
function knob(b,label,min,max,def,step,f,sm,out){return `<div class="kn">${label?`<span>${label}</span>`:''}<div class="knob${sm?' sm':''}" data-b="${b}" data-min="${min}" data-max="${max}" data-def="${def}" data-step="${step}" data-f="${f}" role="slider" tabindex="0" aria-label="${label||b}" aria-valuemin="${min}" aria-valuemax="${max}"><i></i></div>${sm&&!out?'':'<output></output>'}</div>`;}
function renderKnob(el){const v=getV(el.dataset.b),mn=+el.dataset.min,mx=+el.dataset.max;el.style.setProperty('--p',(v-mn)/(mx-mn));el.setAttribute('aria-valuenow',v);const t=FMT[el.dataset.f](v);el.setAttribute('aria-valuetext',t);const o=el.parentElement.querySelector('output');if(o)o.textContent=t;}
function snap(el,v){const mn=+el.dataset.min,mx=+el.dataset.max,st=+el.dataset.step;v=Math.min(mx,Math.max(mn,v));return +(Math.round(v/st)*st).toFixed(4);}
/* Jeder Finger dreht nur den Regler, den er angefasst hat */
const kd=new Map(),dragEnd=f=>['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,f));
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.knob');if(!el)return;e.preventDefault();if([...kd.values()].some(k=>k.el===el))return;el.setPointerCapture(e.pointerId);kd.set(e.pointerId,{el,y:e.clientY,v:getV(el.dataset.b)});});
document.addEventListener('pointermove',e=>{const k=kd.get(e.pointerId);if(!k)return;const el=k.el,r=+el.dataset.max-+el.dataset.min;setV(el.dataset.b,snap(el,k.v+(k.y-e.clientY)/160*r*(e.shiftKey?.2:1)));});
dragEnd(e=>kd.delete(e.pointerId));
document.addEventListener('dblclick',e=>{const el=e.target.closest('.knob');if(el)setV(el.dataset.b,+el.dataset.def);});
document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('.knob');if(!el)return;const st=+el.dataset.step,d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();setV(el.dataset.b,snap(el,getV(el.dataset.b)+d*st*(e.shiftKey?5:1)));}},true);
$('#swingKnob').innerHTML=knob('g.swing','',0,1,0,.01,'sw',1,1);
$('#feelKnobs').innerHTML=knob('g.human','',0,1,0,.01,'pct',1,1);$('#swagKnob').innerHTML=knob('g.swag','',-1,1,0,.01,'bi',1,1);
$('#mKnob').innerHTML='<span class="tg">Master</span>'+knob('g.master','',0,1,.8,.01,'pct',1,1);

/* ---------- sequencer grid ---------- */
const lvClass=v=>['','a1','a2','b1','b2'][v]||'';
function beatLen(){return S.res/4;}
function renderGrid(){const N=S.res,bl=beatLen(),g=$('#grid');g.style.setProperty('--n',N);g.classList.toggle('n24',N===24);g.classList.toggle('n8',N===8);
 const lab=s=>{const k=s%bl;if(k===0)return `<span class="num q${s?' bs':''}">${s/bl+1}</span>`;if(N===16)return `<span class="num">${['','e','+','a'][k]}</span>`;if(N===12)return `<span class="num">${['','trip','let'][k]}</span>`;if(N===8)return '<span class="num">+</span>';return `<span class="num">${k===3?'+':'·'}</span>`;};
 g.innerHTML='<span></span><span></span><span></span><span></span>'+Array.from({length:N},(_,s)=>lab(s)).join('')+INST.map((n,i)=>`<button class="rn${curEd===i?' sel':''}" id="rn${i}" data-hit="${i}" title="${esc(n.name)} anspielen und bearbeiten">${esc(n.name)}<span class="ln" id="ln${i}"></span></button>
 <button class="mb" data-mute="${i}" aria-pressed="${S.inst[i].mute}" aria-label="${esc(n.name)} stumm">M</button><button class="mb solo" data-solo="${i}" aria-pressed="${S.inst[i].solo}" aria-label="${esc(n.name)} solo">S</button>${knob('i'+i+'.vol','',0,1,.8,.01,'pct',1)}
 ${Array.from({length:N},(_,s)=>`<button class="cell${Math.floor(s/bl)%2?' alt':''}${s&&s%bl===0?' bs':''}" data-c="${i}-${s}" aria-label="${esc(n.name)} Schritt ${s+1}"></button>`).join('')}`).join('');
 $$('#grid .knob').forEach(k=>{k.setAttribute('aria-label','Pegel '+INST[+k.dataset.b.split('.')[0].slice(1)].name);renderKnob(k);});
 renderCells();}
function cellOff(i,s){const o=swingOff(s,1),h=humT(i,s);/* dieselbe Abweichung, die man hört */return o+(h+swagSec(i))/(240/S.bpm/S.res);}
function renderCells(){INST.forEach((_,i)=>{const l=$('#ln'+i);if(l){const s=swagSec(i);l.textContent=Math.abs(s)>.0015?(s>0?'›':'‹'):'';l.className='ln'+(s>0?' bk':' fw');}});$$('#grid .cell').forEach(c=>{const[i,s]=c.dataset.c.split('-').map(Number),v=S.pat[i][s]||0,l=lvClass(v);c.classList.remove('a1','a2','b1','b2');if(l)c.classList.add(l);c.style.setProperty('--o',cellOff(i,s).toFixed(3));c.setAttribute('aria-pressed',v>0);c.setAttribute('aria-description',['aus','A laut','A leise','B laut','B leise'][v]);});}
function setCell(i,s,v,still){if(S.pat[i][s]===v)return;S.pat[i][s]=v;
 {const r=S.raw[S.cur][i],x=s*TK/S.res,in_=r.map((_,t)=>t).filter(t=>r[t]>0&&cellOf(t,S.res)===s);if(v===0)in_.forEach(t=>r[t]=0);else r[r[x]>0||!in_.length?x:in_[0]]=v;}
 renderPats();renderCells();setName('');if(v>0&&!playing&&!still)hit(i,null,velOf(i,v),tonOf(i,v),v);}
const cyc=v=>(v+1)%5;
/* Schritte setzen: Antippen schaltet weiter, waagrecht wischen füllt leere Schritte nur in der angefassten Spur, senkrecht setzt nichts (am Touchscreen rollt die Seite), HOLD ms auf einem Schlag bleiben löscht ihn.
   Gesetzt wird beim Loslassen, damit weder Rollen noch Halten vorher etwas verstellt. Nur die Maus setzt leere Schritte sofort */
const HOLD=600,paint=new Map();/* je Finger: Spur i, Schritt s, Art '' (offen), 'x' (wischt), 'fertig' */
const pEnd=p=>{clearTimeout(p.timer);p.c.classList.remove('hold');};
document.addEventListener('pointerdown',e=>{const c=e.target.closest('#grid .cell');if(!c||e.button>0)return;e.preventDefault();if(c.hasPointerCapture(e.pointerId))c.releasePointerCapture(e.pointerId);
 const[i,s]=c.dataset.c.split('-').map(Number),v=S.pat[i][s],p={c,i,s,x:e.clientX,y:e.clientY,art:'',pat:S.pat,da:false};paint.set(e.pointerId,p);
 if(v>0){c.classList.add('hold');p.timer=setTimeout(()=>{pEnd(p);p.art='fertig';if(S.pat===p.pat)setCell(i,s,0);},HOLD);}
 else if(e.pointerType==='mouse'){setCell(i,s,1);p.da=true;}});
document.addEventListener('pointermove',e=>{const p=paint.get(e.pointerId);if(!p||p.art==='fertig')return;if(S.pat!==p.pat){pEnd(p);p.art='fertig';return;}
 if(!p.art){const dx=Math.abs(e.clientX-p.x),dy=Math.abs(e.clientY-p.y);if(Math.max(dx,dy)<10)return;pEnd(p);if(dy>=dx){p.art='fertig';return;}p.art='x';if(!S.pat[p.i][p.s])setCell(p.i,p.s,1);}
 /* nur die Spur zählt, in der der Finger angefangen hat. Übersprungene Schritte bei schnellem Wischen werden mit gefüllt, es klingt aber nur der letzte */
 let z=p.s;for(let s=0;s<S.res;s++){const r=$(`#grid [data-c="${p.i}-${s}"]`).getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right)z=s;}
 const d=Math.sign(z-p.s);while(p.s!==z){p.s+=d;if(!S.pat[p.i][p.s])setCell(p.i,p.s,1,p.s!==z);}});
document.addEventListener('pointerup',e=>{const p=paint.get(e.pointerId);if(!p)return;pEnd(p);paint.delete(e.pointerId);if(!p.art&&!p.da&&S.pat===p.pat)setCell(p.i,p.s,cyc(S.pat[p.i][p.s]));});
document.addEventListener('pointercancel',e=>{const p=paint.get(e.pointerId);if(p){pEnd(p);paint.delete(e.pointerId);}});
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#grid .cell'))e.preventDefault();});
document.addEventListener('click',e=>{const c=e.target.closest('#grid .cell');if(c&&e.detail===0){const[i,s]=c.dataset.c.split('-').map(Number);setCell(i,s,cyc(S.pat[i][s]));}
 const r=e.target.closest('[data-hit]');if(r){const i=+r.dataset.hit,w=nextVar(i);strike(i,w);openEditor(i,w);}
 const m=e.target.closest('[data-mute]');if(m){const i=+m.dataset.mute;S.inst[i].mute=!S.inst[i].mute;m.setAttribute('aria-pressed',S.inst[i].mute);}
 const so=e.target.closest('[data-solo]');if(so){const i=+so.dataset.solo;S.inst[i].solo=!S.inst[i].solo;so.setAttribute('aria-pressed',S.inst[i].solo);}});
function strike(i,w=1){hit(i,null,velOf(i,w)*.85,tonOf(i,w),w);flash(i);}
/* Vorhören: jeder Klick auf den Namen spielt die nächste der vier Varianten. Nach 5 Sekunden Pause oder nach einem anderen Instrument geht es wieder bei 1 los */
let vor={i:-1,w:0,t:0};
function nextVar(i){const t=performance.now(),w=vor.i===i&&t-vor.t<5000?vor.w%4+1:1;vor={i,w,t};return w;}

/* raster */
function toRes(N){const old=S.res;if(N===old)return;S.res=N;S.pats=S.raw.map(r=>fromRaw(r,N));S.pat=S.pats[S.cur];
 if(playing){/* an derselben Stelle im Takt weiterlaufen */const x=step/old*N,k=Math.ceil(x-1e-9);nextT+=(k-x)*240/S.bpm/N;step=k%N;if(S.view==='arr'){const c=songBar>=0?S.arr.cells[songBar]:S.cur;songPat=c<0?null:S.pats[c];}}}
function setPat(p){S.pat=S.pats[S.cur]=p;S.raw[S.cur]=toRaw(p,S.res);}
function setRes(N){if(N===S.res)return;toRes(N);renderRes();renderGrid();}
function renderRes(){$$('#resSeg button').forEach(b=>b.setAttribute('aria-checked',+b.dataset.res===S.res));const sw=hasSwing();$('#swingBox').classList.toggle('off',!sw);$('#swingKnob .knob').tabIndex=sw?0:-1;$('#swingKnob .knob').setAttribute('aria-disabled',!sw);}
$('#resSeg').addEventListener('click',e=>{const b=e.target.closest('[data-res]');if(b)setRes(+b.dataset.res);});

/* presets */
const sel={_v:'',get value(){return this._v},set value(v){this._v=v;const d=$('#vfd');d.innerHTML='<span></span>';const s=d.firstChild;s.textContent=(v||'Eigenes Muster').toUpperCase();d.classList.remove('run');requestAnimationFrame(()=>{const over=s.scrollWidth-d.clientWidth+20;if(over>0&&!reduce()){d.style.setProperty('--run',(-over)+'px');d.classList.add('run');}});}};
$('#pPrev').addEventListener('click',()=>{const i=PK.indexOf(sel.value);loadPreset(PK[(i<0?0:i-1+PK.length)%PK.length]);});
$('#pNext').addEventListener('click',()=>{const i=PK.indexOf(sel.value);loadPreset(PK[(i+1)%PK.length]);});
const setName=n=>{S.names[S.cur]=n;if(sel.value!==n)sel.value=n;};
function loadPreset(k){keep();applyGroove(readGroove(grooveCode(PK.indexOf(k)))||{});setName(k);mark();}

/* ---------- Grooves: sichern, teilen, laden ----------
   Ein Groove ist ein Pattern samt Raster, Tempo, Feel, Klangeinstellungen und Effekten. Gespeichert wird nur, was vom Grundzustand abweicht, als kurzer Code (JSON in Base64). Derselbe Code steckt im Link, im Gerätespeicher und in js/grooves.js */
const LS={get(k){try{return localStorage.getItem('tcd.'+k);}catch(e){return null;}},set(k,v){try{if(v===null)localStorage.removeItem('tcd.'+k);else localStorage.setItem('tcd.'+k,v);return true;}catch(e){return false;}}};
const grooveCode=m=>m>0&&LS.get('g'+m)||(window.TC_GROOVES||[])[m]||'';
const ZCH='.AaBb',num=(v,a,b,d)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):d;
const diff=(o,d)=>{const r={};Object.keys(d).forEach(k=>{if(o[k]!==d[k])r[k]=o[k];});return Object.keys(r).length?r:null;};
function makeGroove(m){const o={v:1,m,r:S.res,t:S.bpm,w:S.swing,h:S.human,s:S.swag,p:S.pat.map(r=>r.map(v=>ZCH[v]).join(''))},i={},f={};
 if(S.lean.some((v,k)=>v!==LEAN0[k]))o.l=S.lean;
 S.inst.forEach((n,k)=>{const e={};if(n.vol!==.8)e.vol=n.vol;if(n.mute)e.mute=1;for(let w=1;w<5;w++){const d=diff(n.v[w],DEF);if(d)e[w]=d;}if(Object.keys(e).length)i[k]=e;});
 Object.keys(FXDEF).forEach(k=>{const d=diff(S.fx[k],FXDEF[k]);if(d)f[k]=d;});
 if(Object.keys(i).length)o.i=i;if(Object.keys(f).length)o.f=f;
 return btoa(JSON.stringify(o)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
/* Liest einen Code. Links kommen von außen: nur bekannte Werte in erlaubten Grenzen übernehmen, sonst null */
function readGroove(c){if(!c)return null;try{const o=JSON.parse(atob(c.replace(/-/g,'+').replace(/_/g,'/')));if(!o||o.v!==1||![8,12,16,24].includes(o.r)||!Array.isArray(o.p))return null;
 const q={m:Math.round(num(o.m,0,NM,1)),r:o.r,t:num(o.t,60,200,96),w:num(o.w,0,1,0),h:num(o.h,0,1,.15),s:num(o.s,-1,1,0),p:INST.map((_,i)=>String(o.p[i]||'').slice(0,o.r).padEnd(o.r,'.'))};
 q.l=LEAN0.map((d,i)=>o.l&&[-1,0,1].includes(o.l[i])?o.l[i]:d);
 q.i=INST0();q.i.forEach((n,i)=>{const e=o.i&&o.i[i];if(!e)return;n.vol=num(e.vol,0,1,.8);n.mute=!!e.mute;for(let w=1;w<5;w++)if(e[w])Object.keys(DEF).forEach(k=>{n.v[w][k]=num(e[w][k],...RNG[k],DEF[k]);});});
 q.f=JSON.parse(JSON.stringify(FXDEF));Object.keys(FXDEF).forEach(k=>{const e=o.f&&o.f[k],z=q.f[k],W=WIN[k],M=MODES[k];if(!e)return;if('on'in e)z.on=!!e.on;W.k.forEach(a=>{z[a[0]]=num(e[a[0]],a[2],a[3],z[a[0]]);});if(M&&M.opts.some(x=>x[0]===e[M.key]))z[M.key]=e[M.key];(W.sel||[]).forEach(([key,,op])=>{if(op.includes(e[key]))z[key]=e[key];});});
 return q;}catch(e){return null;}}
function applyGroove(q){toRes(q.r||16);S.swing=q.w||0;S.human=q.h??.15;S.swag=q.s||0;S.lean=q.l||[...LEAN0];S.inst=q.i||INST0();S.fx=q.f||JSON.parse(JSON.stringify(FXDEF));setPat(parse(q.p||['.'.repeat(S.res)]));setBpm(q.t||96);
 INST.forEach((_,i)=>applyInst(i));renderPats();renderRes();renderGrid();renderFx();if(curEd>=0)openEditor(curEd,curW);$$('.knob').forEach(renderKnob);drawWin();}
/* Sicherheitsnetz: Der letzte selbst gebaute Stand (alle Pattern, Klang, Arrangement) bleibt auf dem Gerät und lässt sich nach Neuladen, Presse oder Preset-Wechsel zurückholen */
let BASE='',PREV=LS.get('last');
const stand=()=>{const{res,raw,cur,names,bpm,swing,human,swag,lean,master,inst,fx,arr}=S;return JSON.stringify({res,raw,cur,names,bpm,swing,human,swag,lean,master,inst,fx,arr});};
const mark=()=>{BASE=stand();};
function keep(){const s=stand();if(s===BASE||!S.raw.some(p=>p.some(r=>r.some(v=>v>0))))return;PREV=s;LS.set('last',s);}
function autoSave(){const s=stand();if(!crushing&&s!==BASE&&S.raw.some(p=>p.some(r=>r.some(v=>v>0))))LS.set('last',s);}
setInterval(autoSave,4000);addEventListener('pagehide',autoSave);document.addEventListener('visibilitychange',()=>{if(document.hidden)autoSave();});
function restore(){if(!PREV)return false;let d;try{d=JSON.parse(PREV);}catch(e){return false;}if(playing)stop();keep();S=Object.assign(fresh(),d);if(!Number.isFinite(S.arr.mfx.drive.out))S.arr.mfx.drive.out=0;/* Stand vor 2.11.1 */S.pats=S.raw.map(r=>fromRaw(r,S.res));S.pat=S.pats[S.cur];initAll();mark();return true;}
/* Fenster „Groove sichern“ */
$('#grSlot').innerHTML=MEMBER.map(([n],i)=>`<button role="radio" data-m="${i+1}" aria-checked="false">${esc(n)}</button>`).join('');
let grM=1;const grMsg=t=>{$('#grMsg').textContent=t;};
const grHas=()=>S.pat.some(r=>r.some(v=>v>0));
function grRender(){$$('#grSlot button').forEach(b=>b.setAttribute('aria-checked',+b.dataset.m===grM));$('#grReset').disabled=!LS.get('g'+grM);$('#grBack').disabled=!PREV;const leer=!grHas();['#grSave','#grShare','#grCopy'].forEach(k=>{$(k).disabled=leer;});}
const grInfo=()=>grMsg(grHas()?`Pattern ${'ABCD'[S.cur]} · ${S.bpm} BPM wird ${PK[grM]}`:'Das Pattern ist noch leer. Bau erst einen Groove.');
const grLink=()=>location.href.split('#')[0]+'#g='+makeGroove(grM);
function grOpen(){const k=PK.indexOf(S.names[S.cur]);if(k>0)grM=k;$('#grIn').value='';$('#grShare').hidden=!navigator.share;grRender();grInfo();$('#grWin').hidden=false;$('#grClose').focus({preventScroll:true});}
function grClose(){$('#grWin').hidden=true;$('#grOpen').focus({preventScroll:true});}
function openCode(txt){const s=String(txt).replace(/\s+/g,''),m=s.match(/[#&]g=([\w-]+)/)||s.match(/^([\w-]{20,})$/),q=m&&readGroove(m[1]);if(!q)return 0;keep();applyGroove(q);setName(PK[q.m]);mark();return q.m+1;}
$('#grOpen').addEventListener('click',grOpen);$('#grClose').addEventListener('click',grClose);
$('#grSlot').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){grM=+b.dataset.m;grRender();grInfo();}});
$('#grSave').addEventListener('click',()=>{if(!LS.set('g'+grM,makeGroove(grM))){grMsg('Dieses Gerät lässt das Speichern nicht zu. Nimm den Link.');return;}setName(PK[grM]);mark();grRender();grMsg(`Gespeichert als ${PK[grM]}, nur auf diesem Gerät.`);});
$('#grCopy').addEventListener('click',async()=>{const l=grLink();try{await navigator.clipboard.writeText(l);grMsg('Link kopiert. Jetzt in eine Nachricht einfügen.');}catch(e){const f=$('#grIn');f.value=l;f.focus();f.select();grMsg('Link steht im Feld unten. Dort markieren und kopieren.');}});
$('#grShare').addEventListener('click',async()=>{try{await navigator.share({title:PK[grM],url:grLink()});grMsg('Link geteilt.');}catch(e){if(!e||e.name!=='AbortError')grMsg('Teilen geht hier nicht. Nimm „Link kopieren“.');}});
$('#grLoad').addEventListener('click',()=>{const m=openCode($('#grIn').value);if(m){if(m>1)grM=m-1;$('#grIn').value='';grRender();grMsg(`${PK[m-1]} geladen, in Pattern ${'ABCD'[S.cur]}.`);}else grMsg('Das ist kein vollständiger Groove-Link.');});
$('#grReset').addEventListener('click',()=>{LS.set('g'+grM,null);grRender();grMsg(`Eigene Fassung gelöscht. ${PK[grM]} ist wieder wie mitgeliefert.`);});
$('#grBack').addEventListener('click',()=>{const ok=restore();grRender();grMsg(ok?'Letzter Stand ist wieder da.':'Da ließ sich nichts zurückholen.');});
$('#grWin').addEventListener('click',e=>{if(e.target.id==='grWin')grClose();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#grWin').hidden)grClose();});
/* Start: Start-Beat, oder der Groove aus dem Link */
function startGroove(){BASE=stand();applyGroove(readGroove(grooveCode(0))||{});setName(PK[0]);mark();fromHash();}
function fromHash(){if(!/^#g=/.test(location.hash))return;openCode(location.hash);history.replaceState(null,'',location.href.split('#')[0]);}
addEventListener('hashchange',fromHash);
$('#clear').addEventListener('click',()=>{keep();setPat(S.pat.map(r=>r.map(()=>0)));renderPats();renderCells();setName('');});
$('#dice').addEventListener('click',()=>{keep();const N=S.res,bl=N/4,dens=[.22,.14,.45,.1,.12,.1,.2,.16,.04,.05,.08],pick=()=>{const r=Math.random();return r<.45?1:r<.7?2:r<.88?3:4;};
 setPat(dens.map((d,i)=>Array.from({length:N},(_,s)=>i===0&&s===0?1:i===1&&(s===bl||s===3*bl)?1:Math.random()<d*Math.min(1,16/N)*(s%bl===0?1.6:1)?pick():0)));renderPats();renderCells();setName('');});

/* track editor */
let curEd=-1,curW=1;
const varName=(i,w)=>{const n=INST[i],a=isB(w)?n.b:n.a||'Standard';return i===10&&!isB(w)?(w===1?'Swoosh':'Sch'):leise(w)?a+(TON[i]?' 2':' leise'):a;};
function openEditor(i,w=1){curEd=i;curW=w;const n=INST[i],b='i'+i+'.'+w,ed=$('#editor');
 ed.innerHTML=`<div class="edhead"><h3>${esc(n.name)}</h3><div class="vsel" role="radiogroup" aria-label="Variante">${[1,2,3,4].map(k=>`<button role="radio" data-var="${k}" aria-checked="${k===w}"><i class="${lvClass(k)}"></i>${k} ${esc(varName(i,k))}</button>`).join('')}</div><button class="btn" id="edAll" title="Einstellungen dieser Variante auf alle vier übertragen">Auf alle 4</button><button class="btn" id="edClose">Schließen</button></div>
 <div class="knobs">${knob(b+'.pitch','Tonhöhe',-12,12,0,1,'st',1,1)}${knob(b+'.decay','Ausklang',.3,2.5,1,.01,'x',1,1)}${knob(b+'.drive','Zerre',0,1,.2,.01,'pct',1,1)}${knob(b+'.rust','Rost',0,1,.12,.01,'pct',1,1)}${knob(b+'.pan','Pan',-1,1,0,.01,'pan',1,1)}${knob(b+'.vol','Pegel',0,1,.8,.01,'pct',1,1)}</div>
 <div class="src">Klang: Platzhalter · Original-Sample von <svg viewBox="0 0 515 194" role="img" aria-label="HotSpot"><use href="#hs"/></svg> folgt</div>`;
 ed.hidden=false;ed.querySelectorAll('.knob').forEach(renderKnob);$$('.rn').forEach(r=>r.classList.toggle('sel',r.id==='rn'+i));
 $('#edClose').addEventListener('click',closeDetail);}
$('#editor').addEventListener('click',e=>{const v=e.target.closest('[data-var]');if(v){const i=curEd,w=+v.dataset.var;strike(i,w);vor={i,w,t:performance.now()};openEditor(i,w);$(`#editor [data-var="${w}"]`).focus({preventScroll:true});return;}
 if(e.target.closest('#edAll')){const q=S.inst[curEd].v;for(let w=1;w<5;w++)if(w!==curW)q[w]={...q[curW]};applyInst(curEd);}});
function closeDetail(){curEd=-1;$('#editor').hidden=true;$('#editor').innerHTML='';$$('.rn.sel').forEach(r=>r.classList.remove('sel'));}

/* fx corner */
/* ---------- Effekt-Bank, Detailfenster, Displays ---------- */
const hzS=c=>c>=1000?(c/1000).toFixed(c>=10000?0:1)+' kHz':Math.round(c)+' Hz';
Object.assign(FMT,{hpf:v=>hzS(P.hp(v)),lpf:v=>hzS(P.lp(v)),db:v=>(v>0?'+':'')+(+v).toFixed(1)+' dB',hzm:v=>{const c=P.midF(v);return c>=1000?(c/1000).toFixed(1)+' kHz':Math.round(c)+' Hz';},q:v=>P.midQ(v).toFixed(2),
 ms:v=>Math.round(v*120)+' ms',att:v=>(P.att(v)*1000).toFixed(1)+' ms',rel:v=>Math.round(P.rel(v)*1000)+' ms',ratio:v=>P.ratio(v).toFixed(1)+':1',thr:v=>Math.round(P.thr(v))+' dB',bi:v=>(v>0?'+':'')+Math.round(v*100)});
const MODES={drive:{key:'mode',opts:[['dist','Distortion'],['grunge','Grunge'],['high','High Gain'],['soft','Soft Clip']]},
 echo:{key:'time',opts:Object.keys(ECHO).map(k=>[k,k])},
 hall:{key:'type',opts:[['hall','Hall'],['room','Room'],['spring','Spring']]},
 press:{key:'mode',opts:[['comp','Kompressor'],['pump','Pump']]}};
const WIN={
 drive:{t:'Zerre',viz:'curve',k:[['amt','Drive',0,1,.35,.01,'pct'],['tone','Ton',0,1,.7,.01,'pct'],['out','Output',-24,6,0,.5,'db'],['mix','Mix',0,1,1,.01,'pct']]},
 crush:{t:'Schrott',viz:'stairs',k:[['bits','Bits',2,12,8,1,'bits'],['mix','Mix',0,1,.5,.01,'pct'],['out','Output',-24,6,0,.5,'db']]},
 filt:{t:'Filter & Mitte',viz:'resp',k:[['hp','Hochpass',0,1,.15,.01,'hpf'],['lp','Tiefpass',0,1,.8,.01,'lpf'],['res','Reso',0,1,.2,.01,'pct'],['midG','Mitte',-15,15,0,.5,'db'],['midF','Mitte Freq',0,1,.5,.01,'hzm'],['midQ','Mitte Q',0,1,.35,.01,'q'],['out','Output',-24,6,0,.5,'db']]},
 echo:{t:'Echo',viz:'taps',k:[['fb','Feedback',0,1,.35,.01,'pct'],['tone','Ton',0,1,.6,.01,'pct'],['mod','Leiern',0,1,.15,.01,'pct'],['mix','Mix',0,1,.25,.01,'pct'],['out','Output',-24,6,0,.5,'db']]},
 hall:{t:'Halle',viz:'ir',k:[['size','Größe',0,1,.5,.01,'pct'],['damp','Dämpfung',0,1,.4,.01,'pct'],['pre','Pre-Delay',0,1,.15,.01,'ms'],['mix','Mix',0,1,.25,.01,'pct'],['out','Output',-24,6,0,.5,'db']]},
 press:{t:'Presse',viz:'comp',k:[['thr','Schwelle',0,1,.4,.01,'thr'],['ratio','Ratio',0,1,.25,.01,'ratio'],['att','Attack',0,1,.2,.01,'att'],['rel','Release',0,1,.4,.01,'rel'],['make','Make-up',0,1,.3,.01,'pct'],['depth','Pump-Tiefe',0,1,.6,.01,'pct'],['shape','Pump-Länge',0,1,.4,.01,'pct'],['out','Output',-24,6,0,.5,'db']],sel:[['rate','Pump-Takt',['1/4','1/8']]]}};
const kk=(k,a)=>knob(`f.${k}.${a[0]}`,a[1],a[2],a[3],a[4],a[5],a[6],1,1);
const ICO='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2v12M8 2v12M13 2v12" stroke="currentColor" stroke-width="1.4"/><rect x="1.2" y="8" width="3.6" height="2.6" rx=".6"/><rect x="6.2" y="4" width="3.6" height="2.6" rx=".6"/><rect x="11.2" y="10" width="3.6" height="2.6" rx=".6"/></svg>';
const ko=k=>knob(`f.${k}.out`,'Out',-24,6,0,.5,'db',1,1);
const FXUI=[
 ['drive','Zerre',()=>`<span class="mlab" data-ml="drive"></span>`+kk('drive',WIN.drive.k[0])+kk('drive',WIN.drive.k[1])+ko('drive')],
 ['crush','Schrott',()=>kk('crush',WIN.crush.k[0])+kk('crush',WIN.crush.k[1])+ko('crush')],
 ['filt','Filter',()=>`<canvas class="mviz" data-viz="resp" aria-label="Filterkurve"></canvas>`+kk('filt',WIN.filt.k[0])+kk('filt',WIN.filt.k[1])+kk('filt',WIN.filt.k[3])+ko('filt')],
 ['echo','Echo',()=>`<div class="esel"><span>Zeit</span><select data-fsel="echo.time" aria-label="Echo-Zeit">${Object.keys(ECHO).map(k=>`<option>${k}</option>`).join('')}</select></div>`+kk('echo',WIN.echo.k[0])+kk('echo',WIN.echo.k[3])+ko('echo')],
 ['hall','Halle',()=>`<span class="mlab" data-ml="hall"></span>`+kk('hall',WIN.hall.k[3])+ko('hall')],
 ['press','Presse',()=>`<span class="mlab" data-ml="press"></span>`+kk('press',WIN.press.k[0])+ko('press')]];
const jag=()=>{const p=[],n=9,r=()=>(Math.random()*4).toFixed(1);for(let i=0;i<=n;i++)p.push(`${(i/n*100).toFixed(1)}% ${r()}px`);for(let i=1;i<=n;i++)p.push(`calc(100% - ${r()}px) ${(i/n*100).toFixed(1)}%`);for(let i=n-1;i>=0;i--)p.push(`${(i/n*100).toFixed(1)}% calc(100% - ${r()}px)`);for(let i=n-1;i>0;i--)p.push(`${r()}px ${(i/n*100).toFixed(1)}%`);return `polygon(${p.join(',')})`;};
$('#fxgrid').innerHTML=FXUI.map(([k,t,body])=>`<div class="fxm" id="fx-${k}"><div class="fxtop"><button class="lamp" data-fx="${k}" aria-pressed="false" aria-label="${t} an/aus"></button><h3>${t}</h3><button class="fxopen" data-open="${k}" aria-label="${t}: alle Einstellungen">${ICO}</button></div><div class="cut"><div class="pcb" style="clip-path:${jag()}">${body()}</div></div></div>`).join('');
const modeName=k=>{const m=MODES[k];if(!m)return'';const v=S.fx[k][m.key];return(m.opts.find(o=>o[0]===v)||['',''])[1];};
function renderFx(){FXUI.forEach(([k])=>{const on=S.fx[k].on;$(`[data-fx="${k}"]`).setAttribute('aria-pressed',on);$('#fx-'+k).classList.toggle('off',!on);});
 $$('[data-fsel]').forEach(s=>{const[a,b]=s.dataset.fsel.split('.');s.value=S.fx[a][b];});
 $$('[data-ml]').forEach(m=>{m.textContent=modeName(m.dataset.ml).toUpperCase();});
 $$('#fxgrid .knob').forEach(renderKnob);drawMini();}
$('#fxgrid').addEventListener('click',e=>{const l=e.target.closest('[data-fx]');if(l){const k=l.dataset.fx;S.fx[k].on=!S.fx[k].on;audio();applyFx();renderFx();drawWin();return;}
 const o=e.target.closest('[data-open]');if(o)openWin(o.dataset.open);});
$('#fxgrid').addEventListener('change',e=>{const s=e.target.closest('[data-fsel]');if(!s)return;const[a,b]=s.dataset.fsel.split('.');S.fx[a][b]=s.value;applyFx();renderFx();drawWin();});

/* Display-Zeichnung im Kassen-/Oszi-Look */
const VFD='#7ff2e0',VFDY='#ffe600';
let vctx=null,vF=null,vM=null,vH=null;
function vizNodes(){if(!vctx){try{vctx=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,128,44100);vH=vctx.createBiquadFilter();vH.type='highpass';vF=vctx.createBiquadFilter();vF.type='lowpass';vM=vctx.createBiquadFilter();vM.type='peaking';}catch(e){return false;}}
 const f=S.fx.filt;vH.frequency.value=f.on?P.hp(f.hp):10;vF.frequency.value=f.on?P.lp(f.lp):20000;vH.Q.value=vF.Q.value=f.on?P.res(f):.7;vM.frequency.value=P.midF(f.midF);vM.Q.value=P.midQ(f.midQ);vM.gain.value=f.on?f.midG:0;return true;}
function scr(cv){const r=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth||300,h=cv.clientHeight||120;cv.width=w*r;cv.height=h*r;const c=cv.getContext('2d');c.setTransform(r,0,0,r,0,0);
 c.fillStyle='#04100e';c.fillRect(0,0,w,h);c.strokeStyle='rgba(127,242,224,.09)';c.lineWidth=1;c.beginPath();for(let i=1;i<10;i++){const x=Math.round(w*i/10)+.5;c.moveTo(x,0);c.lineTo(x,h);}for(let j=1;j<6;j++){const y=Math.round(h*j/6)+.5;c.moveTo(0,y);c.lineTo(w,y);}c.stroke();
 c.strokeStyle='rgba(127,242,224,.22)';c.beginPath();c.moveTo(0,h/2+.5);c.lineTo(w,h/2+.5);c.stroke();return{c,w,h};}
function glow(c,col,wd=2){c.strokeStyle=col;c.lineWidth=wd;c.shadowColor=col;c.shadowBlur=8;c.lineJoin='round';}
function label(c,txt,x,y,col=VFD,al='left'){c.shadowBlur=0;c.fillStyle=col;c.font='15px VT323, monospace';c.textAlign=al;c.fillText(txt,x,y);}
function drawViz(cv,kind){const{c,w,h}=scr(cv),f=S.fx;
 if(kind==='resp'){if(!vizNodes())return;const n=180,fr=new Float32Array(n),m1=new Float32Array(n),m2=new Float32Array(n),m3=new Float32Array(n),ph=new Float32Array(n);for(let i=0;i<n;i++)fr[i]=20*Math.pow(1000,i/(n-1));vF.getFrequencyResponse(fr,m1,ph);vM.getFrequencyResponse(fr,m2,ph);vH.getFrequencyResponse(fr,m3,ph);
  const y=db=>h/2-db/24*(h/2);glow(c,f.filt.on?VFD:'#2e6a62');c.beginPath();for(let i=0;i<n;i++){const db=20*Math.log10(Math.max(1e-5,m1[i]*m2[i]*m3[i])),yy=Math.max(2,Math.min(h-2,y(db)));i?c.lineTo(i/(n-1)*w,yy):c.moveTo(0,yy);}c.stroke();
  if(cv.classList.contains('big')){[100,1000,10000].forEach(q=>{const x=Math.log(q/20)/Math.log(1000)*w;label(c,q>=1000?q/1000+'k':q+'',x+3,h-5);});label(c,'HP '+FMT.hpf(f.filt.hp)+'  LP '+FMT.lpf(f.filt.lp)+'  MITTE '+FMT.db(f.filt.midG)+' @ '+FMT.hzm(f.filt.midF),8,16);}
  if(f.filt.on){const xf=q=>Math.log(q/20)/Math.log(1000)*w;c.shadowBlur=0;c.strokeStyle='rgba(255,230,0,.55)';c.setLineDash([3,4]);c.lineWidth=1;c.beginPath();[P.hp(f.filt.hp),P.lp(f.filt.lp)].forEach(q=>{const x=xf(q);c.moveTo(x,0);c.lineTo(x,h);});c.stroke();c.setLineDash([]);
   c.fillStyle='#ffe600';const mx=xf(P.midF(f.filt.midF)),my=h/2-f.filt.midG/24*(h/2);c.beginPath();c.arc(mx,my,3.5,0,7);c.fill();}}
 else if(kind==='curve'){const fn=driveFn(f.drive.mode,f.drive.amt);glow(c,VFD);c.beginPath();for(let i=0;i<=120;i++){const x=i/60-1,yv=fn(x);const px=i/120*w,py=h/2-yv*h*.44;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
  glow(c,'rgba(255,230,0,.55)',1.4);c.beginPath();for(let i=0;i<=160;i++){const x=Math.sin(i/160*Math.PI*4),yv=fn(x*.9);const px=i/160*w,py=h/2-yv*h*.2+h*.0;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();label(c,modeName('drive').toUpperCase()+'  DRIVE '+FMT.pct(f.drive.amt),8,16);}
 else if(kind==='stairs'){const q=Math.pow(2,f.crush.bits)/2;glow(c,'rgba(127,242,224,.35)',1.2);c.beginPath();for(let i=0;i<=200;i++){const v=Math.sin(i/200*Math.PI*4);i?c.lineTo(i/200*w,h/2-v*h*.4):c.moveTo(0,h/2-v*h*.4);}c.stroke();
  glow(c,VFD);c.beginPath();for(let i=0;i<=200;i++){const v=Math.round(Math.sin(i/200*Math.PI*4)*q)/q;i?c.lineTo(i/200*w,h/2-v*h*.4):c.moveTo(0,h/2-v*h*.4);}c.stroke();label(c,f.crush.bits+' BIT  MIX '+FMT.pct(f.crush.mix),8,16);}
 else if(kind==='taps'){const dt=ECHO[f.echo.time]*60/S.bpm,span=2.4;glow(c,VFD,3);c.beginPath();let a=1;for(let k=0;k<12;k++){const x=k*dt/span*w;if(x>w)break;const hh=(k?f.echo.mix*a:1)*(h*.8);c.moveTo(x+6,h-4);c.lineTo(x+6,h-4-hh);if(k)a*=f.echo.fb*.9;}c.stroke();label(c,f.echo.time+' = '+Math.round(dt*1000)+' ms  FB '+FMT.pct(f.echo.fb),8,16);}
 else if(kind==='ir'){const env=irEnv||makeIR(f.hall.type,f.hall.size,8000).env;const len=f.hall.type==='room'?.25+f.hall.size*.9:f.hall.type==='spring'?1+f.hall.size*2.4:1.2+f.hall.size*3.3,pre=f.hall.pre*.12,span=5;glow(c,VFD);c.beginPath();c.moveTo(0,h-3);
  const x0=pre/span*w;c.lineTo(x0,h-3);for(let k=0;k<env.length;k++){const x=x0+k/env.length*len/span*w,y=h-3-Math.min(1,env[k]*1.2)*(h*.82)*(1-f.hall.damp*.35*(k/env.length));c.lineTo(x,y);}c.stroke();label(c,modeName('hall').toUpperCase()+'  '+len.toFixed(1)+' s',8,16);}
 else if(kind==='comp'){const p=f.press,T=P.thr(p.thr),R=P.ratio(p.ratio);if(p.mode==='pump'){glow(c,VFD);c.beginPath();const beats=p.rate==='1/8'?8:4,L=.04+p.shape*.25,bd=60/S.bpm*(p.rate==='1/8'?.5:1);for(let i=0;i<=240;i++){const tt=i/240*bd*beats,ph=tt%bd,g=1-p.depth*.85*Math.exp(-ph/L);const x=i/240*w,y=h-4-g*(h*.8);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();label(c,'PUMP '+p.rate+'  TIEFE '+FMT.pct(p.depth),8,16);}
  else{glow(c,'rgba(127,242,224,.3)',1);c.beginPath();c.moveTo(0,h);c.lineTo(w,0);c.stroke();glow(c,VFD);c.beginPath();for(let i=0;i<=100;i++){const din=-48+i*.48,dout=din<T?din:T+(din-T)/R;const x=i/100*w,y=h-(dout+48)/48*h;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
   const gr=ac&&G.comp?Math.min(24,-G.comp.reduction||0):0;c.shadowBlur=0;c.fillStyle='rgba(255,230,0,.85)';c.fillRect(w-16,6,10,gr/24*(h-12));label(c,'GR',w-24,h-6,VFDY,'right');label(c,FMT.thr(p.thr)+'  '+FMT.ratio(p.ratio),8,16);}}
 c.shadowBlur=0;}
function drawMini(){$$('canvas.mviz').forEach(cv=>drawViz(cv,cv.dataset.viz));}

/* Detailfenster */
let winK=null,winRaf=0;
function openWin(k){winK=k;const w=$('#fxwin'),b=$('#fxwBody');
 if(k==='swag'){$('#fxwT').textContent='Swag-Rad';$('#fxwModes').innerHTML='';
  b.innerHTML=`<div class="wl"><canvas class="wviz big" id="wViz" aria-label="Swag-Anzeige"></canvas><div class="cut"><div class="pcb wheelpcb">${knob('g.swag','Rad',-1,1,0,.01,'bi')}<p class="whelp">Rechts: markierte Spuren kippen nach hinten, Gegenspieler nach vorn. Links: umgekehrt.</p></div></div></div>
  <div class="leans">${INST.map((n,i)=>`<div class="lrow"><span>${esc(n.name)}</span><div class="seg sm" role="radiogroup" aria-label="${esc(n.name)} Richtung">${[[-1,'vor'],[0,'–'],[1,'zurück']].map(([v,l])=>`<button role="radio" data-lean="${i}" data-v="${v}" aria-checked="${S.lean[i]===v}">${l}</button>`).join('')}</div></div>`).join('')}</div>`;}
 else{const d=WIN[k],m=MODES[k];$('#fxwT').textContent=d.t;
  $('#fxwModes').innerHTML=m?m.opts.map(([v,l])=>`<button role="radio" data-wmode="${v}" aria-checked="${S.fx[k][m.key]===v}">${esc(l)}</button>`).join(''):'';
  b.innerHTML=`<div class="wl"><canvas class="wviz big" id="wViz" aria-label="${d.t} Anzeige"></canvas><div class="cut"><div class="pcb">${d.k.map(a=>kk(k,a)).join('')}${(d.sel||[]).map(([key,l,opts])=>`<div class="esel"><span>${l}</span><select data-fsel="${k}.${key}">${opts.map(o=>`<option>${o}</option>`).join('')}</select></div>`).join('')}</div></div></div>`;}
 w.hidden=false;b.querySelectorAll('.knob').forEach(renderKnob);b.querySelectorAll('[data-fsel]').forEach(s=>{const[a,c]=s.dataset.fsel.split('.');s.value=S.fx[a][c];});
 $('#fxwOn').hidden=k==='swag';if(k!=='swag')$('#fxwOn').setAttribute('aria-pressed',S.fx[k].on);
 drawWin();cancelAnimationFrame(winRaf);if(k==='press'){const loop=()=>{if(winK!=='press')return;drawWin();winRaf=requestAnimationFrame(loop);};winRaf=requestAnimationFrame(loop);}
 $('#fxwClose').focus({preventScroll:true});}
function closeWin(){winK=null;cancelAnimationFrame(winRaf);$('#fxwin').hidden=true;$('#fxwBody').innerHTML='';}
function drawWin(){if(!winK)return;const cv=$('#wViz');if(!cv)return;if(winK==='swag')drawSwag(cv);else drawViz(cv,WIN[winK].viz);}
$('#fxwClose').addEventListener('click',closeWin);
$('#fxwin').addEventListener('click',e=>{if(e.target.id==='fxwin'){closeWin();return;}
 const m=e.target.closest('[data-wmode]');if(m&&winK&&MODES[winK]){S.fx[winK][MODES[winK].key]=m.dataset.wmode;audio();applyFx();renderFx();$$('#fxwModes [data-wmode]').forEach(b=>b.setAttribute('aria-checked',b===m));drawWin();return;}
 const l=e.target.closest('[data-lean]');if(l){const i=+l.dataset.lean;S.lean[i]=+l.dataset.v;$$(`[data-lean="${i}"]`).forEach(b=>b.setAttribute('aria-checked',b===l));renderCells();drawWin();return;}
 if(e.target.closest('#fxwOn')){S.fx[winK].on=!S.fx[winK].on;audio();applyFx();renderFx();$('#fxwOn').setAttribute('aria-pressed',S.fx[winK].on);drawWin();}});
$('#fxwin').addEventListener('change',e=>{const s=e.target.closest('[data-fsel]');if(!s)return;const[a,b]=s.dataset.fsel.split('.');S.fx[a][b]=s.value;applyFx();renderFx();drawWin();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&winK)closeWin();});
$('#swagOpen').addEventListener('click',()=>openWin('swag'));
/* Swag-Rad: Spuren kippen konstant vor/zurück, gegenläufig */
const SWAG_MS=.035;
const swagSec=i=>S.swag*S.lean[i]*SWAG_MS;
function drawSwag(cv){const{c,w,h}=scr(cv),rows=INST.length,rh=(h-8)/rows,cx=w*.62;c.shadowBlur=0;c.strokeStyle='rgba(127,242,224,.35)';c.beginPath();c.moveTo(cx+.5,2);c.lineTo(cx+.5,h-2);c.stroke();
 INST.forEach((n,i)=>{const y=4+i*rh+rh/2,ms=swagSec(i)*1000,x=cx+ms/35*(w-cx-10);label(c,n.name.toUpperCase(),6,y+5,S.lean[i]?VFD:'rgba(127,242,224,.4)');
  if(S.lean[i]&&Math.abs(S.swag)>.01){const col=ms>0?VFD:VFDY;glow(c,col,Math.max(3,rh*.45));c.beginPath();c.moveTo(cx,y);c.lineTo(x,y);c.stroke();c.shadowBlur=0;label(c,(ms>0?'+':'')+Math.round(ms)+' ms',ms>0?Math.min(w-4,x+6):x-6,y+5,col,ms>0?'left':'right');}});}

/* ---------- transport ---------- */
let playing=false,step=0,nextT=0,timer=null,uiQ=[],headS=-1;
const bpmIn=$('#bpm');
function setBpm(v){document.documentElement.style.setProperty('--beat',60/Math.min(200,Math.max(60,+v||96))+'s');S.bpm=Math.min(200,Math.max(60,Math.round(+v||96)));bpmIn.value=S.bpm;applyFx();}
bpmIn.addEventListener('change',()=>setBpm(bpmIn.value));
$('#bpmDn').addEventListener('click',()=>setBpm(S.bpm-1));$('#bpmUp').addEventListener('click',()=>setBpm(S.bpm+1));
/* Swing 0..1 (Anzeige 0–100 %): 0 = gerade, 0.67 = Triolengefühl, 1 = punktiert. Nur bei 1/8 und 1/16 */
const hasSwing=()=>S.res===8||S.res===16;
function swingOff(s,sd){if(!hasSwing()||S.swing<=0||s%2===0)return 0;return sd*S.swing*.5;}/* jeder zweite Schritt des Rasters kommt später */
function switchPat(k){S.pats[S.cur]=S.pat;S.cur=k;S.next=null;S.pat=S.pats[k];sel.value=S.names[k];renderCells();renderPats();}
function renderPats(){$$('#pats [data-pat]').forEach(b=>{const k=+b.dataset.pat,has=S.pats[k].some(r=>r.some(v=>v>0));b.setAttribute('aria-pressed',k===S.cur);b.classList.toggle('queued',S.next===k);b.classList.toggle('has',has);});}
$('#pats').addEventListener('click',e=>{const b=e.target.closest('[data-pat]');if(!b)return;const k=+b.dataset.pat;if(k===S.cur){S.next=null;renderPats();return;}if(playing){S.next=k;renderPats();}else switchPat(k);});
function trig(pat,step,t0,tMin,cb){const N=S.res,solo=S.inst.some(x=>x.solo);const pr=S.fx.press;if(pr.on&&pr.mode==='pump'){const bl=N/4,per=pr.rate==='1/8'&&bl%2===0?bl/2:bl;if(step%per===0){const g=G.pump.gain,dd=pr.depth*.85,L=.04+pr.shape*.25;g.setTargetAtTime(1-dd,t0,.003);g.setTargetAtTime(1,t0+.014,L);}}
  pat.forEach((row,i)=>{const v=row[step];if(v>0&&!S.inst[i].mute&&(!solo||S.inst[i].solo)){const tp=t0+swagSec(i)+humT(i,step),t=Math.max(tMin,tp),vv=Math.max(.05,velOf(i,v)*humV(i,step));hit(i,t,vv,tonOf(i,v),v);for(let k=1;k<4;k++)if(handOn(i,v,k)>.01)hit(i,Math.max(tMin,tp+handT(i,step,k)),vv,tonOf(i,v)+HAND[k].st,v,k);if(cb)cb(i,t);}});}
function sched(){const N=S.res,sd=4*60/S.bpm/N;while(nextT<ac.currentTime+.18){/* weit genug voraus, damit auch die frühesten Mitspieler live exakt wie im Bounce sitzen */if(step>=N)step=0;if(step===0&&S.view==='arr'){const A=S.arr;songBar=(songBar+1)%A.bars;const k=A.cells[songBar];songPat=k<0?null:S.pats[k];mAuto(songBar,nextT+.04);uiQ.push({bar:songBar,t:nextT+.04});}else if(step===0&&S.view!=='arr'&&songBar>=0){songBar=-1;mAuto(-1,nextT+.04);}if(step===0&&S.next!==null&&S.view!=='arr'){const k=S.next,d=Math.max(0,(nextT-ac.currentTime)*1000);S.pats[S.cur]=S.pat;S.cur=k;S.next=null;S.pat=S.pats[k];setTimeout(()=>{sel.value=S.names[S.cur];renderCells();renderPats();},d);}const t0=nextT+.04+swingOff(step,sd);trig(S.view==='arr'?(songPat||[]):S.pat,step,t0,ac.currentTime,(i,t)=>uiQ.push({i,t}));
  uiQ.push({s:step,t:t0});nextT+=sd;step=(step+1)%N;}}
function setHead(s){$$('#grid .cell.head').forEach(c=>c.classList.remove('head'));headS=s;if(s>=0){$$(`#grid .cell[data-c$="-${s}"]`).forEach(c=>c.classList.add('head'));}}
function flash(i){const r=$('#rn'+i);if(r){r.classList.add('lit');setTimeout(()=>r.classList.remove('lit'),110);}}
function loop(){if(!playing)return;const now=ac.currentTime;while(uiQ.length&&uiQ[0].t<=now){const e=uiQ.shift();if('bar'in e)setBarHead(e.bar);else if('s'in e)setHead(e.s);else flash(e.i);}requestAnimationFrame(loop);}
/* Leiern im Echo beginnt bei jedem Start an derselben Stelle, live wie im Bounce */
function lfoAb(t){const o=ac.createOscillator();o.frequency.value=.55;o.connect(G.lfoG);o.start(t);try{G.lfo.stop(t);}catch(e){}G.lfo=o;}
function play(){if(!audio())return;playing=true;step=0;songBar=-1;nextT=ac.currentTime+.06;lfoAb(nextT+.04);uiQ=[];sched();timer=setInterval(sched,25);$('#play').classList.add('on');$('#play').setAttribute('aria-label','Stopp');$('#playIco').innerHTML='<rect x="5" y="5" width="14" height="14" rx="1"/>';requestAnimationFrame(loop);}
function stop(){playing=false;clearInterval(timer);uiQ=[];setHead(-1);setBarHead(-1);songBar=-1;if(ac)mAuto(-1,0);$('#play').classList.remove('on');$('#play').setAttribute('aria-label','Abspielen');$('#playIco').innerHTML='<path d="M6 4L20 12L6 20Z"/>';}
$('#play').addEventListener('click',()=>playing?stop():play());
$('#stopSign').addEventListener('click',()=>{if(playing)stop();gong();const s=$('#stopSign');if(!reduce()){s.classList.remove('hit');s.getBoundingClientRect();s.classList.add('hit');}});
document.addEventListener('keydown',e=>{if(e.repeat||crushing||e.metaKey||e.ctrlKey||e.altKey)return;const tg=e.target.tagName;if(tg==='INPUT'||tg==='SELECT')return;
 if(e.key===' '&&!e.target.closest('button,.knob')){e.preventDefault();playing?stop():play();}
 if(e.key==='Escape'&&curEd>=0)closeDetail();});

/* ---------- demo press ---------- */
const DEMO_MS=600000;let demoLeft=DEMO_MS,lastTick=performance.now(),crushing=false;
function renderDemo(){const s=Math.ceil(demoLeft/1000);$('#clock').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('#needle').setAttribute('transform',`rotate(${-135+270*(1-demoLeft/DEMO_MS)})`);$('#demo').classList.toggle('warn',demoLeft<60000&&$('#demoOn').checked);$('#demo').classList.toggle('off',!$('#demoOn').checked);}
setInterval(()=>{const now=performance.now();if($('#demoOn').checked&&!crushing&&$('#expWin').hidden){demoLeft-=now-lastTick;if(demoLeft<=0){demoLeft=0;crush();}}lastTick=now;renderDemo();},250);
$('#demoOn').addEventListener('change',renderDemo);
$('#pressNow').addEventListener('click',()=>crush());
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const F={fill:'forwards'};
let knitRaf=0;function knit(a,b,dur){cancelAnimationFrame(knitRaf);const el=$('#knitD'),cr=$('#plug .crum'),t0=performance.now();const step=now=>{const p=Math.min(1,(now-t0)/dur),v=a+(b-a)*p;el.setAttribute('scale',v.toFixed(1));cr.style.opacity=Math.min(.85,v/70).toFixed(2);if(p<1)knitRaf=requestAnimationFrame(step);};knitRaf=requestAnimationFrame(step);}
function cracks(n,span){for(let k=0;k<n;k++)setTimeout(()=>crack(),Math.random()*span);}
/* Geräusche der 3D-Presse */
function hydr(dur){if(!audio())return;const t=ac.currentTime,f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=330;f.Q.value=1.2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.12);g.gain.setValueAtTime(.16,t+Math.max(.13,dur-.15));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.1);f.connect(g).connect(fx);
 for(const[d,k]of[[0,52],[5,104.6],[-7,156]]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(k*.86,t);o.frequency.linearRampToValueAtTime(k*1.1,t+dur);o.detune.value=d;o.connect(f);o.start(t);o.stop(t+dur+.12);}noise(fx,t,.05,dur,'bandpass',2400,1.2);}
function clang(){if(!audio())return;const t=ac.currentTime;metal(fx,t,142,[1,1.58,2.31,3.42,4.9],.2,1.1,'triangle');noise(fx,t,.5,.05,'bandpass',1500,1);osc(fx,t,'sine',120,.6,.25,48,.18);}
function slam(){thud();if(!ac)return;const t=ac.currentTime;osc(fx,t,'sine',70,1,1.3,24,.9);metal(fx,t,96,[1,1.41,2.13,2.97,4.2,5.8],.22,2.2,'triangle');noise(fx,t,.8,.9,'lowpass',340,.7);}
function ping(){if(!audio())return;const t=ac.currentTime;metal(fx,t,900+Math.random()*700,[1,2.76,5.4],.07,.5);for(let k=1;k<4;k++)metal(fx,t+.9+k*.16/k,1100+Math.random()*500,[1,2.7],.035/k,.14);}
function pop(){if(!audio())return;const t=ac.currentTime;osc(fx,t,'sine',60,.8,.35,190,.2);noise(fx,t,.4,.25,'bandpass',700,.9);clang();}
function beep(){if(!audio())return;const t=ac.currentTime,g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.7;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(1.1,t+.02);g.gain.setValueAtTime(1.1,t+.44);g.gain.exponentialRampToValueAtTime(.0001,t+.56);f.connect(g).connect(fx);for(const k of[440,443,660]){const o=ac.createOscillator();o.type='square';o.frequency.value=k;o.connect(f);o.start(t);o.stop(t+.6);}}
function knock(v=1){if(!audio())return;const t=ac.currentTime;osc(fx,t,'sine',310,.7*v,.09,150,.06);noise(fx,t,.6*v,.03,'bandpass',900,1.6);metal(fx,t,620,[1,1.7,2.6],.05*v,.22);}
const SND={siren,hydr,clang,crunch,creak,cracks,slam,thud,flick,ping,pop,beep,knock,ghost:ghostStart};
/* Kaputter Nachhall in der Presse: der zuletzt offene Loop (Pattern oder Arrangement) läuft noch ein paar Sekunden mit, leise im Hintergrund, verzerrt, mit Aussetzern, immer langsamer und tiefer */
let ghost=null;const GHOST_S=8;
function ghostStart(){if(!audio()||ghost)return;const arr=S.view==='arr',A=S.arr,pats=arr?A.cells.slice(0,A.bars).map(k=>k<0?null:S.pats[k]):[S.pat];if(!pats.some(p=>p&&p.some(r=>r.some(v=>v>0))))return;
 const lo=ac.createBiquadFilter(),hi=ac.createBiquadFilter(),pre=ac.createGain(),sh=ac.createWaveShaper(),out=ac.createGain(),t0=ac.currentTime+.08,N=2048,c=new Float32Array(N);
 hi.type='highpass';hi.frequency.value=170;lo.type='lowpass';lo.frequency.value=2600;pre.gain.value=2.6;for(let i=0;i<N;i++){const x=(i*2+1)/N-1,y=Math.tanh(x*7);c[i]=Math.round(y*7)/7;}sh.curve=c;
 out.gain.setValueAtTime(.0001,ac.currentTime);out.gain.linearRampToValueAtTime(.15,t0+.12);out.gain.setValueAtTime(.15,t0+3.2);out.gain.linearRampToValueAtTime(0,t0+GHOST_S);
 master.disconnect();master.connect(hi).connect(lo).connect(pre).connect(sh).connect(out).connect(ac.destination);
 const g=ghost={out,timer:0,next:t0,step:0,bar:0,gap:0},M=S.res;if(arr)mAuto(0,t0);
 const tick=()=>{while(g.next<ac.currentTime+.35){const u=(g.next-t0)/GHOST_S;if(u>=1){clearInterval(g.timer);setTimeout(()=>{if(ghost===g)ghostStop();},700);return;}
   const sd=240/S.bpm/M*(1+.55*u*u);if(g.gap>0)g.gap--;else if(Math.random()<.05+.10*u)g.gap=1+(Math.random()*3|0);
   const pat=pats[g.bar],solo=S.inst.some(x=>x.solo),t=Math.max(ac.currentTime,g.next+swingOff(g.step,sd));if(pat&&!g.gap)pat.forEach((row,i)=>{const v=row[g.step];if(v>0&&!S.inst[i].mute&&(!solo||S.inst[i].solo))hit(i,t+Math.random()*.012*u,velOf(i,v),tonOf(i,v)-7*u*u-Math.random()*1.2*u,v);});
   g.next+=sd;if(++g.step>=M){g.step=0;g.bar=(g.bar+1)%pats.length;if(arr)mAuto(g.bar,g.next);}}};
 tick();g.timer=setInterval(tick,40);}
function ghostStop(){const g=ghost;if(!g)return;ghost=null;clearInterval(g.timer);try{g.out.disconnect();}catch(e){}rebuildGraph();}
async function crush(){
 if(crushing)return;if(reduce())return crush2D();if(!window.Press3D||!window.THREE)return crush2D('3D-Modul nicht geladen');
 crushing=true;stop();closeDetail();closeWin();audio();const plug=$('#plug');
 const ok=await Press3D.run(plug,{sign:$('#stopSign').getBoundingClientRect(),manual:window.__pressManual,sound:SND,hide(){plug.style.visibility='hidden';document.body.classList.add('void');}});
 if(!ok){plug.style.visibility='';document.body.classList.remove('void');crushing=false;return crush2D(Press3D.error||'unbekannt');}
 showScrapped();}
async function crush2D(why){$('#press2d').textContent=why?'Hinweis: Die 3D-Presse läuft auf diesem Gerät nicht ('+why+').':'';
 if(crushing)return;crushing=true;stop();closeDetail();closeWin();audio();
 const plug=$('#plug'),stage=$('#stage'),L=$('#jawL'),R=$('#jawR'),T=$('#jawT'),B=$('#jawB'),cw=$('#cubeW');
 stage.style.minHeight=stage.offsetHeight+'px';
 if(reduce()){plug.style.opacity=0;thud();showScrapped();return;}
 plug.classList.add('alarm');siren();await sleep(950);plug.classList.remove('alarm');
 const SW=stage.clientWidth,SH=stage.clientHeight,PW=plug.offsetWidth,PH=plug.offsetHeight,s=Math.round(Math.max(90,Math.min(170,PW*.18))),w1=PW*.36,ez='cubic-bezier(.3,.7,.3,1)';
 [L,R,T,B].forEach(j=>{j.hidden=false;});
 const mv=(el,ax,a,b,dur,e)=>el.animate([{transform:`translate${ax}(${a}px)`},{transform:`translate${ax}(${b}px)`}],{duration:dur,easing:e,...F});
 mv(L,'X',-SW/2,-SW/2,1);mv(R,'X',SW/2,SW/2,1);mv(T,'Y',-SH/2,-SH/2,1);mv(B,'Y',SH/2,SH/2,1);
 ghostStart();crunch();creak(3.6);cracks(3,700);
 mv(L,'X',-SW/2,-PW/2,700,'ease-in');mv(R,'X',SW/2,PW/2,700,'ease-in');
 await sleep(700);
 plug.classList.add('crumple');knit(0,40,1700);cracks(7,1700);
 plug.animate([{transform:'none'},{transform:`scaleX(${w1/PW}) skewY(3deg)`}],{duration:1700,easing:ez,...F});
 mv(L,'X',-PW/2,-w1/2,1700,ez);mv(R,'X',PW/2,w1/2,1700,ez);
 await sleep(1900);
 mv(T,'Y',-SH/2,-PH/2,700,'ease-in');mv(B,'Y',SH/2,PH/2,700,'ease-in');
 await sleep(700);crunch();
 knit(40,95,1700);cracks(8,1700);creak(1.8);
 plug.animate([{transform:`scaleX(${w1/PW}) skewY(3deg)`},{transform:`scale(${s/PW},${s/PH}) rotate(-5deg)`}],{duration:1700,easing:ez,...F});
 mv(T,'Y',-PH/2,-s/2,1700,ez);mv(B,'Y',PH/2,s/2,1700,ez);mv(L,'X',-w1/2,-s/2,1700,ez);mv(R,'X',w1/2,s/2,1700,ez);
 await sleep(1800);
 thud();crack();plug.style.opacity=0;cw.style.setProperty('--s',s+'px');cw.hidden=false;
 cw.animate([{transform:'translate(-50%,-50%) scale(1.08)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:160,...F});
 await sleep(600);
 mv(L,'X',-s/2,-SW/2,900,'ease-in-out');mv(R,'X',s/2,SW/2,900,'ease-in-out');mv(T,'Y',-s/2,-SH/2,900,'ease-in-out');mv(B,'Y',s/2,SH/2,900,'ease-in-out');
 await sleep(1700);
 flick();
 cw.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-50%) translate(-22px,10px) rotate(-10deg) scale(.95,1.05)',offset:.3},{transform:`translate(-50%,-50%) translate(${SW*.75}px,${-SH*1.1}px) rotate(600deg) scale(.45)`}],{duration:1500,easing:'cubic-bezier(.5,0,.75,.2)',...F});
 await sleep(1550);
 [L,R,T,B].forEach(j=>{j.getAnimations().forEach(a=>a.cancel());j.hidden=true;});
 showScrapped();}
let reopening=false;document.body.appendChild($('#scrapped'));
function showScrapped(){const sc=$('#scrapped');sc.hidden=false;sc.animate([{opacity:0},{opacity:1}],{duration:400});$('#reopen').focus({preventScroll:true});}
$('#reopen').addEventListener('click',async()=>{if(window.Press3D&&Press3D.cur&&!reopening){reopening=true;$('#scrapped').hidden=true;try{await Press3D.exit(SND);}catch(e){}reopening=false;}else if(reopening)return;
 const plug=$('#plug'),cw=$('#cubeW');
 [plug,cw].forEach(el=>el.getAnimations().forEach(a=>a.cancel()));cw.hidden=true;$('#scrapped').hidden=true;plug.classList.remove('crumple');cancelAnimationFrame(knitRaf);$('#knitD').setAttribute('scale','0');$('#plug .crum').style.opacity='';plug.style.opacity='';$('#stage').style.minHeight='';plug.style.visibility='';document.body.classList.remove('void');if(window.Press3D)Press3D.dispose();scrollTo(0,0);
 ghostStop();keep();S=fresh();initAll();startGroove();
 demoLeft=DEMO_MS;lastTick=performance.now();crushing=false;renderDemo();
 if(!reduce())plug.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});});

/* ---------- Ansicht + Arrangement ---------- */
let songBar=-1,songPat=null;
const LANES=[{k:'filt',n:'Filter',kn:[['f','Freq',0,1,.35,.01,'lpf'],['res','Reso',0,1,.35,.01,'pct']]},
 {k:'sweep',n:'Sweep',kn:[]},
 {k:'drive',n:'Zerre',kn:[['amt','Drive',0,1,.5,.01,'pct'],['out','Output',-24,6,0,.5,'db']]},
 {k:'echo',n:'Echo',kn:[['amt','Menge',0,1,.45,.01,'pct'],['fb','Feedb.',0,.9,.5,.01,'pct']]},
 {k:'hall',n:'Halle',kn:[['amt','Menge',0,1,.5,.01,'pct']]}];
function mParams(){if(!ac||!G.mDsh)return;const m=S.arr.mfx,t=ac.currentTime;G.mDsh.curve=driveCurve('grunge',m.drive.amt);G.mDin.gain.setTargetAtTime(1+m.drive.amt*8,t,.02);G.mDo.gain.setTargetAtTime(zk('arr',m.drive.amt)*Math.pow(10,(m.drive.out||0)/20)/(1+m.drive.amt*3.2),t,.02);
 G.mFb.gain.setTargetAtTime(m.echo.fb*.85,t,.02);G.mDel.delayTime.setTargetAtTime(.75*60/S.bpm,t,.05);}
/* Filterfahrt: Hochpass, der in genau einem Takt von 10 kHz ganz aufmacht (1, High-Low) oder zudreht (2, Low-High). In kleinen Schritten statt per Rampe, siehe Safari-Hinweis in CLAUDE.md */
let swT0=0;const SWN=48,swF=(d,u)=>20*Math.pow(500,d===1?1-u:u);
function sweepAuto(d,now){const cur=ac.currentTime,L=240/S.bpm/SWN,t=Math.max(cur,now?swT0:swT0-.012);
 G.mH.forEach(h=>{const q=h.frequency;q.cancelScheduledValues(t);if(!d){q.setTargetAtTime(10,t,.002);return;}
  let any=false;for(let i=0;i<SWN;i++){const a=swT0+i*L;if(a+L<=cur)continue;q.setTargetAtTime(swF(d,i/(SWN-1)),Math.max(a,cur),any?L/2:.003);any=true;}if(!any)q.setTargetAtTime(swF(d,1),t,.01);});}
function mAuto(bar,when){if(!ac||!G.mF)return;const m=S.arr.mfx,t=Math.max(ac.currentTime,when||0),on=k=>bar>=0&&S.view==='arr'&&!!m[k].on[bar],tc=.025;
 G.mF.frequency.setTargetAtTime(on('filt')?P.lp(m.filt.f):20000,t,tc);G.mF.Q.setTargetAtTime(on('filt')?.7+m.filt.res*12:.7,t,tc);
 if(when)swT0=t;sweepAuto(on('sweep')?m.sweep.on[bar]:0,!when);
 G.mDw.gain.setTargetAtTime(on('drive')?1:0,t,tc);G.mDd.gain.setTargetAtTime(on('drive')?0:1,t,tc);
 G.mES.gain.setTargetAtTime(on('echo')?m.echo.amt:0,t,tc);G.mHS.gain.setTargetAtTime(on('hall')?m.hall.amt*1.2:0,t,tc);
 G.mDel.delayTime.setTargetAtTime(.75*60/S.bpm,t,.05);}
function setView(v){if(S.view===v)return;S.view=v;$('#arrSec').hidden=v!=='arr';$('.seq').hidden=v==='arr';$('.fxc').hidden=v==='arr';
 $$('.vtabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));if(v==='arr')renderArr();else{renderPats();renderCells();setBarHead(-1);}
 /* mitten im Takt: das laufende Pattern spielt bis zum Taktende weiter, dann beginnt das Arrangement */
 if(playing){if(v!=='arr')mAuto(-1,0);else if(songBar<0)songPat=S.pat;else{const k=S.arr.cells[songBar];songPat=k<0?null:S.pats[k];mAuto(songBar,0);}}
 const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('.vtabs')){const t=(v==='arr'?$('#arrSec'):$('.seq')).querySelector('[data-view="'+v+'"]');if(t)t.focus({preventScroll:true});}}
document.addEventListener('click',e=>{const b=e.target.closest('.vtabs [data-view]');if(b)setView(b.dataset.view);});
const ROWS_PAT=4,hasPat=k=>S.pats[k].some(r=>r.some(v=>v>0));
const SWT=['','High→Low','Low→High'],SWI=d=>`<svg viewBox="0 0 24 16" aria-hidden="true"><path d="${d===1?'M2 2L22 14H2Z':'M2 14L22 2V14Z'}"/></svg>`;
const BMAX=64;
function renderArr(){const A=S.arr,N=A.bars,w=$('#awrap');
 const rows=`26px repeat(4,34px) 26px repeat(${LANES.length},40px)`;w.style.setProperty('--rows',rows);
 const lab=`<div class="alabs"><span></span>${[0,1,2,3].map(k=>`<div class="alab"><button class="rn${hasPat(k)?' has':''}" data-edit="${k}" title="Pattern ${'ABCD'[k]} im Step Sequencer bearbeiten">Pattern ${'ABCD'[k]}<i>${hasPat(k)?'●':'leer'}</i></button></div>`).join('')}
  <span class="sep">MASTER-KETTE</span>${LANES.map(L=>`<div class="lanelab"><button class="rn" data-lane="${L.k}" title="${L.n}: alle Takte an/aus">${L.n}</button>${L.k==='sweep'?`<div class="swsel" role="radiogroup" aria-label="Richtung der Filterfahrt">${[1,2].map(d=>`<button role="radio" data-sw="${d}" aria-checked="${A.mfx.sweep.dir===d}" title="${d===1?'Hochpass startet bei 10 kHz und macht in einem Takt ganz auf':'Hochpass dreht in einem Takt bis 10 kHz zu'}">${SWI(d)}${SWT[d]}</button>`).join('')}</div>`:''}${L.kn.map(q=>knob(`m.${L.k}.${q[0]}`,q[1],q[2],q[3],q[4],q[5],q[6],1,1)).join('')}</div>`).join('')}</div>`;
 const head=Array.from({length:N},(_,c)=>`<span class="an${c%4===0?' q':''}${c&&c%4===0?' bs':''}">${c+1}</span>`).join('');
 const pr=[0,1,2,3].map(k=>Array.from({length:N},(_,c)=>`<button class="acell${Math.floor(c/4)%2?' alt':''}${c&&c%4===0?' bs':''}${A.cells[c]===k?' on':''}" data-r="p${k}" data-bar="${c}" aria-label="Takt ${c+1}: Pattern ${'ABCD'[k]}" aria-pressed="${A.cells[c]===k}">${'ABCD'[k]}</button>`).join('')).join('');
 const lr=LANES.map(L=>Array.from({length:N},(_,c)=>`<button class="acell lane${Math.floor(c/4)%2?' alt':''}${c&&c%4===0?' bs':''}${A.mfx[L.k].on[c]?' on':''}${A.cells[c]<0?' dim':''}" data-r="${L.k}" data-bar="${c}" aria-label="Takt ${c+1}: ${L.n}${L.k==='sweep'?' '+SWT[A.mfx.sweep.on[c]]:''}" aria-pressed="${!!A.mfx[L.k].on[c]}">${L.k==='sweep'?(A.mfx.sweep.on[c]?SWI(A.mfx.sweep.on[c]):''):L.n[0]}</button>`).join('')).join('');
 const end=(e,t)=>`<div class="aend"><button class="btn aplus" data-ext="${e}+" title="Takt ${t} anbauen" aria-label="Takt ${t} anbauen"${N>=BMAX?' disabled':''}><b>+</b></button><button class="btn aminus" data-ext="${e}-" title="${e==='v'?'Ersten':'Letzten'} Takt wegnehmen (+ holt ihn zurück)" aria-label="${e==='v'?'Ersten':'Letzten'} Takt wegnehmen"${N<=1?' disabled':''}><b>−</b></button></div>`;
 w.innerHTML=lab+end('v','vorn')+`<div class="aview"><div class="adisp${N>20?' aeng':''}${N>36?' afein':''}" style="--bars:${N}">${head}${pr}<span class="sep"><em>AUTOMATION · AN/AUS PRO TAKT</em></span>${lr}</div></div>`+end('h','hinten');$('#barN').textContent=N;
 $$('#awrap .knob').forEach(renderKnob);
 $$('#barSeg button').forEach(b=>b.setAttribute('aria-checked',+b.dataset.bars===N));
 if(playing&&songBar>=0)setBarHead(songBar);}
function setBarHead(b){$$('#awrap .acell.head').forEach(c=>c.classList.remove('head'));if(b>=0)$$(`#awrap .acell[data-bar="${b}"]`).forEach(c=>c.classList.add('head'));}
/* Takte vorn oder hinten anbauen und wegnehmen. Weggenommene Takte merkt sich A.pre (vorn) bzw. das Ende der Listen (hinten), + holt sie zurück */
const arrPad=()=>{const A=S.arr;while(A.cells.length<A.bars)A.cells.push(-1);Object.values(A.mfx).forEach(m=>{while(m.on.length<A.bars)m.on.push(0);});};
function arrExt(x){const A=S.arr,M=Object.entries(A.mfx),add=x[1]==='+';if(add?A.bars>=BMAX:A.bars<=1)return;
 const mv=d=>{if(songBar>=0){songBar+=d;if(songBar<0)setBarHead(-1);}uiQ=uiQ.filter(e=>!('bar'in e)||(e.bar+=d)>=0);};
 if(x[0]==='v'){if(add){const o=A.pre.pop();A.cells.unshift(o?o.c:-1);M.forEach(([k,m])=>m.on.unshift(o?o.m[k]:0));mv(1);}
  else{const o={c:A.cells.shift(),m:{}};M.forEach(([k,m])=>o.m[k]=m.on.shift());A.pre.push(o);mv(-1);}}
 A.bars+=add?1:-1;arrPad();if(songBar>=A.bars)songBar=-1;renderArr();const b=$(`#awrap [data-ext="${x}"]`);if(b)b.focus({preventScroll:true});}
const arrIs=(r,b)=>{const A=S.arr;return r[0]==='p'?A.cells[b]===+r[1]:r==='sweep'?A.mfx.sweep.on[b]===A.mfx.sweep.dir:!!A.mfx[r].on[b];};
function arrSet(r,c,val){const A=S.arr;if(r[0]==='p'){const k=+r[1];A.cells[c]=val?k:(A.cells[c]===k?-1:A.cells[c]);}else A.mfx[r].on[c]=val?(r==='sweep'?A.mfx.sweep.dir:1):0;}
function arrRender1(){renderArr();}
const ads=new Map();
$('#awrap').addEventListener('pointerdown',e=>{const c=e.target.closest('.acell');if(!c)return;e.preventDefault();const r=c.dataset.r,b=+c.dataset.bar,cur=arrIs(r,b);const ad={r,val:!cur,done:new Set([b])};ads.set(e.pointerId,ad);arrSet(r,b,ad.val);renderArr();if(audio()&&!playing&&r[0]==='p'&&ad.val)audition(+r[1]);if(playing&&b===songBar)mAuto(songBar,0);});
addEventListener('pointermove',e=>{const ad=ads.get(e.pointerId);if(!ad)return;const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest('#awrap .acell');if(!c||c.dataset.r!==ad.r)return;const b=+c.dataset.bar;if(ad.done.has(b))return;ad.done.add(b);arrSet(ad.r,b,ad.val);renderArr();if(playing&&b===songBar)mAuto(songBar,0);});
dragEnd(e=>ads.delete(e.pointerId));
$('#awrap').addEventListener('keydown',e=>{const c=e.target.closest('.acell');if(!c||(e.key!==' '&&e.key!=='Enter'))return;e.preventDefault();const r=c.dataset.r,b=+c.dataset.bar,cur=arrIs(r,b);arrSet(r,b,!cur);renderArr();const n=$(`#awrap .acell[data-r="${r}"][data-bar="${b}"]`);if(n)n.focus();});
$('#awrap').addEventListener('click',e=>{const ed=e.target.closest('[data-edit]');if(ed){const k=+ed.dataset.edit;setView('seq');if(k!==S.cur){if(playing){S.next=k;renderPats();}else switchPat(k);}return;}
 const xt=e.target.closest('[data-ext]');if(xt){arrExt(xt.dataset.ext);return;}
 const sw=e.target.closest('[data-sw]');if(sw){S.arr.mfx.sweep.dir=+sw.dataset.sw;renderArr();const f=$(`#awrap [data-sw="${sw.dataset.sw}"]`);if(f)f.focus({preventScroll:true});return;}
 const ln=e.target.closest('[data-lane]');if(ln){const r=ln.dataset.lane,N=S.arr.bars;let all=true;for(let i=0;i<N;i++)all=all&&arrIs(r,i);for(let i=0;i<N;i++)arrSet(r,i,!all);renderArr();if(playing)mAuto(songBar,0);}});
$('#barSeg').addEventListener('click',e=>{const b=e.target.closest('[data-bars]');if(!b)return;S.arr.bars=+b.dataset.bars;arrPad();if(songBar>=S.arr.bars)songBar=-1;renderArr();});
$('#arrClear').addEventListener('click',()=>{const A=S.arr;A.pre=[];A.cells=A.cells.map(()=>-1);Object.values(A.mfx).forEach(m=>m.on=m.on.map(()=>0));renderArr();if(playing)mAuto(-1,0);});
function audition(k){/* kurzer Anspieler: erster Schlag des Patterns */const t=ac.currentTime+.02;S.pats[k].forEach((row,i)=>{const v=row[0];if(v>0&&!S.inst[i].mute)hit(i,t,velOf(i,v)*.8,tonOf(i,v),v);});}
/* ---------- Export Audio: Arrangement offline rendern, als MP3 oder WAV speichern ---------- */
const EX={fmt:'mp3',end:'tail',blob:null,name:'',busy:false,url:null,id:0};
const exMsg=t=>{$('#expMsg').textContent=t;};
function exReset(){if(EX.busy)return;EX.blob=null;EX.id++;if(EX.url){URL.revokeObjectURL(EX.url);EX.url=null;}const a=$('#expAudio');a.pause();a.removeAttribute('src');a.hidden=true;$('#expSave').hidden=true;$('#expGo').hidden=false;
 const A=S.arr,used=A.cells.slice(0,A.bars).some(k=>k>=0&&hasPat(k)),sec=A.bars*240/S.bpm;$('#expGo').disabled=!used;
 exMsg(used?`${A.bars} Takte · ${S.bpm} BPM · ${Math.floor(sec/60)}:${String(Math.round(sec%60)).padStart(2,'0')} min${EX.end==='tail'?' + Ausklang':''}`:'Das Arrangement ist noch leer.');}
function exRender(){/* eigener Offline-Klanggraph, dieselben Stimmen und Effekte wie live */
 const A=S.arr,SR=44100,bar=240/S.bpm,T0=.15,loopM=EX.end==='loop',len=A.bars*bar,pre=loopM?Math.min(A.bars,Math.ceil(6/bar)):0/* Vorlauf: Hallfahne vom Loop-Ende klingt in den Anfang */,tail=loopM?.1:7,M0=T0+pre*bar;
 const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,live={ac,sum,master,fx,noiseBuf,crackBuf,ins,G,irKey,irEnv},view=S.view;let off;
 try{offl=true;S.view='arr';off=ac=new O(2,Math.ceil((M0+len+tail)*SR),SR);G={};ins=[];irKey='';buildGraph();
  clearTimeout(irT);const h=S.fx.hall;G.conv.buffer=makeIR(h.type,h.size,SR).buf;
  const N=S.res,sd=bar/N;lfoAb(T0);
  for(let q=-pre;q<A.bars;q++){const b=(q+A.bars)%A.bars,t=M0+q*bar,k=A.cells[b];mAuto(b,t);if(k>=0)for(let s=0;s<N;s++)trig(S.pats[k],s,t+s*sd+swingOff(s,sd),T0,null);}
  mAuto(loopM?0:-1,M0+len);
  /* hält den Klanggraphen bis zum Ende wach, sonst kann der Browser Hall und Echo nach dem letzten Schlag wegräumen */
  const cs=ac.createConstantSource?ac.createConstantSource():null;if(cs){cs.offset.value=0;cs.connect(sum);cs.start(0);}off.keep={G,ins,sum,master,fx,cs};
 }finally{offl=false;S.view=view;({ac,sum,master,fx,noiseBuf,crackBuf,ins,G,irKey,irEnv}=live);}
 return new Promise((ok,no)=>{off.oncomplete=e=>{off.keep=null;ok({buf:e.renderedBuffer,from:Math.round(M0*SR),n:loopM?Math.round(len*SR):0,min:Math.round(len*SR)});};const r=off.startRendering();if(r&&r.catch)r.catch(no);});}
function exCut({buf,from,n,min}){let L=buf.getChannelData(0).slice(from,n?from+n:undefined),R=buf.getChannelData(1).slice(from,n?from+n:undefined);
 if(!n){/* Ausklang: bei Stille abschneiden, kurz ausblenden */let e=L.length-1;while(e>min&&Math.abs(L[e])<.0006&&Math.abs(R[e])<.0006)e--;e=Math.min(L.length,e+4410);L=L.slice(0,e);R=R.slice(0,e);const f=Math.min(8820,e);for(let i=0;i<f;i++){const k=i/f;L[e-1-i]*=k;R[e-1-i]*=k;}}
 return[L,R];}
async function exMp3([L,R],prog){if(!window.WasmMediaEncoder)await loadJs('vendor/mp3enc.min.js');const s=atob(window.MP3WASM),w=new Uint8Array(s.length);for(let i=0;i<s.length;i++)w[i]=s.charCodeAt(i);
 const enc=await WasmMediaEncoder.createEncoder('audio/mpeg',w);enc.configure({sampleRate:44100,channels:2,bitrate:320});const out=[],C=44100;
 for(let i=0;i<L.length;i+=C){out.push(enc.encode([L.slice(i,i+C).map(x=>x*.93),R.slice(i,i+C).map(x=>x*.93)]).slice());if(i%(C*6)===0){prog(i/L.length);await sleep(0);}}
 out.push(enc.finalize().slice());return new Blob(out,{type:'audio/mpeg'});}
function exWav([L,R]){const n=L.length,b=new ArrayBuffer(44+n*4),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,44100,true);v.setUint32(28,176400,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
 const q=x=>Math.max(-32768,Math.min(32767,Math.round(x*32767+Math.random()-Math.random())));for(let i=0;i<n;i++){v.setInt16(44+i*4,q(L[i]),true);v.setInt16(46+i*4,q(R[i]),true);}return new Uint8Array(b);}
function exZip(name,d){/* ZIP ohne Kompression: eine Datei */const T=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[i]=c;}let c=-1;for(let i=0;i<d.length;i++)c=T[(c^d[i])&255]^(c>>>8);c=(c^-1)>>>0;
 const nm=new TextEncoder().encode(name),now=new Date(),tm=now.getHours()<<11|now.getMinutes()<<5,dt=(now.getFullYear()-1980)<<9|(now.getMonth()+1)<<5|now.getDate();
 const hd=(sig,cen)=>{const b=new Uint8Array((cen?46:30)+nm.length),v=new DataView(b.buffer);let o=0;const u4=x=>{v.setUint32(o,x,true);o+=4;},u2=x=>{v.setUint16(o,x,true);o+=2;};u4(sig);if(cen)u2(20);u2(20);u2(0);u2(0);u2(tm);u2(dt);u4(c);u4(d.length);u4(d.length);u2(nm.length);u2(0);b.set(nm,cen?46:30);return b;};
 const a=hd(0x04034b50,false),z=hd(0x02014b50,true),e=new Uint8Array(22),v=new DataView(e.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,1,true);v.setUint16(10,1,true);v.setUint32(12,z.length,true);v.setUint32(16,a.length+d.length,true);return new Blob([a,d,z,e],{type:'application/zip'});}
/* In Claude läuft Speichern über die Download-Funktion der Seite, gehostet über einen normalen Link */
const inClaude=()=>!!(window.claude&&window.claude.use);let dlP=null;const getDl=()=>dlP||(dlP=inClaude()?window.claude.use('downloads').catch(()=>null):Promise.resolve(null));let dl=null;
async function exGo(){if(EX.busy)return;EX.busy=true;if(playing)stop();const go=$('#expGo');go.disabled=true;$$('#expWin .seg button').forEach(b=>b.disabled=true);exMsg('Bounce läuft …');let ok=false;
 try{await sleep(60);const pcm=exCut(await exRender()),base=`TrashCan-Drums_${S.bpm}BPM_${S.arr.bars}-Takte${EX.end==='loop'?'_Loop':''}`;let audioB;
  if(EX.fmt==='mp3'){audioB=EX.blob=await exMp3(pcm,p=>exMsg(`MP3 wird geschrieben … ${Math.round(p*100)} %`));EX.name=base+'.mp3';}
  else{const w=exWav(pcm);audioB=new Blob([w],{type:'audio/wav'});if(inClaude()){EX.blob=exZip(base+'.wav',w);EX.name=base+'.zip';}else{EX.blob=audioB;EX.name=base+'.wav';}}
  if(EX.url)URL.revokeObjectURL(EX.url);EX.url=URL.createObjectURL(audioB);const a=$('#expAudio');a.src=EX.url;a.hidden=false;
  dl=await Promise.race([getDl(),sleep(4000).then(()=>null)]);ok=true;
  $('#expSave').hidden=false;go.hidden=true;exMsg(`Fertig: ${EX.name} · ${(EX.blob.size/1048576).toFixed(1).replace('.',',')} MB`);
 }catch(e){console.warn('Export',e);exMsg('Das Bouncen hat nicht geklappt. Versuch es mit weniger Takten oder als '+(EX.fmt==='mp3'?'WAV':'MP3')+'.');}
 EX.busy=false;go.disabled=false;$$('#expWin .seg button').forEach(b=>b.disabled=false);if(ok)$('#expSave').focus({preventScroll:true});}
async function exSave(){if(!EX.blob)return;
 /* als App auf iPad und iPhone gibt es keinen normalen Download: Teilen-Menü mit „In Dateien sichern“ */
 if(navigator.standalone===true&&navigator.canShare){const f=new File([EX.blob],EX.name,{type:EX.blob.type});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});exMsg('Gespeichert: '+EX.name);}catch(e){exMsg(e&&e.name==='AbortError'?'Nicht gespeichert. Du kannst es noch mal versuchen.':'Speichern hat nicht geklappt. Versuch es noch mal.');}return;}}
 if(!inClaude()){const a=document.createElement('a');a.href=URL.createObjectURL(EX.blob);a.download=EX.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);exMsg('Gespeichert: '+EX.name);return;}
 if(!dl)dl=await getDl();if(!dl){exMsg('Speichern geht in dieser Ansicht nicht. Öffne die Seite im Browser auf claude.ai.');return;}
 try{await dl.save({filename:EX.name,data:EX.blob});exMsg('Gespeichert: '+EX.name);}
 catch(e){const c=e&&e.code;exMsg(c==='declined'?'Nicht gespeichert. Du kannst es noch mal versuchen.':c==='rate_limited'?'Kurz warten, dann noch mal speichern.':c==='too_large'?'Die Datei ist zu groß. Nimm MP3 oder weniger Takte.':'Speichern geht in dieser Ansicht nicht. Öffne die Seite im Browser auf claude.ai.');}}
function exClose(){if(EX.busy)return;$('#expWin').hidden=true;exReset();$('#expOpen').focus({preventScroll:true});}
$('#expOpen').addEventListener('click',()=>{if(playing)stop();getDl();$('#expWin').hidden=false;exReset();$('#expGo').focus({preventScroll:true});});
$('#expClose').addEventListener('click',exClose);$('#expGo').addEventListener('click',exGo);$('#expSave').addEventListener('click',exSave);
$('#expWin').addEventListener('click',e=>{if(e.target.id==='expWin'){exClose();return;}const b=e.target.closest('.seg button');if(!b||EX.busy)return;const g=b.parentElement;[...g.children].forEach(x=>x.setAttribute('aria-checked',x===b));EX[g.id==='expFmt'?'fmt':'end']=b.dataset.v;exReset();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#expWin').hidden)exClose();});
function initAll(){S.view='arr';setView('seq');renderPats();closeWin();INST.forEach((_,i)=>applyInst(i));applyFx();mParams();setBpm(S.bpm);renderRes();closeDetail();renderGrid();renderFx();sel.value=S.names[S.cur];$$('.knob').forEach(renderKnob);}
initAll();startGroove();renderDemo();addEventListener('resize',()=>{drawMini();drawWin();});if(document.fonts)document.fonts.ready.then(()=>{drawMini();});

/* ---------- Laden: Schriften, Texturen vorrendern, Bilder dekodieren, Audio vorbereiten ---------- */
async function bootUp(){const bar=$('#bootBar'),edge=$('#bootEdge'),pct=$('#bootPct'),box=$('#boot'),X0=20,W=527,t0=performance.now(),MIN=reduce()?400:2600;let real=0,shown=0,fin=false;
 const draw=()=>{const tl=Math.min(1,(performance.now()-t0)/MIN);shown+=(Math.min(real,tl)-shown)*.18;if(fin&&tl>=1&&real>=1)shown=Math.max(shown,.999);const w=W*shown;bar.setAttribute('width',w.toFixed(1));edge.setAttribute('x',(X0+w-2).toFixed(1));edge.style.opacity=shown>.995?0:.9;const v=Math.round(shown*100);pct.textContent='LADE '+v+' %';box.setAttribute('aria-valuenow',v);if(shown>=.999){done();return;}requestAnimationFrame(draw);};
 const done=()=>{bar.setAttribute('width',W);pct.textContent='BEREIT';pct.classList.add('ok');setTimeout(()=>{document.body.classList.remove('booting');sel.value=sel._v;box.classList.add('done');drawMini();setTimeout(()=>box.remove(),700);},reduce()?50:450);};
 requestAnimationFrame(draw);
 const steps=[];const add=(w,f)=>steps.push({w,f});
 add(2,()=>Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),sleep(2500)]));
 Object.entries(window.__tex||{}).forEach(([k,svg])=>add(2,()=>bakeTex(k,svg)));
 add(2,()=>Promise.all($$('img').map(i=>i.decode?i.decode().catch(()=>{}):0)));
 add(1,()=>{renderArr();drawMini();});
 add(3,()=>Promise.race([loadJs('vendor/three.press.min.js').then(()=>Promise.all([loadJs('js/press3d.js'),loadJs('js/crush-data.js')])).then(()=>window.Press3D&&Promise.all([Press3D.assets(),Press3D.sim()])),sleep(9000)]));
 const tot=steps.reduce((a,b)=>a+b.w,0);let acc=0;
 for(const st of steps){try{await st.f();}catch(e){}acc+=st.w;real=acc/tot;await sleep(16);}
 fin=true;real=1;}
const loadJs=src=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=no;document.head.appendChild(e);});
async function bakeTex(name,svg){const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;if(!c.width)return;c.getContext('2d').drawImage(img,0,0);const b=await new Promise(r=>c.toBlob(r,'image/png'));if(b)document.documentElement.style.setProperty(name,`url(${URL.createObjectURL(b)})`);}
bootUp();
/* Neue Version: package.json online mit der laufenden Version vergleichen, beim Start, beim Zurückkommen und alle 15 Minuten. Geladen wird erst auf Knopfdruck, der Beat kommt danach zurück */
$('#ver').textContent=VER?'Version '+VER:'';
const verNeu=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let k=0;k<3;k++)if((x[k]||0)!==(y[k]||0))return(x[k]||0)>(y[k]||0);return false;};
async function verCheck(){if(!VER||inClaude()||!/^http/.test(location.protocol))return;try{const r=await fetch('package.json',{cache:'no-store'});if(r.ok)$('#neuV').hidden=!verNeu(String((await r.json()).version||''),VER);}catch(e){}}
$('#neuVB').addEventListener('click',async()=>{const b=$('#neuVB');b.disabled=true;b.textContent='Lädt …';const s=stand();autoSave();try{if(LS.get('last')===s)sessionStorage.setItem('tcd.weiter','1');}catch(e){}
 try{await fetch('./',{cache:'reload'});}catch(e){}location.reload();});
try{if(sessionStorage.getItem('tcd.weiter')){sessionStorage.removeItem('tcd.weiter');restore();}}catch(e){}
verCheck();setInterval(verCheck,9e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck();});
/* Installierbare App: Offline-Speicher anmelden, sobald die Seite geladen ist */
if('serviceWorker'in navigator&&!inClaude())addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(e=>console.warn('Offline-Speicher',e)));
}
