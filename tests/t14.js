const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v14.html');await p.waitForTimeout(400);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
// --- vocab entries
await p.evaluate(()=>{nav('vplus');U.vt='list';U.vk=null;render()});
const n=await p.evaluate(()=>VP.length);
let nets=0,miss=0,bad2=0;
for(let i=0;i<n;i++){await p.evaluate(i=>{U.vk=i;render()},i);
 const r=await p.evaluate(()=>({net:document.querySelectorAll('.vnw').length,nodes:document.querySelectorAll('.vnw .nw-n').length,miss:document.querySelectorAll('.vmiss').length,co:document.querySelectorAll('.nw-co .nw-n:not(.nw-empty)').length,ex:/of the planned 5 to 10/i.test(document.body.innerText)}));
 if(r.net===1&&r.nodes>0&&r.ex)nets++;if(r.miss===1)miss++;
 const exp=await p.evaluate(i=>VP[i].co.length,i);if(r.co!==exp)bad2++}
ck(w+' network on all '+n+' entries ('+nets+')',nets===n);ck(w+' missing marker on all ('+miss+')',miss===n);ck(w+' collocation node counts match data',bad2===0);
// content correctness for Fortschritt
const fi=await p.evaluate(()=>VP.findIndex(v=>v.w==='Fortschritt'));await p.evaluate(i=>{U.vk=i;render()},fi);
const txt=await p.innerText('.vnw');ck(w+' Fortschritt network has data',/Rückschritt/.test(txt)&&/Entwicklung/.test(txt)&&/Fortschritte machen/.test(txt)&&/verbessern/.test(txt));
ck(w+' Fortschritt illustration',await p.locator('.vill svg').count()===1);
const ei=await p.evaluate(()=>VP.findIndex(v=>v.w==='Rechnung'||v.w==='Lösung'));await p.evaluate(i=>{U.vk=i;render()},ei);ck(w+' non-illustrated word has no svg',await p.locator('.vill').count()===0);
// link opens entry
await p.evaluate(i=>{U.vk=i;render()},fi);const link=p.locator('.vnw button.nw-n').first();ck(w+' has link buttons',await link.count()>0);
const lt=(await link.innerText()).trim();await link.click();const hd=await p.innerText('.vdet h2');ck(w+' link opens entry ('+lt+' -> '+hd+')',hd.toLowerCase().indexOf(lt.replace(/^(der|die|das)\s+/i,'').toLowerCase())>=0);
await noh('vocab');
// old tabs still work
await p.evaluate(()=>{U.vt='text';U.vk=null;render()});ck(w+' text tab renders',/Coverage report/.test(await p.innerText('body')));
// --- skills lab
await p.evaluate(()=>{nav('skl')});await p.waitForTimeout(100);
ck(w+' nav button',await p.locator('button.nav[data-p=skl]').count()===1);
ck(w+' reading map 8 parts',await p.locator('.sk-kid').count()===8);
const total=await p.evaluate(()=>SKR.reduce((a,s)=>a+(s.r[1]-s.r[0]+1),0));ck(w+' parts cover 51 sentences',total===51&&await p.evaluate(()=>SKR[0].r[0]===1&&SKR[7].r[1]===VP_LONG.length&&SKR.every((s,i)=>i===0||s.r[0]===SKR[i-1].r[1]+1)));
for(let i=0;i<8;i++){await p.click('.sk-kid >> nth='+i);const k=await p.locator('.sk-sent').count();const want=await p.evaluate(i=>SKR[i].r[1]-SKR[i].r[0]+1,i);if(k!==want){ck(w+' part '+i+' sentence count',false)}}
ck(w+' all 8 parts show their sentences',true);
const s1=await p.evaluate(()=>[...document.querySelectorAll('.sk-sent span:last-child')].map(e=>e.textContent));ck(w+' last part text equals source',s1[0]===await p.evaluate(()=>VP_LONG[48]));
await noh('reading');
await p.click('[data-a=skt][data-v=conv]');ck(w+' conv flow 5 steps',await p.locator('.sk-st').count()===5);
let l1=await p.locator('.sk-line').count();await p.click('[data-a=skp][data-v=busy]');const t2=await p.innerText('.sk-flow ~ div');ck(w+' busy path shows Mittwoch',/Mittwoch/.test(await p.innerText('body'))&&l1===5);
await p.click('[data-a=skp][data-v=free]');ck(w+' free path shows Dienstag',/Dienstag um 10 Uhr/.test(await p.innerText('body')));
await noh('conv');
await p.click('[data-a=skt][data-v=wr]');ck(w+' writing 4 steps',await p.locator('.sk-wr > div').count()===4);await noh('writing');
// quizzes
for(const [tab,q] of [['conv','conv'],['wr','wr']]){await p.evaluate(t=>{U.sk=t;U.q=null;render()},tab);await p.click('[data-a=skq][data-v='+q+']');
 const info=await p.evaluate(()=>({n:U.q.items.length,mis:U.q.mis,body:document.body.innerText.length}));ck(w+' quiz '+q+' started',info.n===4&&info.mis==='skl');
 // answer all: click correct option by text
 for(let k=0;k<4;k++){const ans=await p.evaluate(()=>U.q.items[U.q.i].a);
  const o=p.locator('button',{hasText:ans}).first();if(await o.count()===0){ck(w+' option visible '+k,false);break}await o.click();
  const nx=p.locator('[data-a=qnext]');if(await nx.count()){await nx.first().click()}else{break}}
 await noh('quiz '+q);
 await p.evaluate(()=>{U.q=null;render()})}
// quiz option sanity: correct answer present once, 4 options, no dup
const sane=await p.evaluate(()=>{var bad=[];['conv','wr'].forEach(k=>SKQ[k].forEach(x=>{var o=x[2].split('|');if(o.length!==3||o.indexOf(x[1])>=0||new Set(o.concat([x[1]])).size!==4)bad.push(x[0])}));return bad});ck(w+' quiz data sane',sane.length===0);
// regression: other pages
for(const pgn of ['home','h_de','h_en','h_it','h_zh','h_ko','review','prog','src','lib','audio','visual','gr']){await p.evaluate(x=>{U.q=null;nav(x)},pgn);await p.waitForTimeout(40);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)){ck(w+' '+pgn+' no hscroll',false)}}
ck(w+' regression pages no hscroll',true);
await p.evaluate(()=>{nav('skl');U.sk='read';render()});await p.screenshot({path:'v14_skl_'+w+'.png',fullPage:false});
await p.evaluate(i=>{nav('vplus');U.vt='list';U.vk=i;render()},fi);await p.locator('.vdet').scrollIntoViewIfNeeded();await p.screenshot({path:'v14_vp_'+w+'.png',fullPage:true});
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));
await c.close()}
console.log('bad',bad);await b.close()})();
