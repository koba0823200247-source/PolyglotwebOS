const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const out={};
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html');
await p.evaluate(()=>nav('gr'));out.list=await p.locator('[data-a="grt"]').count();
for(const [t,act] of [['g3','grq3'],['g4','grq']]){
 await p.evaluate(()=>nav('gr'));await p.click('[data-a="grtop"]').catch(()=>{});
 await p.click(`[data-a="grt"][data-v="${t}"]`);
 out[t+'_h1']=await p.locator('#main h1').innerText();
 await p.click(`[data-a="${act}"]`);const n=await p.evaluate(()=>U.q.items.length);
 let c=0;while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){
  const it=await p.evaluate(()=>U.q.items[U.q.i]);
  if(it.t==='build'){for(const w of it.ans.split(' ')){const k=await p.evaluate(w=>{const q=U.q,i=q.items[q.i];const used=(q.pk||[]).map(x=>x[1]);for(let k=0;k<i.w.length;k++)if(i.w[k]===w&&used.indexOf(k)<0)return k;return -1},w);await p.click(`[data-a="bpk"][data-v="${k}"]`)}await p.click('[data-a="bchk2"]')}
  else{await p.click(`[data-a="qans"][data-v="${it.o.indexOf(it.a)}"]`)}
  await p.click('[data-a="qnext"]');c++;if(c>30)break}
 out[t]={n,sc:await p.evaluate(()=>U.q.sc)};
 out[t+'_dup']=await p.evaluate(t=>(t==='g3'?grItems3():grItems()).filter(i=>i.t!=='build'&&(new Set(i.o).size!==i.o.length||i.o.indexOf(i.a)<0)).length,t);
 // each wrong option distinct from answer, and answer appears exactly once
 await p.click('[data-a="qagain"]');
}
out.acc=await p.evaluate(()=>JSON.stringify(S.lg.de));
await p.evaluate(()=>{U.gt=null;nav('h_de')});out.hub=(await p.textContent('#main')).includes('IN THE SITE');
await p.setViewportSize({width:390,height:800});await p.evaluate(()=>{U.gt='g3';nav('gr')});out.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
await p.waitForTimeout(400);await p.screenshot({path:'g3_m.png'});
console.log(JSON.stringify(out));console.log('ERRS',errs);await b.close()})();
