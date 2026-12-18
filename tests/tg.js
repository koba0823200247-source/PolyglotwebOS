const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const out={};
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html');
await p.evaluate(()=>nav('h_de'));out.hubTag=(await p.textContent('#main')).includes('IN THE SITE');
await p.evaluate(()=>nav('gr'));out.navOn=await p.evaluate(()=>[...document.querySelectorAll('.nav.on')].map(x=>x.innerText.trim()));
out.sections=await p.evaluate(()=>[...document.querySelectorAll('#main h2')].map(x=>x.innerText));
await p.click('[data-a="grq"]');out.n=await p.evaluate(()=>U.q.items.length);
let c=0;while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){
 const it=await p.evaluate(()=>U.q.items[U.q.i]);
 if(it.t==='build'){for(const w of it.ans.split(' ')){const k=await p.evaluate(w=>{const q=U.q,i=q.items[q.i];const used=(q.pk||[]).map(x=>x[1]);for(let k=0;k<i.w.length;k++)if(i.w[k]===w&&used.indexOf(k)<0)return k;return -1},w);await p.click(`[data-a="bpk"][data-v="${k}"]`)}await p.click('[data-a="bchk2"]')}
 else{const k=it.o.indexOf(it.a);await p.click(`[data-a="qans"][data-v="${k}"]`)}
 await p.click('[data-a="qnext"]');c++;if(c>25)break}
out.score=await p.evaluate(()=>U.q.sc);out.answered=c;
out.acc=await p.evaluate(()=>JSON.stringify(S.lg.de));
// wrong answer check
await p.click('[data-a="qagain"]');await p.click('[data-a="grq"]');
const it=await p.evaluate(()=>U.q.items[0]);
if(it.t!=='build'){const k=it.o.findIndex(o=>o!==it.a);await p.click(`[data-a="qans"][data-v="${k}"]`);out.wrongMarked=await p.locator('.opt.bad').count()}
// duplicates / uniqueness of options
out.dupOpts=await p.evaluate(()=>grItems().filter(i=>i.t!=='build'&&new Set(i.o).size!==i.o.length).length);
await p.evaluate(()=>{U.q=null;render()});await p.waitForTimeout(500);await p.screenshot({path:'g_d.png',fullPage:true});
await p.setViewportSize({width:390,height:800});await p.evaluate(()=>render());out.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
console.log(JSON.stringify(out));console.log('ERRS',errs);await b.close()})();
