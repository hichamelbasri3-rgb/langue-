// Suivi de lecture : position et signets de chaque livre, activité de chaque jour.
// Un livre : {page,n,marks:[…],t}. Un jour : {p:['livre:page',…],c:{appareil:[mots ouverts,révisions]},t}. t = date de modification.
// v et r sur un jour : anciens compteurs, sans appareil ; on les garde et ils s'ajoutent au reste.
const dayId=(d=new Date())=>'jour-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const shift=(d,n)=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()+n);return x};
// deux appareils : pour un jour on garde tout, pour le reste la version la plus récente
// chaque appareil a son compteur : on prend le plus récent de chacun, et le total du jour est leur somme
const counts=(a,b)=>{const o={};for(const k of[...new Set([...Object.keys(a||{}),...Object.keys(b||{})])].sort())o[k]=[0,1].map(i=>Math.max(a?.[k]?.[i]||0,b?.[k]?.[i]||0));return o};
const total=(d,i)=>(d[i?'r':'v']||0)+Object.values(d.c||{}).reduce((n,x)=>n+x[i],0);
const bump=(d,dev,i)=>{const x=[...(d.c?.[dev]||[0,0])];x[i]++;return{...d,c:{...d.c,[dev]:x}}};
function merge(a,b){
  if(!a||!b)return a||b;
  if(a.p||b.p)return{p:[...new Set([...(a.p||[]),...(b.p||[])])].sort(),v:Math.max(a.v||0,b.v||0),r:Math.max(a.r||0,b.r||0),...(a.c||b.c?{c:counts(a.c,b.c)}:{}),t:Math.max(a.t,b.t)};
  return b.t>a.t?b:a}
const same=(a,b)=>['p','v','r','page','n','marks','but','t'].every(k=>JSON.stringify(a[k])===JSON.stringify(b[k]))&&JSON.stringify(counts(a.c))===JSON.stringify(counts(b.c));
const active=d=>!!d&&((d.p||[]).length>0||total(d,1)>0);
function streak(all,now=new Date()){let n=0,d=now;if(!active(all[dayId(d)]))d=shift(d,-1);while(active(all[dayId(d)])){n++;d=shift(d,-1)}return n}

// Recherche : sans voyelles, et sans distinguer les écritures d'une même lettre
const plain=s=>s.replace(/[\p{M}\u0640]/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
function search(pages,query){ // pages : listes de mots ; renvoie {p, a, b} : page, premier et dernier mot
  const q=plain(query).trim().split(/\s+/).join(' '),out=[];if(q.length<2)return out;
  pages.forEach((ws,p)=>{let s='';const at=ws.map(w=>{const i=s.length;s+=plain(w)+' ';return i});
    for(let i=s.indexOf(q);i>=0;i=s.indexOf(q,i+q.length))out.push({p,a:at.findLastIndex(x=>x<=i),b:at.findLastIndex(x=>x<i+q.length)})});
  return out}

// une cellule qui commence comme une formule serait exécutée par le tableur : l'apostrophe la garde en texte
const csv=rows=>'\ufeff'+rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""').replace(/\s+/g,' ').trim().replace(/^(?=[=+\-@])/,'\'')+'"').join(',')).join('\r\n');
if(typeof module!=='undefined')module.exports={dayId,shift,total,bump,merge,same,streak,plain,search,csv};
