const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await (await b.newContext({viewport:{width:w,height:900}})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(400);
for(const l of ['de','en','it','zh','ko']){await p.evaluate(x=>{pg='h_'+x;render()},l);
 const t=await p.locator('main').innerText();
 ok(/next step/i.test(t)&&/course map/i.test(t),w+' '+l+' hub has next step and map');
 const n=await p.locator('.cmt:not([data-a=tool])').count();const tot=await p.evaluate(x=>ROAD[x].reduce((a,s)=>a+s[2].length,0),l);
 ok(n===tot,w+' '+l+' tiles '+n+'/'+tot);
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' '+l+' no hscroll');
 ok(/Sources checked/.test(t)&&await p.locator('details.dksol').count()===1,w+' '+l+' checklist details + sources kept');}
// interaction: mark planned tile done in en
const pl=await p.evaluate(()=>LGS.filter(x=>ROAD[x].some(s=>s[2].some(i=>!i[3]&&!S.rm[i[0]])))[0]);console.log('planned in',pl);await p.evaluate(x=>{pg='h_'+x;render()},pl);
const tile=p.locator('.cmt.plan').first();const before=await p.evaluate(()=>Object.keys(S.rm).length);await tile.click();
ok(await p.evaluate(()=>Object.keys(S.rm).length)===before+1,w+' tile marks done');
ok(await p.locator('.cmt.done').count()>=1,w+' done state shown');
await p.click('.cmt.ready >> nth=0').catch(()=>{});
ok(er.length===0,w+' no errors '+er.slice(0,2));
await p.evaluate(()=>{pg='h_en';render()});await p.screenshot({path:`/home/claude/proposal/hub_en_${w}.png`,fullPage:false});
}
await b.close();console.log('FAIL count',fail)})()
