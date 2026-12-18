const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v13.html');await p.waitForTimeout(400);
// create known progress
await p.evaluate(()=>{S.log[td()]={min:12,ok:3,n:4};S.les['x1']=1;S.les['x2']=1;S.sr['a']={d:1};S.mx['m1']=1;S.xp.de=77;S.custom.push({id:'cx',title:'T'});save()});
await p.evaluate(()=>nav('prog'));await p.waitForTimeout(100);
ck(w+' card shown',await p.locator('#bkcard').count()===1);
ck(w+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
await p.click('[data-a=bkmake]');
const out=await p.inputValue('#bkout');const o=JSON.parse(out);
ck(w+' export json',o.app==='polyglot-os'&&o.format===1&&o.data.xp.de===77&&Object.keys(o.data.les).length===2);
ck(w+' last backup shown',/Last backup made on this page:\s*20/.test(await p.innerText('#bkcard')));
// wipe and restore via paste
const before=await p.evaluate(()=>JSON.stringify(S));
await p.evaluate(()=>{localStorage.clear();});
const p2=await c.newPage();p2.setDefaultTimeout(4000);p2.on('pageerror',e=>errs.push(e.message));
await p2.goto('file:///home/claude/poly/polyglot-os-v13.html');await p2.waitForTimeout(300);
ck(w+' fresh page empty',await p2.evaluate(()=>Object.keys(S.les).length===0&&S.xp.de===0));
await p2.evaluate(()=>nav('prog'));
await p2.fill('#bkin',out);await p2.click('[data-a=bkcheck]');
ck(w+' check valid',/This backup is valid/.test(await p2.innerText('#bkcard')));
ck(w+' summary mentions 2 lessons',/2 lessons/.test(await p2.innerText('#bkcard')));
await p2.click('[data-a=bkapply]');
const after=await p2.evaluate(()=>JSON.stringify(S));
const A1=JSON.parse(before),A2=JSON.parse(after);
ck(w+' roundtrip equal',JSON.stringify(A1)===JSON.stringify(A2)||(delete A1.bkd,delete A2.bkd,JSON.stringify(A1)===JSON.stringify(A2)));
ck(w+' persisted to localStorage',await p2.evaluate(()=>JSON.parse(localStorage.getItem(KEY)).xp.de===77));
// undo
await p2.click('[data-a=bkundo]');
ck(w+' undo restores empty',await p2.evaluate(()=>S.xp.de===0&&Object.keys(S.les).length===0));
// bad inputs must not change state
await p2.evaluate(()=>{S.xp.de=5;save()});
const bads={ 'empty':'', 'junk':'hello', 'cut':out.slice(0,200), 'other app':'{"app":"x","format":1,"data":{}}','future format':'{"app":"polyglot-os","format":2,"data":{}}','no data':'{"app":"polyglot-os","format":1}','wrong type':'{"app":"polyglot-os","format":1,"data":{"log":[]}}','array root':'[1,2]','null':'null'};
for(const [n,t] of Object.entries(bads)){await p2.fill('#bkin',t);await p2.click('[data-a=bkcheck]');const tx=await p2.innerText('#bkcard');
 ck(w+' reject '+n,!/This backup is valid/.test(tx)&&(await p2.locator('[data-a=bkapply]').count())===0&&await p2.evaluate(()=>S.xp.de===5));}
// file upload path
fs.writeFileSync('/tmp/bk.json',out);
await p2.setInputFiles('#bkf','/tmp/bk.json');await p2.waitForTimeout(300);
ck(w+' file check valid',/This backup is valid/.test(await p2.innerText('#bkcard')));
await p2.click('[data-a=bkapply]');ck(w+' file restore',await p2.evaluate(()=>S.xp.de===77));
// proto pollution
await p2.fill('#bkin','{"app":"polyglot-os","format":1,"data":{"__proto__":{"polluted":1},"xp":{"de":1}}}').catch(()=>{});
await p2.evaluate(()=>nav('prog'));await p2.fill('#bkin','{"app":"polyglot-os","format":1,"data":{"__proto__":{"polluted":1},"xp":{"de":1}}}');await p2.click('[data-a=bkcheck]');
if(await p2.locator('[data-a=bkapply]').count())await p2.click('[data-a=bkapply]');
ck(w+' no prototype pollution',await p2.evaluate(()=>({}).polluted===undefined));
// other pages still render
for(const pg of ['home','review','audio','visual','vplus','lib','prog']){await p2.evaluate(x=>nav(x),pg);const t=await p2.innerText('#main');ck(w+' page '+pg,t.length>50)}
if(w===390){await p2.evaluate(()=>nav('prog'));await p2.locator('#bkcard').screenshot({path:'v13_m.png'})}
if(w===1280){await p2.evaluate(()=>nav('prog'));await p2.locator('#bkcard').screenshot({path:'v13_d.png'})}
const real=errs.filter(e=>!/font/i.test(e));ck(w+' no errors '+JSON.stringify(real),real.length===0);await c.close()}
console.log('bad',bad);await b.close()})();
