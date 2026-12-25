const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else console.log('ok',m)};
for(const [w,h] of [[1280,900],[390,800]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(300);
await p.evaluate(()=>{pg='de';render()});await p.click('[data-a="dmode"][data-v="read"]');await p.waitForTimeout(200);
ck(await p.locator('.vcard').count()===2,w+' video card in Reading');
const chips=await p.locator('.vchip').count();ck(chips>5,w+' chips '+chips);
const href=await p.locator('.vchip a.vlk').first().getAttribute('href');ck(/^https:\/\/youtu\.be\/N6nCMvY7br0\?t=\d+$/.test(href),w+' link '+href);
await p.screenshot({path:`/home/claude/poly/g29_${w}.png`});
await p.locator('.vchip .btn').first().click();await p.waitForTimeout(150);
ck(/in videos/i.test(await p.innerText('body')),w+' word detail shows In videos');
await p.click('[data-a="dclose"]');await p.waitForTimeout(150);ck(await p.locator('.vcard').count()===2,w+' back to Reading');
ck(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' no hscroll');
ck(errs.length===0,w+' no errors '+errs.join());await p.close()}
console.log('bad',bad);await b.close()})()
