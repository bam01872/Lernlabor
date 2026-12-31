// Grundprüfung (neu aufgebaut 07.11.2026, das alte check.js ging mit dem gesperrten Repo verloren).
// Aufruf: node tests/check.js   (braucht playwright)
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.join(__dirname,'..');let fail=0;const bad=m=>{fail++;console.log('FEHLER: '+m)};
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),sw=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8');
// 1) Version: APPV in index.html = Cache-Name in sw.js
const appv=(html.match(/APPV=(\d+)/)||[])[1],swv=(sw.match(/lernlabor-v(\d+)/)||[])[1];
if(!appv||appv!==swv)bad(`APPV ${appv} passt nicht zu sw.js v${swv}`);
// 2) Dozentenversion muss baubar sein
if(html.split('const DOZENT=false;').length!==2)bad('const DOZENT=false; fehlt oder doppelt');
if(html.split('<title>Lernlabor</title>').length!==2)bad('<title>Lernlabor</title> fehlt oder doppelt');
if(!/html\{-webkit-text-size-adjust:100%;text-size-adjust:100%\}/.test(html))bad('html{-webkit-text-size-adjust:100%} fehlt (iOS vergrößert sonst Text in Kästen)');
// 3) Alle referenzierten Dateien vorhanden
for(const f of sw.match(/'([^']+\.(?:html|png|woff2|webmanifest))'/g).map(s=>s.slice(1,-1)))if(!fs.existsSync(path.join(ROOT,f)))bad('Datei fehlt: '+f);
// 3b) Regler-Einheiten ohne Trenner (v345: L₀ zeigte „m|L“ statt „m“)
for(const m of html.matchAll(/\['\w+','[^']*',-?[\d.]+,-?[\d.e]+,[\d.e]+,'([^']*)'/g))if(/[|~]/.test(m[1]))bad('Regler-Einheit mit Trenner: '+m[0]);
// 4) Browser: Start und jedes Thema / Üben ohne JS-Fehler
const MT={'.html':'text/html','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':MT[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,async()=>{
 const base='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 try{for(const vp of [{width:390,height:844},{width:1366,height:900}]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(base);await p.waitForTimeout(800);
  const sn=await p.evaluate(()=>{if(typeof M==='undefined')return[];const slug=n=>String(n).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');const SL={};return M.map((m,i)=>{let k=slug(m.name)||'thema-'+i;if(SL[k]!=null)k+='-'+i;SL[k]=i;return k})});if(sn.length<50)bad('zu wenige Themen: '+sn.length);
  for(const s of sn)for(const h of ['thema/'+s,'ueben/'+s]){errs.length=0;await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(60);
   if(errs.length)bad(`${vp.width}px #${h}: ${errs[0]}`)}
  {await p.evaluate(x=>location.hash=x,'thema/'+sn[0]);await p.waitForTimeout(200);const ok=await p.evaluate(()=>document.body.innerText.includes(M[0].name));if(!ok)bad('Thema 1 öffnet nicht per Adresse')}
  // v258: kein Auftrag-Knopf oben neben „Kurz erklärt“, der Auftrag steht nur bei den Reglern
  {await p.evaluate(x=>location.hash=x,'thema/hydraulik');await p.waitForTimeout(300);const r=await p.evaluate(()=>({g:!!document.querySelector('#uig'),a:!!document.querySelector('.panel>#auf+#ctls,.panel #auf.uia')}));if(r.g)bad(vp.width+'px: Auftrag-Knopf oben ist wieder da');if(!r.a)bad(vp.width+'px: Auftrag steht nicht bei den Reglern')}
  for(const h of ['ueben','pruefung','muendlich','']){errs.length=0;await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(150);if(errs.length)bad(`${vp.width}px #${h}: ${errs[0]}`)}
  // v383: Vorlesen-Knopf aus „Mündlich“ darf bei Prüfungsaufgaben nicht stehen bleiben (sonst zweimal „🔊 Vorlesen“)
  {await p.evaluate(()=>location.hash='muendlich');await p.waitForTimeout(300);await p.evaluate(()=>location.hash='pruefung');await p.waitForTimeout(300);
   await p.evaluate(()=>{const e=document.querySelector('button.exr');e&&e.click()});await p.waitForTimeout(300);
   const k=await p.evaluate(()=>[...document.querySelectorAll('.rdb')].filter(e=>e.offsetParent&&!e.closest('#erk,#psol')).length);if(k>1)bad(vp.width+'px: Vorlesen doppelt ('+k+'×) nach Mündlich')}
  // v383: Doppelbruch „(b / 2) / l“ nicht in lose Klammern zerlegen
  {const r=await p.evaluate(()=>{const o=[];for(const x of ['cos α = (b / 2) / l = 1','F_b = (F_G / 2) / sin 30° = 1','tan α = f / (L / 2) = 1']){const d=document.createElement('p');d.textContent=x;document.body.append(d);fracTxt(d.firstChild);const bad=[...d.querySelectorAll('.fn,.fd')].some(e=>/^[()]|[()]$/.test(e.textContent.replace(/^\((.*)\)$/,'$1'))&&!e.querySelector('.rp'));if(bad||!d.querySelector('.fr .fr'))o.push(x);d.remove()}return o});if(r.length)bad(vp.width+'px: Doppelbruch zerlegt: '+r.join(' | '))}
  // v303: Tutorial unter Ich, 7 Kapitel, Mini-Simulation mit Auftrag
  {errs.length=0;await p.evaluate(()=>location.hash='tutorial/4');await p.waitForTimeout(300);const r=await p.evaluate(()=>{const n=document.querySelectorAll('#tut .tunav button').length,u=document.querySelector('#tut [data-v="U"]');if(!u)return{n};u.value=24;u.dispatchEvent(new Event('input'));return{n,ok:!!document.querySelector('#tut .tuauf.ok'),vis:!document.querySelector('#tut').hidden}});
   if(r.n!==7||!r.ok||!r.vis)bad(vp.width+'px: Tutorial '+JSON.stringify(r));if(errs.length)bad(vp.width+'px #tutorial: '+errs[0])}
  // v305: Englisch (en.js): Umschalter unter Ich → Sonstiges, ohne JS-Fehler, Glossar mit deutschem Begriff; fehlende Übersetzungen nur als Hinweis
  if(vp.width===390){errs.length=0;await p.evaluate(()=>{localStorage.setItem('ll_lang','en');location.hash=''});await p.reload();await p.waitForTimeout(1200);
   const r=await p.evaluate(async()=>{const o={en:!!window.llEN,vis:getComputedStyle(document.body).visibility,lang:document.documentElement.lang};document.querySelector('#fs [data-g="3"]').click();await new Promise(q=>setTimeout(q,150));const s=document.querySelector('#nm [data-k="109"]');if(s)s.click();await new Promise(q=>setTimeout(q,150));o.sw=!!document.querySelector('#nm [data-k="114"]');o.menu=document.querySelector('#fs [data-g="0"]').textContent.trim();location.hash='glossar';await new Promise(q=>setTimeout(q,400));o.de=document.querySelectorAll('#gl .glde').length;return o});
   if(!r.en||r.vis!=='visible'||r.lang!=='en'||!r.sw||!/Home/.test(r.menu)||r.de<150)bad('Englisch: '+JSON.stringify(r));
   for(const s of sn.slice(0,200)){await p.evaluate(x=>location.hash=x,'thema/'+s);await p.waitForTimeout(40)}
   if(errs.length)bad('Englisch: '+errs[0]);
   const mi=await p.evaluate(()=>[...llEN.missing]);console.log(`Englisch: ${mi.length} Texte noch ohne Übersetzung (Hinweis, kein Fehler)`);
   await p.evaluate(()=>{localStorage.setItem('ll_lang','de');location.hash=''})}
  console.log(`${vp.width}px: ${sn.length} Themen geprüft`);await p.close()}}
 catch(e){bad(e.stack)}await b.close();srv.close();
 console.log(fail?`${fail} Fehler`:'Alles grün');process.exit(fail?1:0)});
