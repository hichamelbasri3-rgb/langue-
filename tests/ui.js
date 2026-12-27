// node tests/ui.js <dossier des captures> [dark] : parcours complet avec un faux Claude et une fausse base (Playwright requis)
const {chromium}=require('playwright'),A=require('assert'),fs=require('fs'),path=require('path'),http=require('http'),S=process.argv[2],dark=process.argv[3]==='dark',ROOT=path.join(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.txt':'text/plain'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,path.normalize(q.url.split('?')[0]==='/'?'/index.html':q.url));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':(MIME[path.extname(f)]||'x/x')+';charset=utf-8'});r.end(d)})});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch();
const cx=await b.newContext({viewport:{width:400,height:860},hasTouch:true,colorScheme:dark?'dark':'light'}),p=await cx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await cx.addInitScript(()=>{
const mk=(w,n,ok)=>({n,w,fr:ok?'corrigé':'<b>x</b>',type:'nom',parts:[],lemme:w,racine:'ك ت ب',racineFr:'écrire',wazn:'مَفْعَل',waznTr:'mafʿal',waznFr:'lieu',lien:'ok',doute:ok?'':'d'});
window.calls=[];const s=async(q,o)=>{const check=q.includes('Fiches à vérifier :');window.calls.push({q,tier:o.modelTier});await new Promise(r=>setTimeout(r,60));if(o.signal?.aborted)throw{code:'cancelled'};if(window.failCheck&&check)throw{code:'rate_limited'};
 if(q.includes('Phrase à traduire'))return{text:'La phrase traduite.',truncated:false};
 const l=[...q.matchAll(/⟦(\d+):([^⟧]+)⟧/g)].map(m=>JSON.stringify(mk(m[2],+m[1],check))).join('\n');for(let i=0;i<l.length;i+=50)o.onText({delta:l.slice(i,i+50)});return{truncated:false}};
const mock=K=>{const rd=()=>JSON.parse(localStorage[K]||'{}');let cb;const fire=()=>cb&&cb({metadata:{fromCache:false},docs:Object.entries(rd()).map(([id,d])=>({id,data:()=>Object.freeze(d)}))});
const doc=id=>({set:async d=>{const x=rd();x[id]=d;localStorage[K]=JSON.stringify(x);fire()},delete:async()=>{const x=rd();delete x[id];localStorage[K]=JSON.stringify(x);fire()}});
return{doc,onSnapshot:f=>{cb=f;setTimeout(fire,30)}}},cols={'data/users/u1':mock('mockdb'),'data/users/u1/lists/suivi':mock('mocksuivi')};
window.said=[];window.files=[];
window.claude={use:async n=>({sample:s,user:{id:async()=>'u1'},db:{collection:c=>cols[c]},tts:{speak:async t=>{said.push(t)}},downloads:{save:async f=>{files.push(f)}}})[n]||null}});
const U='http://localhost:'+srv.address().port+'/',shot=n=>p.screenshot({path:S+'/'+(dark?'k':'')+n+'.png'}),z=x=>x.replace(/\s/g,'');
await p.goto(U+'#essai');await p.waitForSelector('#text span');
const bad=await p.evaluate(()=>{const r=[];document.querySelectorAll('#text span').forEach(e=>{e.click();if(document.querySelector('.roles')&&!document.querySelector('.big span')||!document.querySelector('#card .fr'))r.push(e.textContent)});return r});A.deepEqual(bad,[]);A.equal(await p.evaluate(()=>calls.length),0);
for(const i of[3,7,24]){await p.locator('#text span').nth(i).click();await p.click('.flag');A.equal(await p.getAttribute('.flag','aria-pressed'),'true')}
await p.locator('#text span').nth(7).click();await p.waitForTimeout(300);await shot('b');
A.deepEqual(errs,[]);
// livre : contexte + deux lectures
await p.goto(U+'#adab');await p.waitForSelector('#text .h1');await p.locator('#text span').nth(12).click();await p.waitForFunction(()=>document.querySelector('#card .fr')?.textContent==='<b>x</b>');A((await p.innerText('.sure')).includes('en cours'));A((await p.innerText('.doubt')).includes('d'));
await p.click('.flag');await p.waitForFunction(()=>document.querySelector('#card .fr')?.textContent==='corrigé');A.equal(await p.getAttribute('.flag','aria-pressed'),'true');
const c=await p.evaluate(()=>calls);A.deepEqual(c.map(x=>x.tier),['default','complex']);A.equal((c[0].q.match(/⟦0:/g)||[]).length,1);A(!c[0].q.includes('undefined'));fs.writeFileSync(S+'/prompt.txt',c[1].q);
await p.evaluate(()=>{failCheck=1});await p.locator('#text span').nth(14).click();await p.waitForFunction(()=>/Pas encore vérifié/.test(document.querySelector('.sure')?.textContent));await p.evaluate(()=>{failCheck=0});await p.click('.sure button');await p.waitForFunction(()=>document.querySelector('#card .fr')?.textContent==='corrigé');
await p.click('#card .x');await shot('c');await p.click('#all');await p.waitForFunction(()=>document.querySelector('#all').hidden);A((await p.innerText('#info')).includes('vérifiées'));
await p.reload();await p.waitForSelector('#text span');A(await p.locator('#all').isHidden(),'cache');
const all=+await p.getAttribute('#num','max');let got='';for(let i=0;i<all;i++){got+=await p.locator('#text').evaluate(e=>e.textContent);if(i<all-1)await p.keyboard.press('ArrowLeft'),await p.waitForFunction(n=>+document.querySelector('#num').value===n,i+2)}
A.equal(z(got),z(fs.readFileSync(ROOT+'/livres/adab.txt','utf8').replace(/^##? ([^|\n]*).*$/gm,'$1')));
const fs0=await p.evaluate(()=>getComputedStyle(document.querySelector('#text')).fontSize);await p.click('#aa');await p.click('#more');A.equal(parseInt(await p.evaluate(()=>getComputedStyle(document.querySelector('#text')).fontSize)),parseInt(fs0)+4);await p.click('#less');
for(const f of['nuit','sepia'])await p.click(`[data-v=${f}]`);A.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(243, 231, 205)');await p.click('[data-v=amiri]');await shot('h');await p.click('#opt .shut');await shot('i');
await p.click('#aa');await p.click('[data-v=auto]');await p.click('[data-v=naskh]');await p.click('#opt .shut');
// glisser : la page suivante vient de la gauche, un petit geste ne tourne pas, un geste vertical non plus
const cdp=await cx.newCDPSession(p),num=()=>p.inputValue('#num').then(Number),touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
const swipe=async(x,y,dx,dy,ms=16)=>{await touch('touchStart',x,y);for(let i=1;i<=8;i++){await touch('touchMove',x+dx*i/8,y+dy*i/8);await p.waitForTimeout(ms)}await touch('touchEnd');await p.waitForTimeout(420)};
await p.evaluate(()=>{const n=document.querySelector('#num');n.value=5;n.dispatchEvent(new Event('input'));n.dispatchEvent(new Event('change'))});A.equal(await num(),5);
await swipe(80,400,220,10);A.equal(await num(),6);await swipe(320,400,-220,10);A.equal(await num(),5);await swipe(200,400,40,0,60);A.equal(await num(),5);await swipe(200,600,20,-250);A.equal(await num(),5);A(await p.locator('#ghost').isHidden());A(await p.locator('#card').isHidden(),'pas de mot ouvert par erreur');
await touch('touchStart',80,400);for(let i=1;i<9;i++)await touch('touchMove',80+i*18,400);await p.waitForTimeout(60);await shot('j');await touch('touchEnd');await p.waitForTimeout(420);A.equal(await num(),6);
// signet, sommaire, recherche
await p.click('#mark');A.equal(await p.getAttribute('#mark','aria-pressed'),'true');await p.click('#where');A.equal(await p.locator('#marks .line').count(),1);A.equal(await p.locator('#chaps .line').count(),8);await p.waitForTimeout(250);await shot('l');await p.locator('#chaps .line').nth(3).click();A((await num())>6);
await p.click('#where');await p.locator('#marks .line').click();A.equal(await num(),6);
await p.click('#look');await p.fill('#fq','العلم');const hits=await p.locator('#hits .line').count();A(hits>5);await p.waitForTimeout(250);await shot('m');await p.locator('#hits .line').nth(3).click();A.match((await p.locator('#text .hit').first().textContent()).replace(/\p{M}/gu,''),/علم/);
// plein écran de lecture : toucher la marge
await p.locator('#page').click({position:{x:6,y:300}});A(await p.locator('header').isHidden());await p.locator('#page').click({position:{x:6,y:300}});A(await p.locator('header').isVisible());
// phrase, écoute, fiche tirée vers le bas
await p.locator('#text span').nth(2).click();await p.waitForFunction(()=>document.querySelector('#card .fr')?.textContent==='corrigé');await p.click('.ico');A.equal(await p.evaluate(()=>said.length),1);
await p.click('.phr button');await p.waitForFunction(()=>document.querySelector('.phr')?.textContent.includes('La phrase traduite.'));A(await p.locator('.fam').count()>0);await p.locator('#card').evaluate(e=>{e.scrollTop=e.scrollHeight});await shot('n');await p.locator('#card').evaluate(e=>{e.scrollTop=0});
const cb=await p.locator('#card').boundingBox();await swipe(200,cb.y+8,0,200);A(await p.locator('#card').isHidden(),'fiche fermée');
// une page compte après 5 secondes
await p.waitForTimeout(5200);await p.click('#next');await p.waitForTimeout(1700);const S1=await p.evaluate(()=>JSON.parse(localStorage.mocksuivi));A.equal(Object.entries(S1).find(([k])=>k.startsWith('jour-'))[1].p.length,1);A.deepEqual(S1['livre-adab'].marks,[5]);
// banque
await p.click('#back');await p.waitForSelector('.grid article');await shot('a');await p.click('#tabs a[href="#mots"]');await p.waitForSelector('#list details');A.equal(await p.locator('#list details').count(),4);
A.equal(await p.evaluate(()=>Object.values(JSON.parse(localStorage.mockdb)).filter(x=>x.f.fr==='corrigé').length),1);await shot('e');
await p.fill('#q','bureau');A.equal(await p.locator('#list details').count(),1);await p.fill('#q','');await p.click('[data-k=known]');A.equal(await p.locator('#list details').count(),0);await p.click('[data-k=all]');await p.click('#export');A.equal(await p.evaluate(()=>files[0].data.split('\r\n').length),5);await p.waitForTimeout(100);
await p.locator('#list summary').first().click();await p.waitForSelector('#list .fr');await p.click('#list .del');await p.click('#list .del');A.equal(await p.locator('#list details').count(),3);
await p.click('.go');await p.waitForSelector('#rev .big');await shot('f');await p.click('#rev .wide');await p.waitForTimeout(100);A.deepEqual(await p.locator('.marks small').allInnerTexts(),['1 min','6 min','10 min','4 j']);await shot('g');
await p.locator('.marks button').nth(3).click();for(let i=0;i<4;i++){await p.click('#rev .wide');await p.locator('.marks button').nth(2).click()}
A((await p.innerText('#rev')).includes('Révision terminée'));await p.waitForTimeout(100);
// autre appareil : meme base, copie locale vide
await p.evaluate(()=>new Promise(r=>{indexedDB.open('lecteur').onsuccess=e=>{const t=e.target.result.transaction('kv','readwrite');t.objectStore('kv').delete('banque');t.oncomplete=r}}));
await p.goto(U+'#mots');await p.reload();await p.waitForSelector('#list details');A.equal(await p.locator('#list details').count(),3);A((await p.innerText('#due')).includes('Rien à réviser'));
await p.click('#tabs a[href="#progres"]');await p.waitForSelector('.ring');A((await p.innerText('#stats')).includes('de réussite'));await p.locator('.step button').last().click();A((await p.innerText('.ring')).includes('/4'));await shot('o');
// autre appareil : la position et le signet reviennent de la base
await p.evaluate(()=>new Promise(r=>{for(const k in localStorage)if(k.startsWith('lecteur.page'))delete localStorage[k];indexedDB.open('lecteur').onsuccess=e=>{const t=e.target.result.transaction('kv','readwrite');t.objectStore('kv').delete('suivi');t.oncomplete=r}}));
const was=await p.evaluate(()=>JSON.parse(localStorage.mocksuivi)['livre-adab'].page);await p.goto(U+'#adab');await p.reload();await p.waitForFunction(n=>+document.querySelector('#num').value===n+1,was);
// texte perso
await p.goto(U+'#bibliotheque');await p.click('.add');await p.fill('#src','abc');await p.click('#read');A(await p.locator('#err').isVisible());await p.fill('#src','قال الرجل إن العلم نور. '.repeat(30));await p.click('#read');await p.waitForSelector('#text span');
for(const h of['','#mots','#progres','#essai'])for(const w of[360,1280]){await p.setViewportSize({width:w,height:800});await p.goto(U+h);await p.waitForTimeout(150);A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),h+w)}
await p.locator('#text span').nth(7).click();await p.waitForTimeout(300);await shot('d');
A.deepEqual(errs,[]);console.log('ui ok',all,'pages');await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)})
