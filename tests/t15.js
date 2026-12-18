const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v15.html');await p.waitForTimeout(300);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
// data consistency
const dc=await p.evaluate(()=>{var bad=[];['g3','g4'].forEach(k=>RSET[k].forEach(s=>{var j=[];s.g.forEach(g=>g.w.forEach(x=>j.push(x[0])));if(j.join(' ')!==s.de)bad.push(s.de+' | '+j.join(' '));s.g.forEach(g=>g.w.forEach(x=>{if(x[1]&&!R15[x[1]])bad.push('role '+x[1])}))}));return bad});ck(w+' sentence data consistent',dc.length===0);if(dc.length)console.log(dc);
// verbs at the end of subordinate clauses (rule check on data)
const vr=await p.evaluate(()=>{var bad=[];RSET.g4.forEach(s=>s.g.forEach(g=>{if(g.k==='sub'){var f=g.w.map(x=>x[1]);var last=f[f.length-1];if(last!=='FV')bad.push(s.de)}}));return bad});ck(w+' sub clauses end with finite verb',vr.length===0);
const roles=await p.evaluate(()=>{var u={};['g3','g4'].forEach(k=>RSET[k].forEach(s=>s.g.forEach(g=>{u['cl_'+g.k]=1;g.w.forEach(x=>{if(x[1])u[x[1]]=1})})));return Object.keys(u).sort().join(',')});ck(w+' all 9 roles used: '+roles,roles==='AKK,DAT,FV,INF,KONJ,S,V,cl_main,cl_sub');
for(const k of ['g3','g4']){
 await p.evaluate(k=>{nav('gr');U.gt=k;U.q=null;render()},k);
 const h=await p.evaluate(()=>[...document.querySelectorAll('#main h2, main h2, .card h2')].map(e=>e.textContent));
 ck(w+' '+k+' sections '+h.join('|'),['Sentence analysis','Step by step','Label the roles','Wrong and right','Common mistakes','Practice'].every(x=>h.includes(x)));
 const n=RSETlen=await p.evaluate(k=>RSET[k].length,k);
 ck(w+' '+k+' analysis has '+n+' sentences',await p.locator('.sa-s').count()===n);
 ck(w+' '+k+' legend lists 9 roles',(await p.locator('.sa-leg > span').count())===9);
 ck(w+' '+k+' pairs table rows',await p.locator('table.tb tbody tr').count()>=4);
 await noh(k);
 // exercise: wrong first, then right
 const nS=n;
 for(let si=0;si<nS;si++){
  const toks=await p.evaluate(()=>raToks(RSET[U.ra.k][U.ra.i]).map(x=>x[1]||'none'));
  // wrong attempt on first sentence only: label everything 'S'
  if(si===0){for(let j=0;j<toks.length;j++){await p.locator('button.sa-t').nth(j).click();await p.locator('.ra-pal button[data-v=S]').click()}
   await p.locator('[data-a=rachk]').click();const t1=await p.innerText('.card:has(.ra-pal)');const m=t1.match(/(\d+) \/ (\d+) words correct/);const exp=toks.filter(x=>x==='S').length;ck(w+' '+k+' wrong labels scored '+(m&&m[1])+'/'+(m&&m[2])+' expected '+exp,m&&+m[1]===exp&&+m[2]===toks.length);
   ck(w+' '+k+' wrong shows correction arrow',/→/.test(t1)||exp===toks.length);
   await p.locator('[data-a=rarst]').click();ck(w+' '+k+' reset clears',(await p.innerText('.card:has(.ra-pal)')).indexOf('words correct')<0)}
  for(let j=0;j<toks.length;j++){await p.locator('button.sa-t').nth(j).click();await p.locator('.ra-pal button[data-v='+toks[j]+']').click()}
  await p.locator('[data-a=rachk]').click();const t2=await p.innerText('.card:has(.ra-pal)');const m2=t2.match(/(\d+) \/ (\d+) words correct/);
  if(!(m2&&+m2[1]===toks.length)){ck(w+' '+k+' sentence '+si+' all correct',false)}
  if(si<nS-1)await p.locator('[data-a=ranext]').click()}
 ck(w+' '+k+' all sentences solved by UI',true);
 await p.locator('[data-a=ranext]').click();ck(w+' '+k+' next wraps to sentence 1',/Sentence 1 of/.test(await p.innerText('.card:has(.ra-pal)')));
 await noh(k+' exercise');
 // practice still works
 await p.evaluate(k=>{var f=k==='g3'?A.grq3:A.grq;f();render()},k);const q=await p.evaluate(()=>({n:U.q.items.length,mis:U.q.mis}));ck(w+' '+k+' practice '+q.n+' questions',q.mis==='gr.'+k&&q.n===(k==='g3'?20:19));
 await p.evaluate(()=>{U.q=null;render()})}
// other topics unaffected
for(const k of ['g1','g5','g10','g13']){await p.evaluate(k=>{U.gt=k;U.q=null;render()},k);const h=await p.innerText('body');const analysed=(k==='g1'||k==='g5');ck(w+' '+k+' diagram kept; exercise only where added (v24)',/Diagram/.test(h)&&(analysed?/Label the roles/.test(h):!/Label the roles/.test(h)))}
for(const pgn of ['home','h_de','h_en','h_it','review','prog','visual','vplus','skl','gr']){await p.evaluate(x=>{U.gt=null;U.q=null;nav(x)},pgn);await p.waitForTimeout(30);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))ck(w+' '+pgn+' hscroll',false)}
await p.evaluate(()=>{nav('gr');U.gt='g4';U.q=null;render()});await p.locator('.sa-s').first().scrollIntoViewIfNeeded();await p.screenshot({path:'v15_g4_'+w+'.png',fullPage:true});
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
