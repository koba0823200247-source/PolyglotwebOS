const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await (await b.newContext({viewport:{width:w,height:900}})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(700);
const ranks=await p.evaluate(()=>Object.keys(DEEP).map(Number));
ok(ranks.length>=50,w+' deep entries '+ranks.length);
// highlight check: every example contains the headword highlighted
const miss=await p.evaluate(()=>{const o=[];Object.keys(DEEP).forEach(r=>{const e=DE25.DM[r];DEEP[r].x.forEach((x,i)=>{const h=window.__sent?__sent(e,x,r+'-t'+i):GX(x[0],e,r+'-t'+i);if(h.indexOf('<mark')<0)o.push(r+':'+e.w+':'+i)})});return o});
ok(miss.length===0,w+' headword highlighted in every example '+miss.join(' '));
await p.evaluate(()=>{U.dm='list';U.dopen=3;pg='de';render()});await p.waitForTimeout(500);
let t=await p.innerText('main');
ok(/example/i.test(t)&&!/使い分け/.test(t),w+' layer 1 hides the deep sections');
ok(await p.locator('.dst').count()===0,w+' no unrelated helper pictures');
const lenClosed=t.length;
await p.click('[data-a=dpo]');await p.waitForTimeout(300);t=await p.innerText('main');
ok(/使い分け/.test(t)&&/覚え方/.test(t)&&/よく一緒に使う形/.test(t)&&/ふつう/.test(t)&&/長い/.test(t),w+' layer 2 shows all sections');
ok((await p.locator('.dpsec .dex').count())===2,w+' two longer examples under the first');
await p.click('[data-a=dpo]');await p.waitForTimeout(200);ok(!/使い分け/.test(await p.innerText('main')),w+' toggle closes');
await p.click('[data-a=dpo]');await p.click('[data-a=dnav][data-v="1"]');await p.waitForTimeout(300);
ok(!/使い分け/.test(await p.innerText('main')),w+' next word opens closed');
// words without deep data keep the old page
await p.evaluate(()=>{U.dopen=4000;render()});await p.waitForTimeout(300);ok(!await p.locator('[data-a=dpo]').count()&&/example sentences/i.test(await p.innerText('main')),w+' other words keep the old page');
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' no hscroll');
await p.evaluate(()=>{U.dopen=45;U.dpo=45;render()});await p.waitForTimeout(500);await p.screenshot({path:'g38_'+w+'.png',fullPage:true});
ok(er.length===0,w+' no errors '+er);}
await b.close();console.log('FAIL count',fail)})()
