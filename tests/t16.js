const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v16.html');await p.waitForTimeout(400);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
await p.evaluate(()=>{nav('vplus');U.vt='list';U.vk=null;render()});
const n=await p.evaluate(()=>VP.length);let withB=0,nonB=0,vcount=0,mism=[];
for(let i=0;i<n;i++){await p.evaluate(i=>{U.vk=i;render()},i);
 const r=await p.evaluate(i=>{var e=VP[i],f=cjForms(e);var has=document.querySelectorAll('.cjb').length;var rows=document.querySelectorAll('.cjb .cjr').length;
  var m=null;if(e.t==='v'){var fm=e.fm.split(' · ');var er=f.P[2].replace(/^er\/sie\/es /,''),pr=f.T[2].replace(/^er\/sie\/es /,''),pf=f.F[2].replace(/^er\/sie\/es /,'');
   if(er!==fm[0]||pr!==fm[1]||pf!==fm[2])m=[e.w,er,pr,pf,fm.join(' | ')]}
  return{t:e.t,has:has,rows:rows,m:m,w:e.w}},i);
 if(r.t==='v'){vcount++;if(r.has===1&&r.rows===18)withB++;if(r.m)mism.push(r.m)}else if(r.has===0)nonB++}
ck(w+' 26 verbs',vcount===26);ck(w+' block with 18 rows on all verbs ('+withB+')',withB===26);ck(w+' non-verbs have no block',nonB===n-26);
if(mism.length)console.log(JSON.stringify(mism));ck(w+' forms match principal parts (fm)',mism.length===0);
// spot checks
const sp=await p.evaluate(()=>{var g=w=>cjForms(VP.find(v=>v.w===w));return{a:g('vorschlagen'),b:g('sich bewerben'),c:g('entwickeln'),d:g('unterstützen'),e:g('zusammenarbeiten'),f:g('auswirken')}});
ck(w+' vorschlagen',sp.a.P[1]==='du schlägst vor'&&sp.a.T[1]==='du schlugst vor'&&sp.a.F[0]==='ich habe vorgeschlagen');
ck(w+' sich bewerben',sp.b.P[1]==='du bewirbst dich'&&sp.b.P[3]==='wir bewerben uns'&&sp.b.F[0]==='ich habe mich beworben'&&sp.b.T[0]==='ich bewarb mich');
ck(w+' entwickeln',sp.c.P[0]==='ich entwickle'&&sp.c.P[1]==='du entwickelst'&&sp.c.P[3]==='wir entwickeln'&&sp.c.T[0]==='ich entwickelte');
ck(w+' unterstützen',sp.d.P[1]==='du unterstützt'&&sp.d.T[1]==='du unterstütztest');
ck(w+' zusammenarbeiten',sp.e.P[1]==='du arbeitest zusammen'&&sp.e.T[4]==='ihr arbeitetet zusammen'&&sp.e.F[2]==='er/sie/es hat zusammengearbeitet');
ck(w+' auswirken',sp.f.P[2]==='er/sie/es wirkt sich aus'&&sp.f.F[2]==='er/sie/es hat sich ausgewirkt');
// quiz on every verb via UI-like path + sanity
let qbad=[];const vs=await p.evaluate(()=>VP.map((v,i)=>v.t==='v'?i:-1).filter(i=>i>=0));
for(const i of vs){const s=await p.evaluate(i=>{U.vk=i;U.q=null;render();A.cjq(i);var it=U.q.items,bad=[];it.forEach(x=>{if(x.o.length!==4||new Set(x.o).size!==4||x.o.indexOf(x.a)<0)bad.push(x.q+' '+JSON.stringify(x.o))});return{n:it.length,bad:bad,mis:U.q.mis}},i);
 if(s.n!==4||s.bad.length||s.mis!=='vplus')qbad.push([i,s])}
ck(w+' quiz data sane for 26 verbs',qbad.length===0);if(qbad.length)console.log(JSON.stringify(qbad).slice(0,800));
// run one quiz through the UI
await p.evaluate(()=>{U.q=null;U.vk=VP.findIndex(v=>v.w==='vorschlagen');render()});await p.click('[data-a=cjq]');
ck(w+' quiz started',await p.evaluate(()=>U.q&&U.q.items.length===4));
for(let k=0;k<4;k++){const ans=await p.evaluate(()=>U.q.items[U.q.i].a);const o=p.locator('button',{hasText:ans}).first();if(!(await o.count())){ck(w+' opt '+k,false);break}await o.click();const nx=p.locator('[data-a=qnext]');if(await nx.count())await nx.first().click();else break}
await noh('quiz');
await p.evaluate(()=>{U.q=null;U.vk=VP.findIndex(v=>v.w==='sich bewerben');render()});await noh('verb entry');
// other pages
for(const pg of ['gr','skl','vplus']){await p.evaluate(g=>{U.q=null;nav(g);render()},pg);await noh('page '+pg)}
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
