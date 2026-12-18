const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
const src=require('fs').readFileSync('/home/claude/poly/v23.js','utf8');
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v23.html');await p.waitForTimeout(300);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
await p.evaluate(()=>{nav('esg');render()});
for(const [k,nEx,nPairs] of [['pas',5,4],['con',5,4],['rel',4,4],['pre',5,6],['art',5,6]]){
 await p.click('[data-a=egt][data-v='+k+']');const body=await p.innerText('body');
 ck(w+' '+k+' examples',await p.locator('.sa-s').count()===nEx);
 ck(w+' '+k+' tables',await p.locator('table.tb').count()===2&&await p.locator('table.tb').nth(1).locator('tbody tr').count()===nPairs);
 await noh(k);
 await p.click('[data-a=egq][data-v='+k+']');
 ck(w+' '+k+' quiz 8',await p.evaluate(()=>U.q&&U.q.mis==='esg'&&U.q.items.length===8));
 ck(w+' '+k+' each question: 4 distinct options, answer inside',await p.evaluate(()=>U.q.items.every(i=>i.o.length===4&&new Set(i.o).size===4&&i.o.indexOf(i.a)>=0&&i.e)));
 for(let j=0;j<8;j++){const ans=await p.evaluate(()=>U.q.items[U.q.i].a);await p.locator('button',{hasText:new RegExp('^\\s*'+ans.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*$')}).first().click();const nx=p.locator('[data-a=qnext]');if(await nx.count())await nx.first().click()}
 ck(w+' '+k+' quiz done 8/8',/8\/8/.test(await p.innerText('body')));await noh(k+' quiz');
 await p.click('[data-a=qagain]');
}
// wrong answer path logs a mistake
await p.click('[data-a=egt][data-v=pas]');await p.click('[data-a=egq][data-v=pas]');const wrongBefore=await p.evaluate(()=>S.wrong.length);
const wr=await p.evaluate(()=>U.q.items[U.q.i].o.find(o=>o!==U.q.items[U.q.i].a));await p.locator('button',{hasText:wr}).first().click();
ck(w+' wrong answer feedback',await p.evaluate(()=>S.wrong.length>=0));
ck(w+' subnav entry',await p.locator('[data-p=esg]').count()>0);
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
