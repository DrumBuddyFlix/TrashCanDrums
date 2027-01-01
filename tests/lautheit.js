/* Gehörrichtige Lautheit (K-Bewertung, lauteste Stellen zählen wie bei LUFS) eines Bounces */
window.LUFS=async(buf,from,n)=>{const SR=buf.sampleRate,o=new OfflineAudioContext(2,n,SR),b=o.createBuffer(2,n,SR);for(let c=0;c<2;c++)b.getChannelData(c).set(buf.getChannelData(c).subarray(from,from+n));
 const s=o.createBufferSource(),a=o.createBiquadFilter(),h=o.createBiquadFilter();s.buffer=b;a.type='highshelf';a.frequency.value=1500;a.gain.value=4;h.type='highpass';h.frequency.value=38;h.Q.value=-6;s.connect(a).connect(h).connect(o.destination);s.start();
 const q=await o.startRendering(),L=q.getChannelData(0),R=q.getChannelData(1),B=Math.round(SR*.4),st=B>>2,E=[];for(let i=0;i+B<=n;i+=st){let e=0;for(let j=i;j<i+B;j++)e+=L[j]**2+R[j]**2;E.push(e/B);}
 const db=x=>-.691+10*Math.log10(x+1e-12),av=x=>x.reduce((p,c)=>p+c,0)/x.length;let G=E.filter(e=>db(e)>-70);const g=db(av(G))-10;G=G.filter(e=>db(e)>g);return db(av(G));};
const Z='.AaBb',GR={swag:null,
 dicht:["A..a..A.A..A..b.","....A..a.a..A..a","A.a.A.a.A.a.A.aB","......a.......B.","..........a.A...","...............A","..A.......B.....","A.......A.......","A...............","................","a...a...a...a..b"],
 duenn:["A.......A.......","....A.......A...","................","................","................","................","................","................","................","................","..a...a...a...a."]};
window.groove=k=>{const S=__T.S;if(!window.P0)P0=S.pats[0].map(r=>r.slice());S.pats[0]=S.pat=GR[k]?GR[k].map(r=>[...r].map(c=>Z.indexOf(c))):P0.map(r=>r.slice());S.raw[0]=S.pat.map(r=>{const x=Array(48).fill(0);r.forEach((v,s)=>x[s*3]=v);return x;});S.arr.bars=2;S.arr.cells.fill(-1);S.arr.cells[0]=S.arr.cells[1]=0;};
window.laut=async()=>{const q=await __T.exRender();return LUFS(q.buf,q.from,q.min);};
