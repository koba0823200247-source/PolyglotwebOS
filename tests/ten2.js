const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const out={};
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html');
out.counts=await p.evaluate(()=>[1,2,3,4,5,6,7,8,9].map(m=>BZX[m].length));
out.total=await p.evaluate(()=>DK.en.length);
out.bad=await p.evaluate(()=>{const r=[];for(let m=1;m<=9;m++){const s=new Set();BZX[m].forEach((t,i)=>{if(t.length!==6)r.push(m+'#'+i+' len '+t.length);if(s.has(t[0].toLowerCase()))r.push(m+' dup '+t[0]);s.add(t[0].toLowerCase());if(t.some(x=>!x||!String(x).trim()))r.push(m+'#'+i+' empty');if(!/[ぁ-んァ-ヶ一-龥]/.test(t[2])&&t[0]!=="API")r.push(m+'#'+i+' jp? '+t[0]);if(!/[ぁ-んァ-ヶ一-龥]/.test(t[5]))r.push(m+'#'+i+' exjp '+t[0])})}return r});
out.gapPool=await p.evaluate(()=>[1,2,3,4,5,6,7,8,9].map(m=>BZX[m].filter(t=>bzRe(t).test(t[4])).length));
out.noEx=await p.evaluate(()=>{const r=[];for(let m=1;m<=9;m++)BZX[m].forEach(t=>{if(!bzRe(t).test(t[4]))r.push(m+':'+t[0])});return r});
for(const m of [2,5,9]){await p.evaluate(m=>{U.bzm=m;U.q=null;TAB.en='cards';nav('bz')},m);let n=0;while(await p.locator('button:has-text("Show answer")').count()){await p.click('button:has-text("Show answer")');await p.click('button:has-text("Got it")');n++;if(n>12)break}out['cards'+m]=n+' '+await p.evaluate(m=>DK.en.filter(c=>c.u===m&&S.sr[c.id]).length,m);
 for(const mode of ['def','gap']){await p.evaluate(()=>{TAB.en='quiz';U.q=null;nav('bz')});await p.click(`[data-a="bzq"][data-v="${mode}"]`);while(await p.evaluate(()=>U.q&&U.q.i<U.q.items.length)){const it=await p.evaluate(()=>U.q.items[U.q.i]);await p.click(`[data-a="qans"][data-v="${it.o.indexOf(it.a)}"]`);await p.click('[data-a="qnext"]')}out['q'+m+mode]=await p.evaluate(()=>U.q.sc+'/'+U.q.items.length)}}
await p.evaluate(()=>nav('h_en'));out.hub=(await p.textContent('#main')).match(/\d+ terms IN THE SITE/g)?.length;
await p.setViewportSize({width:390,height:800});await p.evaluate(()=>{TAB.en='list';U.bzm=7;nav('bz')});out.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
console.log(JSON.stringify(out));console.log('ERRS',errs);await b.close()})();
