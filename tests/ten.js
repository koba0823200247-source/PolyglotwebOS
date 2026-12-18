const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const out={};
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html');
out.terms=await p.evaluate(()=>BZ1.length);out.dupTerms=await p.evaluate(()=>BZ1.length-new Set(BZ1.map(t=>t[0])).size);
out.gapPool=await p.evaluate(()=>BZ1.filter(t=>bzRe(t).test(t[4])).length);
out.noMatch=await p.evaluate(()=>BZ1.filter(t=>!new RegExp(t[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i").test(t[4])).map(t=>t[0]));
await p.evaluate(()=>{TAB.en='list';nav('bz')});out.rows=await p.locator('#main tbody tr').count();
await p.evaluate(()=>nav('h_en'));out.hub=(await p.textContent('#main')).includes('IN THE SITE');
// cards
await p.evaluate(()=>{TAB.en='cards';nav('bz')});let n=0;while(await p.locator('button:has-text("Show answer")').count()){await p.click('button:has-text("Show answer")');await p.click('button:has-text("Got it")');n++;if(n>15)break}
out.cards=n;out.sr=await p.evaluate(()=>Object.keys(S.sr).filter(k=>k.indexOf('en.')===0).length);
// quizzes
for(const mode of ['def','gap']){await p.evaluate(()=>{TAB.en='quiz';U.q=null;nav('bz')});await p.click(`[data-a="bzq"][data-v="${mode}"]`);
 const items=await p.evaluate(()=>U.q.items);out[mode+'_n']=items.length;out[mode+'_blank']=items.every(i=>mode==='def'||i.q.includes('_____'));
 while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){const it=await p.evaluate(()=>U.q.items[U.q.i]);await p.click(`[data-a="qans"][data-v="${it.o.indexOf(it.a)}"]`);await p.click('[data-a="qnext"]')}
 out[mode+'_sc']=await p.evaluate(()=>U.q.sc)}
// review shows en due after a day? simulate next-day
await p.evaluate(()=>{Object.keys(S.sr).forEach(k=>{if(k.indexOf('en.')===0)S.sr[k].d='2000-01-01'});nav('review')});
out.reviewHasEn=(await p.textContent('#main')).match(/English\s*\d+ due/)?.[0];
await p.click('[data-a="goen"]');out.goen=await p.evaluate(()=>pg+'/'+TAB.en);
await p.setViewportSize({width:390,height:800});await p.evaluate(()=>{TAB.en='list';nav('bz')});out.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
await p.waitForTimeout(400);await p.screenshot({path:'bz_m.png'});
console.log(JSON.stringify(out));console.log('ERRS',errs);await b.close()})();
