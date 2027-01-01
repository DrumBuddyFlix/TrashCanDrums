/* Live-Aufnahme (direkt vor dem Ausgang) gegen Bounce */
window.live3=async(h,bars=3)=>{const T=__T,S=T.S,ac=T.ac,SR=ac.sampleRate;S.human=h;T.setV('g.human',h);S.arr.bars=bars;S.arr.cells.fill(-1);for(let k=0;k<bars;k++)S.arr.cells[k]=0;
 const ex=(await T.exRender()),E=ex.buf.getChannelData(0);
 const rec=[],sp=ac.createScriptProcessor(4096,1,1),sil=ac.createGain();sil.gain.value=0;let t0=null;sp.onaudioprocess=e=>{if(t0===null)t0=e.playbackTime;rec.push(e.inputBuffer.getChannelData(0).slice());};
 const split=ac.createChannelSplitter(2);T.master.connect(split);split.connect(sp,0);sp.connect(sil).connect(ac.destination);
 await new Promise(r=>setTimeout(r,200));document.querySelector('#play').click();const bar=240/S.bpm;await new Promise(r=>setTimeout(r,(bar*bars+.5)*1000));document.querySelector('#play').click();await new Promise(r=>setTimeout(r,250));sp.disconnect();split.disconnect();
 const L=new Float32Array(rec.length*4096);rec.forEach((b,i)=>L.set(b,i*4096));
 const N=Math.round(bar*bars*SR*.95);
 // grob über Hüllkurve, dann fein über Kreuzkorrelation ausrichten
 const env=(x,s)=>{const o=[];for(let j=s;j+220<x.length;j+=220){let m=0;for(let k=0;k<220;k++)m+=x[j+k]**2;o.push(Math.sqrt(m));}return o;};
 const A=env(E,ex.from),B=env(L,0),n=Math.min(A.length,Math.floor(N/220));let bo=0,bc=-1;for(let o=0;o<Math.min(B.length-n,500);o++){let c=0,bb=0;for(let k=0;k<n;k++){c+=A[k]*B[o+k];bb+=B[o+k]**2;}c/=Math.sqrt(bb)+1e-9;if(c>bc){bc=c;bo=o;}}
 const M=Math.min(N,120000);let best=-2,lag=0;for(let d=-440;d<=440;d++){const s=bo*220+d;if(s<0)continue;let c=0,bb=0;for(let j=0;j<M;j+=3){const y=L[s+j]||0;c+=E[ex.from+j]*y;bb+=y*y;}c/=Math.sqrt(bb)+1e-9;if(c>best){best=c;lag=s;}}
 // Skalierung (Endbegrenzung) ausgleichen
 let xy=0,yy=0,xx=0;for(let j=0;j<N;j++){const x=E[ex.from+j],y=L[lag+j]||0;xy+=x*y;yy+=y*y;xx+=x*x;}
 // Pegelverlauf: größte Abweichung in 20-ms-Fenstern, nur laute Fenster
 let mx=0;const g=xy/yy;for(let j=0;j+882<N;j+=882){let a=0,b=0;for(let k=0;k<882;k++){a+=E[ex.from+j+k]**2;b+=((L[lag+j+k]||0)*g)**2;}if(a/882>.0004)mx=Math.max(mx,Math.abs(10*Math.log10(a/b)));}
 return{h,SR,korrelation:+(xy/Math.sqrt(xx*yy)).toFixed(4),groessteAbweichungDB:+mx.toFixed(2)};};
