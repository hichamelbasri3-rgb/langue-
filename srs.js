// révision espacée : règles SM-2 et réglages classiques d'Anki (1 min, 10 min, 1 j, 4 j, facilité 2,5)
const MIN=6e4,DAY=864e5,midnight=(now,n)=>{const d=new Date(now);d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return +d};
function srs(c,g,now){ // g : 0 à revoir, 1 difficile, 2 correct, 3 facile
  const r={...c,reps:c.reps+1,again:c.again+(g===0)},mins=m=>{r.due=now+m*MIN},days=n=>{r.ivl=Math.min(36500,Math.max(1,Math.round(n)));r.state='review';r.step=0;r.due=midnight(now,r.ivl)};
  if(c.state==='review'){
    const late=Math.max(0,Math.floor((now-c.due)/DAY)),h=Math.max(c.ivl+1,Math.round(c.ivl*1.2)),b=Math.max(h+1,Math.round((c.ivl+late/2)*c.ease)),f=Math.max(b+1,(c.ivl+late)*c.ease*1.3);
    r.ease=Math.max(1.3,c.ease+[-.2,-.15,0,.15][g]);
    if(g)days([0,h,b,f][g]);else{r.state='relearn';r.ivl=1;mins(10)}
  }else if(c.state==='relearn'){if(g<2)mins(g?15:10);else days(c.ivl+(g===3))}
  else if(g===0){r.step=0;mins(1)}else if(g===1)mins(c.step?10:6);else if(g===3)days(4);else if(c.step)days(1);else{r.step=1;mins(10)}
  return r}
const wait=(c,now)=>{if(c.state!=='review')return Math.max(1,Math.round((c.due-now)/MIN))+' min';const n=Math.max(0,Math.round((c.due-midnight(now,0))/DAY));return n<31?n+' j':n<365?Math.round(n/30)+' mois':(n/365).toFixed(1).replace('.',',')+' ans'};
if(typeof module!=='undefined')module.exports={srs,midnight,wait};
