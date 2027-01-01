// Voyelles : on n'ajoute que ce que deux lectures indépendantes donnent toutes les deux, et on ne touche jamais aux signes du livre.
const VOY=/[\u064B-\u0650\u0652]/,CH='\u0651';
const letters=w=>[...w.normalize('NFC').matchAll(/([^\p{M}])(\p{M}*)/gu)].map(m=>[m[1],m[2]]);
// « اً » et « ًا » : le tanwin est ramené sur la lettre d'avant pour pouvoir comparer
function tidy(L){for(let i=1;i<L.length;i++)if(/[اى]/.test(L[i][0])&&L[i][1].includes('\u064B')&&!L[i-1][1].includes('\u064B')){L[i][1]=L[i][1].replace('\u064B','');L[i-1][1]+='\u064B'}return L}
function agree(w,one,two){ // renvoie {v : mot à afficher, sure : les deux lectures sont d'accord partout}
  const no={v:w,sure:false};if(!one||!two)return no;
  const B=letters(w),T=tidy(letters(w)),X=[one,two].map(s=>tidy(letters(String(s).replace(/\u0640/g,'')))),same=c=>c.replace('ٱ','ا');
  const at=B.map((b,i)=>i).filter(i=>B[i][0]!=='\u0640');
  for(const R of X){if(R.length!==at.length||at.some((i,k)=>same(R[k][0])!==same(B[i][0])))return no;
    if(at.some((i,k)=>{const b=T[i][1].match(VOY)?.[0],r=R[k][1].match(VOY)?.[0];return b&&r&&b!==r||b&&b!=='\u0652'&&!r}))return no} // contredit le livre : lecture écartée
  let sure=true;const v=B.map(([c,m],i)=>{const k=at.indexOf(i);if(k<0)return c+m;
    const [a,b]=X.map(R=>[R[k][1].includes(CH),R[k][1].match(VOY)?.[0]||'']),soft=s=>s==='\u0652'?'':s;
    if(VOY.test(m)||VOY.test(T[i][1])){if(a[0]!==b[0])sure=false;return c+m+(a[0]&&b[0]&&!m.includes(CH)?CH:'')} // voyelle du livre gardée, chadda manquante ajoutée
    if(a[0]!==b[0]||soft(a[1])!==soft(b[1])){sure=false;return c+m}
    const mark=a[1]===b[1]?a[1]:'';return c+m+(a[0]&&!m.includes(CH)?CH:'')+mark}).join('');
  return{v,sure}}
const skeleton=w=>w.replace(/\p{M}/gu,'');
if(typeof module!=='undefined')module.exports={agree,letters,skeleton};
