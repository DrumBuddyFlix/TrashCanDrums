// Rauchtest: lädt die Seite, spielt ab, bounct als MP3, presst und öffnet neu
import {chromium} from 'playwright';import http from 'node:http';import {readFile} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json','.txt':'text/plain','.woff2':'font/woff2'};
const srv=http.createServer(async(q,r)=>{try{const p=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));const b=await readFile(p);r.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(b);}catch{r.writeHead(404);r.end();}}).listen(0);
const url=`http://localhost:${srv.address().port}/`,errs=[],ok=(n,v)=>{console.log(v?'ok  ':'FEHLT',n);if(!v)errs.push(n);};
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage({viewport:{width:1180,height:820}});pg.on('pageerror',e=>errs.push(String(e)));pg.on('response',r=>{if(r.status()===404&&r.url().startsWith(url)&&!r.url().includes('favicon'))errs.push('404 '+r.url());});
await pg.goto(url);await pg.waitForSelector('#boot',{state:'detached',timeout:60000});ok('geladen',true);
ok('3D-Presse bereit',await pg.evaluate(()=>!!window.Press3D&&!!window.THREE));
ok('Offline-Speicher',await pg.evaluate(async()=>{await navigator.serviceWorker.ready;return (await(await caches.open('trashcan-v1')).keys()).length>30;}));
await pg.click('#play');await pg.waitForTimeout(800);ok('spielt',await pg.evaluate(()=>!!document.querySelector('#grid .cell.head')));await pg.click('#play');
const noten=()=>pg.evaluate(()=>[...document.querySelectorAll('#grid .cell')].map(c=>c.getAttribute('aria-description')).join());const vorher=await noten();
for(const[n,sw]of[[8,1],[12,0],[24,0],[16,1]]){await pg.click(`#resSeg [data-res="${n}"]`);ok(`Raster ${n}`,await pg.evaluate(([n,sw])=>document.querySelectorAll('#grid .cell').length===n*11&&document.querySelector('#swingBox').classList.contains('off')===!sw,[n,sw]));}
ok('Rasterwechsel verliert keine Noten',await noten()===vorher);
const muster=()=>pg.textContent('#vfd');const m0=await muster();await pg.click('[data-pat="1"]');ok('Muster-Anzeige folgt dem Pattern',await muster()!==m0);await pg.click('[data-pat="0"]');ok('Muster-Anzeige kommt zurück',await muster()===m0);
await pg.click('.seq [data-view=arr]');await pg.click('#barSeg [data-bars="4"]');await pg.click('[data-ext="v+"]');await pg.click('[data-ext="h+"]');ok('Takte vorn und hinten anbauen',await pg.textContent('#barN')==='6');await pg.click('[data-sw="2"]');await pg.click('.acell[data-r=sweep][data-bar="1"]');ok('Filterfahrt gesetzt',await pg.getAttribute('.acell[data-r=sweep][data-bar="1"]','aria-pressed')==='true');await pg.click('#expOpen');await pg.click('#expGo');await pg.waitForSelector('#expSave:not([hidden])',{timeout:120000});
const [d]=await Promise.all([pg.waitForEvent('download'),pg.click('#expSave')]);ok('MP3: '+d.suggestedFilename(),d.suggestedFilename().endsWith('.mp3'));await pg.click('#expClose');
await pg.evaluate(()=>{window.__pressManual=1;document.querySelector('#pressNow').click();});await pg.waitForFunction(()=>!!(window.Press3D.cur&&window.Press3D.cur.step),null,{timeout:60000});
for(const t of[0,3,6,9,12,15.4])await pg.evaluate(t=>{Press3D.cur.step(t);},t);await pg.screenshot({path:path.join(root,'tests','presse.png')});await pg.evaluate(()=>{Press3D.cur.finish();});
await pg.waitForSelector('#scrapped:not([hidden])');await pg.click('#reopen');await pg.waitForFunction(()=>!document.querySelector('#press3d'));ok('neu geöffnet',await pg.isVisible('#grid'));
await pg.waitForTimeout(700);await pg.screenshot({path:path.join(root,'tests','start.png')});await b.close();srv.close();if(errs.length){console.error('Fehler:',errs);process.exit(1);}console.log('Alles gut.');
