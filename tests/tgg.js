const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const out={};
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html');
const keys=await p.evaluate(()=>Object.keys(GRT));out.keys=keys.join(',');
out.bad=await p.evaluate(()=>{const r=[];Object.keys(GRT).forEach(k=>GRT[k].q.forEach((x,i)=>{if(x[0]==="B")return;const w=x[2].split("|");const all=[x[1]].concat(w);if(new Set(all).size!==all.length)r.push(k+'#'+i+' dup');if(w.length!==3)r.push(k+'#'+i+' n='+w.length);if(!x[3])r.push(k+'#'+i+' noexpl')}));return r});
await p.evaluate(()=>nav('gr'));out.hubRows=await p.locator('[data-a="grt"]').count();
out.res={};
for(const k of keys){
 await p.evaluate(k=>{U.gt=k;U.q=null;nav('gr')},k);
 const h1=await p.locator('#main h1').innerText();
 await p.click(`[data-a="grqg"][data-v="${k}"]`);
 while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){const it=await p.evaluate(()=>U.q.items[U.q.i]);
  if(it.t==='build'){for(const w of it.ans.split(' ')){const kk=await p.evaluate(w=>{const q=U.q,i=q.items[q.i];const u=(q.pk||[]).map(x=>x[1]);for(let j=0;j<i.w.length;j++)if(i.w[j]===w&&u.indexOf(j)<0)return j;return -1},w);await p.click(`[data-a="bpk"][data-v="${kk}"]`)}await p.click('[data-a="bchk2"]')}
  else await p.click(`[data-a="qans"][data-v="${it.o.indexOf(it.a)}"]`);
  await p.click('[data-a="qnext"]')}
 out.res[k]=h1+' '+await p.evaluate(()=>U.q.sc+'/'+U.q.items.length);
}
out.mx=await p.evaluate(()=>mxList().length);
await p.setViewportSize({width:390,height:800});await p.evaluate(()=>{U.q=null;U.gt='g7';nav('gr')});out.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);await p.waitForTimeout(400);await p.screenshot({path:'g7_m.png'});
await p.setViewportSize({width:1280,height:900});await p.evaluate(()=>{U.q=null;U.gt='g7';nav('gr')});await p.waitForTimeout(400);await p.screenshot({path:'g7_d.png',fullPage:true});
console.log(JSON.stringify(out,null,1));console.log('ERRS',errs);await b.close()})();
