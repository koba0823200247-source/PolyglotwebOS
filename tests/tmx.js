const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const out={};
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html');
out.empty=await p.evaluate(()=>{nav('review');return document.getElementById('main').innerText.includes('Mistakes to retry: 0')});
await p.evaluate(()=>{U.gt='g3';nav('gr')});await p.click('[data-a="grq3"]');
// answer first 4 wrong (MC) or wrong build, then rest right
let c=0,wrong=0;while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){const it=await p.evaluate(()=>U.q.items[U.q.i]);
 if(it.t==='build'){for(const w of it.ans.split(' ').reverse()){const k=await p.evaluate(w=>{const q=U.q,i=q.items[q.i];const used=(q.pk||[]).map(x=>x[1]);for(let k=0;k<i.w.length;k++)if(i.w[k]===w&&used.indexOf(k)<0)return k;return -1},w);await p.click(`[data-a="bpk"][data-v="${k}"]`)}await p.click('[data-a="bchk2"]');wrong++}
 else if(c<3){await p.click(`[data-a="qans"][data-v="${it.o.findIndex(o=>o!==it.a)}"]`);wrong++}
 else await p.click(`[data-a="qans"][data-v="${it.o.indexOf(it.a)}"]`);
 await p.click('[data-a="qnext"]');c++}
out.wrongGiven=wrong;out.mx=await p.evaluate(()=>mxList().length);
out.navCount=await p.evaluate(()=>document.querySelector('[data-p="review"] .nr')?.innerText);
await p.evaluate(()=>nav('review'));out.card=await p.locator('#main h2').first().innerText();
await p.click('[data-a="mxgo"][data-v="de"]');out.n=await p.evaluate(()=>U.q.items.length);
while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){const it=await p.evaluate(()=>U.q.items[U.q.i]);
 if(it.t==='build'){for(const w of it.ans.split(' ')){const k=await p.evaluate(w=>{const q=U.q,i=q.items[q.i];const used=(q.pk||[]).map(x=>x[1]);for(let k=0;k<i.w.length;k++)if(i.w[k]===w&&used.indexOf(k)<0)return k;return -1},w);await p.click(`[data-a="bpk"][data-v="${k}"]`)}await p.click('[data-a="bchk2"]')}
 else await p.click(`[data-a="qans"][data-v="${it.o.indexOf(it.a)}"]`);
 await p.click('[data-a="qnext"]')}
out.score=await p.evaluate(()=>U.q.sc);out.mxAfter=await p.evaluate(()=>mxList().length);
await p.click('[data-a="qagain"]');out.back=await p.locator('#main h1').innerText();
await p.reload();out.persist=await p.evaluate(()=>mxList().length);
console.log(JSON.stringify(out));console.log('ERRS',errs);await b.close()})();
