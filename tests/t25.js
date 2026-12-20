const {chromium}=require('playwright');
const FILE=process.argv[2]||'/home/claude/poly/polyglot-os-v25.html';
(async()=>{const b=await chromium.launch();let bad=0;const ck=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
for(const [w,h] of [[1280,900],[390,844]]){
const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'});p.setDefaultTimeout(4000);const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/fonts|ERR_TUNNEL|audio\/index/.test(m.text())&&errs.push(m.text()));
await p.addInitScript(()=>{window.__tts25=[];window.speechSynthesis&&(speechSynthesis.speak=u=>{window.__tts25.push(u.text);setTimeout(()=>u.onend&&u.onend(),10)})});
await p.goto('file://'+FILE+'#de');await p.waitForTimeout(300);
const N=await p.evaluate(()=>DE4K.length);
ck(await p.evaluate(()=>DEF.length)===N,'DEF==DE4K');
// data checks
const dc=await p.evaluate(()=>{const o={noex:[],dup:0,noja:[],bad:[]};const s={};DE4K.forEach(e=>{if(s[e.r])o.dup++;s[e.r]=1;if((e.ex||[]).length<2)o.noex.push(e.r);if(!e.ja)o.noja.push(e.r);(e.ex||[]).forEach(x=>{if(!x[0]||!x[1])o.bad.push(e.r)});});return o});
ck(dc.dup===0&&!dc.noex.length&&!dc.noja.length&&!dc.bad.length,'data '+JSON.stringify(dc).slice(0,200));
ck(await p.locator('.dr').count()===40,'40 rows');
await p.fill('#dqi','frau');await p.waitForTimeout(150);ck(await p.locator('.dr').count()>=1,'search');
await p.click('.dr[data-v="103"]');ck(await p.locator('.dex').count()>=2,'2+ examples');ck(await p.locator('.dex button[data-a="say"]').count()>=2,'example audio buttons');
await p.click('.dex button[data-a="say"]');await p.waitForTimeout(100);ck((await p.evaluate(()=>window.__tts25)).length>0,'tts called');
await p.click('[data-a="dmark"][data-v="103|k"]');ck(await p.evaluate(()=>!!S.dec[103]),'dmark');
await p.click('[data-a="dnav"][data-v="1"]');await p.waitForTimeout(50);ck((await p.locator('.dbig').first().innerText()).length>0,'nav');
await p.click('[data-a="dclose"]');
await p.click('[data-a="dmode"][data-v="cards"]');await p.click('.dcard');await p.click('[data-a="derate"][data-v="k"]');ck(await p.evaluate(()=>Object.keys(S.dec).length)>=2,'card rate');
await p.click('[data-a="dmode"][data-v="rev"]');
await p.click('[data-a="dmode"][data-v="quiz"]');
for(const a of ['deq','delq','deaq','desq']){
 // learn enough words first
 await p.evaluate(()=>{for(let i=1;i<=Math.min(250,DE4K.length);i++)S.dec[i]=S.dec[i]||{b:1,d:td(-1)}});await p.click('[data-a="dmode"][data-v="quiz"]');
 await p.click(`[data-a="${a}"]`);ck(await p.locator('.opt').count()>=3,a+' options');
 for(let i=0;i<10;i++){const o=p.locator('.opt');if(!await o.count())break;await o.first().click();await p.click('[data-a="qnext"]')}
 ck(/\/10/.test(await p.locator('.card.y .big').first().innerText()),a+' finished');
 await p.click('[data-a="qagain"]');
}
await p.evaluate(()=>{S.dec={}});
ck(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no h-scroll '+w);
ck(!errs.length,'errors '+errs.join('|').slice(0,300));
await p.close();}
console.log('bad',bad);await b.close()})()
