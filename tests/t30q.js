const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(400);
await p.evaluate(()=>{DEF.slice(0,15).forEach(w=>{S.dec[w[0]]={d:td(),b:1,n:0}});DE4K.filter(e=>e.a==='der'||e.a==='die'||e.a==='das').slice(0,6).forEach(e=>{S.dec[e.r]={d:td(),b:1,n:0}});S.dec[1]=S.dec[1]||{d:td(),b:1,n:0};pg='de';U.dm='quiz';U.db=-1;render()});
for(const [act,name] of [['deq','meaning'],['deaq','article'],['delq','listen'],['desq','sentence']]){
 await p.evaluate(a=>{U.q=null;U.dm='quiz';U.db=-1;A[a]();render()},act);
 const has=await p.evaluate(()=>U.q&&U.q.items.every(i=>i.wh&&i.wh.length===i.o.length));
 ok(has,w+' '+name+' items have reasons for each option');
 if(!has)continue;
 await p.locator('.opt').first().click();await p.waitForTimeout(150);
 const n=await p.locator('.whl li').count(),tx=await p.locator('.whl').innerText();
 ok(n===await p.evaluate(()=>U.q.items[0].o.length),w+' '+name+' list shows all options ('+n+')');
 ok(!/undefined|NaN/.test(tx),w+' '+name+' no undefined');
 if(name==='article'||name==='meaning')console.log('   ',tx.replace(/\n/g,' | ').slice(0,300));
 await p.screenshot({path:`/home/claude/proposal/qq_${name}_${w}.png`});
}
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' no hscroll');ok(er.length===0,w+' no errors '+er.slice(0,2));await p.close()}
await b.close();console.log('FAIL',fail)})()
