const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__sp=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'Google Deutsch',lang:'de-DE',localService:false}],speak:u=>{window.__sp.push(u.text);setTimeout(()=>u.onend&&u.onend(),20)},cancel(){}},configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t};});
await p.goto('file:///home/claude/poly/polyglot-os-v10.html');await p.waitForTimeout(400);
await p.click('[data-p=vplus]');
const hl=await p.$$eval('.vw',a=>a.length);ck(w+' highlights >=41 '+hl,hl>=41);
await p.click('.vw >> nth=0');ck(w+' entry opens',await p.$('.vdet')!==null);
const rep=await p.innerText('.card:has(h2:text("Coverage report"))');ck(w+' report 41/41',/Found in the text: 41/.test(rep));
await p.fill('#vpw','Die Entscheidung war eine große Herausforderung, aber wir haben eine Lösung gefunden.');await p.click('[data-a=vcheck]');
ck(w+' write check',/3 target words/.test(await p.innerText('body')));
await p.click('[data-a=vall]');await p.waitForTimeout(1500);const sp=await p.evaluate(()=>window.__sp.length);ck(w+' play all speaks '+sp,sp>=3);await p.click('[data-a=vstop]');
await p.click('[data-a=vtab][data-v=list]');await p.click('[data-a=vlist][data-v="6"]');ck(w+' list entry',/Fortschritt/.test(await p.innerText('.vdet')));
await p.click('[data-a=vtab][data-v=practice]');
for(const k of ['vrecall','vcomp']){if(await p.$('[data-a=qagain]'))await p.click('[data-a=qagain]');await p.click('[data-a='+k+']');let n=0;
 for(let i=0;i<12;i++){const q=await p.evaluate(()=>U.q&&U.q.items[U.q.i]);if(!q)break;
  const idx=await p.evaluate(()=>{const it=U.q.items[U.q.i];return it.o.indexOf(it.a)});
  const wrong=(k==='vcomp'&&i===0);const tgt=wrong?(idx+1)%4:idx;
  await p.click('[data-a=qans][data-v="'+tgt+'"]');
  n++;await p.click('[data-a=qnext]')}
 console.log(k,'answered',n,await p.evaluate(()=>U.q&&U.q.sc+'/'+U.q.items.length));}
const mx=await p.evaluate(()=>Object.keys(S.mx).filter(k=>/vplus|Lena|Projekt/.test(JSON.stringify(S.mx[k]))).length);ck(w+' mistake logged '+mx,mx>=1);
await p.click('[data-a=qagain]').catch(()=>{});await p.click('[data-a=vtab][data-v=text]');await p.click('[data-a=vtx][data-v=l]');
const rl=await p.innerText('.card:has(h2:text("Coverage report"))');ck(w+' long report 45/45',/Target words for this text: 45\. Found in the text: 45/.test(rl)&&/Words that could not be placed: none/.test(rl));
ck(w+' long highlights',(await p.$$eval('.vw',a=>a.length))>=60);
const nw=await p.evaluate(()=>vpReport().words);ck(w+' long words '+nw,nw>=600&&nw<=900);
await p.click('[data-a=vtab][data-v=practice]');await p.click('[data-a=vcomp]');
for(let i=0;i<5;i++){const idx=await p.evaluate(()=>{const it=U.q.items[U.q.i];return it.o.indexOf(it.a)});await p.click('[data-a=qans][data-v="'+idx+'"]');await p.click('[data-a=qnext]')}
ck(w+' long comp 5/5',(await p.evaluate(()=>U.q.sc))===5);
await p.click('[data-p=lib]');ck(w+' library',/Research Library/.test(await p.innerText('h1')));
for(const pg of ['vplus','lib']){await p.evaluate(x=>nav(x),pg);await p.waitForTimeout(100);const hs=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);ck(w+' no hscroll '+pg,!hs)}
if(w==390){await p.evaluate(()=>{nav('vplus')});await p.screenshot({path:'v10_m.png'})}else{await p.evaluate(()=>{nav('vplus')});await p.screenshot({path:'v10_d.png'})}
const real=errs.filter(e=>!/font/i.test(e));ck(w+' no errors '+JSON.stringify(real),real.length===0);await c.close()}
console.log('bad',bad);await b.close()})();
