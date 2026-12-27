// node tests/unites.js : règles de révision, suivi, recherche et export
const A=require('assert'),{srs,midnight}=require('../srs.js'),{dayId,shift,merge,same,streak,search,csv}=require('../suivi.js');
const now=+new Date(2026,11,25,21,0),M=6e4,n={state:'learn',step:0,ivl:0,ease:2.5,reps:0,again:0,due:now};
A.equal(srs(n,0,now).due-now,M);A.equal(srs(n,1,now).due-now,6*M);A.equal(srs(n,2,now).due-now,10*M);A.equal(srs(n,3,now).ivl,4);
let c=srs(srs(n,2,now),2,now);A.equal(c.ivl,1);A.equal(c.due,midnight(now,1));A.equal(c.state,'review');
const seq=[];for(let i=0;i<5;i++){c=srs(c,2,c.due);seq.push(c.ivl)}A.deepEqual(seq,[3,8,20,50,125]);
const f=srs(c,0,c.due);A.equal(f.state,'relearn');A(Math.abs(f.ease-2.3)<1e-9);A.equal(f.again,1);const g=srs(f,2,f.due);A.equal(g.ivl,1);A.equal(g.state,'review');
for(const i of[1,2,5,30]){const q={state:'review',ivl:i,ease:1.3,due:now,reps:1,again:0,step:0};const[a,b,d]=[1,2,3].map(k=>srs(q,k,now).ivl);A(i<a&&a<b&&b<d)}
let z={state:'review',ivl:5,ease:1.35,due:now,reps:0,again:0};A.equal(srs(z,0,now).ease,1.3);

const T=new Date(2026,11,27,10),on={p:['a:1'],v:1,r:0,t:1},S=(...n)=>Object.fromEntries(n.map(i=>[dayId(shift(T,-i)),on]));
A.equal(dayId(T),'jour-2026-12-27');A.equal(streak(S(0,1,2,4),T),3);A.equal(streak(S(1,2),T),2);A.equal(streak(S(2,3),T),0);A.equal(streak({},T),0);
A.equal(dayId(shift(new Date(2026,2,29,1),-1)),'jour-2026-03-28'); // changement d'heure
const x={p:['b:2','a:1'],v:3,r:1,t:5},y={p:['a:1','c:1'],v:2,r:4,t:9},m=merge(x,y);A.deepEqual(m,{p:['a:1','b:2','c:1'],v:3,r:4,t:9});A(same(merge(x,y),merge(y,x)));A(same(merge(m,y),m));
A.equal(merge({page:3,t:1},{page:9,t:2}).page,9);A.equal(merge({page:3,t:3},{page:9,t:2}).page,3);A.equal(merge(undefined,x),x);
const P=[['العِلْمُ','نورٌ'],['وآدابُ','الدارسِ','والعلمِ']];
A.deepEqual(search(P,'علم'),[{p:0,a:0,b:0},{p:1,a:2,b:2}]);A.deepEqual(search(P,'اداب الدارس'),[{p:1,a:0,b:1}]);A.deepEqual(search(P,'ع'),[]);A.deepEqual(search(P,'  '),[]);
A.equal(csv([['a"b','c\nd',null]]),'\ufeff"a""b","c d",""');
// leçons : chaque exemple se reconstruit depuis sa racine et son wazn, et chaque wazn mène à sa leçon
const W=require('../wazn.js'),nu=s=>s.normalize('NFC').replace(/\u0652/g,'');
for(const l of W.LECONS){A.equal(l.ex.length,5,l.w);for(const[r,m]of l.ex)A.equal(nu(W.form(l.w,r)),nu(m),l.w+' '+r)}
for(const F of W.FAMILLES)for(const l of F.lecons)A.equal(W.lecon({wazn:l.w,type:F.cle==='verbe'?'verbe, passé':F.cle==='pluriel'?'nom, pluriel':'nom'}),l);
// voyelles : seules les voyelles communes aux deux lectures sont mises, celles du livre ne bougent pas
const{agree,skeleton}=require('../voyelles.js'),same_=(a,b,m)=>A.equal(a.normalize('NFC'),b.normalize('NFC'),m);
let v=agree('كتاب','كِتَابٌ','كِتَابٌ');same_(v.v,'كِتَابٌ');A(v.sure);
v=agree('كتاب','كِتَابٌ','كِتَابٍ');same_(v.v,'كِتَاب');A(!v.sure);
v=agree('كُتب','كَتَبَ','كَتَبَ');same_(v.v,'كُتب');A(!v.sure);
v=agree('كتاب','كَاتِب','كَاتِب');same_(v.v,'كتاب');A(!v.sure);A.equal(skeleton('كِتَابٌ'),'كتاب');
console.log('unités ok');
