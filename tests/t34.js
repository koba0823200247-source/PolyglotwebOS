const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await (await b.newContext({viewport:{width:w,height:900}})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|index.json|Fetch API|Failed to load/.test(m.text()))er.push(m.text())});
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(400);
const nav=await p.evaluate(()=>navHTML().replace(/<[^>]+>/g,'|').replace(/\|+/g,'|'));
ok(!/Workspace|Video Hub|AI Lab|Audio Lab|Visual Lab|Research Library|News lessons/.test(nav),w+' no workspace group: '+nav.slice(0,120));
const exp={de:['audio','learn','yt'],en:['audio','learn','yt'],it:['audio'],zh:['audio'],ko:['audio']};
for(const l of Object.keys(exp)){await p.evaluate(x=>{pg='h_'+x;render()},l);await p.waitForTimeout(100);
 const got=await p.$$eval('[data-a=tool]',e=>e.map(x=>x.dataset.v.split('|')[0]));ok(JSON.stringify(got)===JSON.stringify(exp[l]),w+' '+l+' tools '+got);
 for(const t of exp[l]){await p.evaluate(x=>{pg='h_'+x;render()},l);await p.click(`[data-a=tool][data-v="${t}|${l}"]`);await p.waitForTimeout(120);
  const h1=await p.locator('main h1').first().innerText();const back=await p.locator('main [data-a=go][data-v="h_'+l+'"]').count();
  ok(h1.length>0&&back>=1&&await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' '+l+'/'+t+' opens, back link, no hscroll ('+h1+')');
  if(w===1280)ok(await p.evaluate(x=>navHTML().indexOf('data-p="h_'+x+'"')>=0&&/nav open/.test(navHTML()),l),w+' '+l+'/'+t+' menu stays on language');}}
// language presets
await p.evaluate(()=>{pg='h_en';render()});await p.click('[data-a=tool][data-v="audio|en"]');ok(await p.evaluate(()=>U.al==='en'),w+' audio preset en');
await p.evaluate(()=>{pg='h_ko';render()});await p.click('[data-a=tool][data-v="audio|ko"]');ok(await p.evaluate(()=>U.al==='ko'),w+' audio preset ko');
await p.evaluate(()=>{pg='prog';render()});ok(await p.locator('[data-a=go][data-v=src]').count()===0&&await p.locator('[data-a=go][data-v=lib]').count()===0,w+' sources and library are gone from progress');
const nav2=await p.evaluate(()=>navHTML());ok(!/Visual|Diagrams|My words|Vocabulary Plus|AI lesson|Research/i.test(nav2),w+' removed tools not in menu');
await p.evaluate(()=>{pg='learn';render()});ok(await p.locator('[data-a=nsave],[data-a=vsave]').count()===0,w+' no save-word buttons');
ok(er.length===0,w+' no errors '+er.slice(0,2));
await p.evaluate(()=>{pg='h_de';render()});await p.waitForTimeout(800);await p.screenshot({path:`/home/claude/proposal/hub34_${w}.png`,fullPage:w===390});}
await b.close();console.log('FAIL count',fail)})()
