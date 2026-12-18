const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v20.html');await p.waitForTimeout(300);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
await p.evaluate(()=>{nav('sw');render()});ck(w+' empty state',/Nothing saved yet/.test(await p.innerText('body')));
await p.evaluate(()=>{NLs.mat={t:'T',u:'https://www.tagesschau.de/a',l:'de',n:'tagesschau',lvl:'B2',sum:'s',ja:'j',vocab:Array.from({length:6},(_,i)=>({w:'Wort'+i,ja:'語'+i,note:'n'+i})),q:[]};NLs.art={t:'T',u:'https://www.tagesschau.de/a'};NLs.items=[];nav('news');render()});
ck(w+' save buttons',await p.locator('[data-a=nsave]').count()===6);
await p.click('[data-a=nsave][data-v="0"]');ck(w+' one saved',await p.evaluate(()=>S.nw.length===1)&&await p.locator('[data-a=nsave]').count()===5);
for(let i=1;i<5;i++)await p.click('[data-a=nsave]');ck(w+' five saved',await p.evaluate(()=>S.nw.length===5));
ck(w+' persisted',await p.evaluate(()=>JSON.parse(localStorage.getItem(KEY)).nw.length===5));
ck(w+' My words button on news',await p.locator('[data-a=go][data-v=sw]').count()>0);
await p.evaluate(()=>{nav('sw');render()});ck(w+' list',await p.locator('.nl-v').count()===5);await noh('list');
await p.click('[data-a=swq][data-v=de]');ck(w+' quiz started',await p.evaluate(()=>U.q&&U.q.mis==='sw'&&U.q.items.length===5));
for(let k=0;k<5;k++){const ans=await p.evaluate(()=>U.q.items[U.q.i].a);await p.locator('button',{hasText:ans}).first().click();const nx=p.locator('[data-a=qnext]');if(await nx.count())await nx.first().click()}
ck(w+' quiz finished',/progress saved|\/5/.test(await p.innerText('body')));await noh('quiz');await p.evaluate(()=>{U.q=null;render()});
await p.click('[data-a=swdel][data-v="0"]');ck(w+' removed',await p.evaluate(()=>S.nw.length===4));
await p.evaluate(()=>{S.nw=S.nw.slice(0,3);nav('sw');render()});await p.click('[data-a=swq][data-v=de]').catch(()=>{});
ck(w+' no errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
