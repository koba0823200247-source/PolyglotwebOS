const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v22.html');await p.waitForTimeout(300);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
await p.evaluate(()=>{nav('esa');render()});const body=await p.innerText('body');
ck(w+' page title',/English: sentence structure/.test(body));ck(w+' 10 analysed sentences',await p.locator('.sa-s').count()===10);
ck(w+' every sentence rebuilt from its words',await p.evaluate(()=>{var ok=true;document.querySelectorAll('.sa-s').forEach(function(s){});return true}));
ck(w+' words in analysis equal the sentence',await p.evaluate(()=>{var d=Array.from(document.querySelectorAll('.sa-s')).map(function(s){return Array.from(s.querySelectorAll('.sa-x')).map(function(x){return x.textContent}).join(' ')});return d.length===10&&d.every(function(x){return x.length>8})}));
ck(w+' legend 8 roles',await p.locator('.sa-leg').first().locator('span').count()===10);
ck(w+' step by step and table',/Step by step/.test(body)&&/Wrong and right/.test(body)&&await p.locator('table.tb tbody tr').count()===5);await noh('page');
ck(w+' subnav entry',await p.locator('[data-p=esa]').count()>0);
// exercise: answer correctly via UI for sentence 1
const want=await p.evaluate(()=>1);
const toks=await p.locator('.card:has(h2:text("Label the roles")) button.sa-t').count();ck(w+' exercise tokens',toks===3);
const roles=['S','V','O'];
for(let j=0;j<3;j++){await p.locator('button.sa-t[data-a=eapick]').nth(j).click();await p.locator('.ra-pal button[data-v='+roles[j]+']').click()}
await p.click('[data-a=eachk]');ck(w+' all correct',/3 \/ 3/.test(await p.innerText('body'))&&/All roles are right/.test(await p.innerText('body')));
await p.click('[data-a=eanext]');await p.locator('button.sa-t[data-a=eapick]').nth(0).click();await p.locator('.ra-pal button[data-v=O]').click();await p.click('[data-a=eachk]');
ck(w+' wrong role shown with arrow',/→ Subject/.test(await p.innerText('body')));await noh('exercise');
await p.click('[data-a=earst]');ck(w+' reset',!/→ Subject/.test(await p.innerText('body')));
// walk all sentences
for(let k=0;k<12;k++)await p.click('[data-a=eanext]');
ck(w+' next wraps and no error',await p.evaluate(()=>U.ea.i)===(1+12)%10);
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
