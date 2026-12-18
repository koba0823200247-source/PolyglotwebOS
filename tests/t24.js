const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v24.html');await p.waitForTimeout(300);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
for(const k of ['g1','g2','g5']){
 await p.evaluate(k=>{nav('gr');U.gt=k;U.q=null;render()},k);
 ck(w+' '+k+' 6 analysed sentences',await p.locator('.sa-s').count()===6);
 ck(w+' '+k+' words rebuild sentences',await p.evaluate(k=>RSET[k].every(s=>s.g.flatMap(g=>g.w.map(x=>x[0])).join(' ')===s.de),k));
 ck(w+' '+k+' every role key exists',await p.evaluate(k=>RSET[k].every(s=>s.g.every(g=>CL15[g.k]&&g.w.every(x=>!x[1]||R15[x[1]]))),k));
 ck(w+' '+k+' exercise card + practice + rules kept',/Label the roles/.test(await p.innerText('body'))&&/Practice/.test(await p.innerText('body'))&&/Rules and examples/.test(await p.innerText('body')));
 await noh(k);
 // do the exercise correctly for sentence 1
 const roles=await p.evaluate(k=>RSET[k][0].g.flatMap(g=>g.w).map(x=>x[1]||'none'),k);
 for(let j=0;j<roles.length;j++){await p.locator('button.sa-t[data-a=rapick]').nth(j).click();await p.locator('.ra-pal button[data-v='+roles[j]+']').click()}
 await p.click('[data-a=rachk]');ck(w+' '+k+' exercise all correct',/All roles are right/.test(await p.innerText('body')));
 await noh(k+' exercise');
 // practice quiz still starts
 await p.click('[data-a=grqg][data-v='+k+']');ck(w+' '+k+' practice starts',await p.evaluate(k=>U.q&&U.q.mis==='gr.'+k,k));await p.click('[data-a=qagain]');
}
ck(w+' g3/g4 not doubled',await p.evaluate(()=>{U.gt='g3';U.q=null;render();return document.querySelectorAll('.sa-s').length===RSET.g3.length}));
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
