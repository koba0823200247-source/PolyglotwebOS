const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else console.log('ok',m)};
for(const [w,h] of [[1280,900],[390,800]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(300);
await p.evaluate(()=>{pg='de';render()});await p.click('[data-a="dmode"][data-v="read"]');await p.waitForTimeout(200);
ck(await p.locator('.dtx').count()===10,w+' 10 texts band 1');
ck(await p.locator('.dtk').count()>=250,w+' >=250 tappable words');
await p.screenshot({path:`/tmp/s27_${w}_read.png`});
await p.locator('.dtk').first().click();await p.waitForTimeout(150);
ck(/EXAMPLE SENTENCES|Example sentences/i.test(await p.innerText('body')),w+' tap opens word');
ck(await p.locator('.dlg').count()===1||await p.locator('[data-a=dpo]').count()===1,w+' longer example shown (or deeper layer offered)');
await p.screenshot({path:`/tmp/s27_${w}_det.png`,fullPage:true});
await p.click('[data-a="dclose"]');await p.waitForTimeout(150);
ck(await p.locator('.dtx').count()===10,w+' back to reading');
ck(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' no hscroll');
await p.click('[data-a="dband"][data-v="14"]');await p.waitForTimeout(150);
ck(!/not written yet/.test(await p.innerText('body'))&&await p.locator('.dtx').count()>0,w+' band 14 has texts');await p.locator('.dtk').first().click();await p.waitForTimeout(150);ck(await p.locator('.dlg').count()===1,w+' band 14 long example');await p.click('[data-a="dclose"]');await p.screenshot({path:`/home/claude/proposal/b14_${w}.png`,fullPage:false});
ck(errs.length===0,w+' no errors '+errs.join(';'));}
console.log('bad',bad);await b.close()})();
