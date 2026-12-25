const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const ctx=await b.newContext({viewport:{width:w,height:900},colorScheme:w===1280?'dark':'light'});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|index.json|Fetch API|Failed to load resource/.test(m.text()))er.push(m.text())});
 await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(400);
 await p.evaluate(()=>{S.dk={read:{},tp:{},day:{},wrong:[],ex:[],cur:null};nav('dk')});await p.waitForTimeout(200);
 ok(await p.locator('.cmt[data-a=dkopen]').count()===32,w+' 32 topic tiles');
 ok(/next topic/i.test(await p.locator('main').innerText()),w+' next topic card');
 // via real clicks from Today -> sidebar/tab
 await p.evaluate(()=>nav('home'));
 // open topic
 await p.click('[data-a=dkopen][data-v="2.2"]').catch(async()=>{await p.evaluate(()=>nav('dk'));await p.click('[data-a=dkopen][data-v="2.2"]')});
 ok(/2\.2 Dativ/.test(await p.locator('h1').innerText()),w+' topic page');
 ok(/Example/.test(await p.locator('main').innerText()),w+' idea layer has example');
 await p.click('[data-a=dkl][data-v=t]');ok(/Dativ masculine and neuter/.test(await p.locator('main').innerText()),w+' theory layer');
 await p.click('[data-a=dkl][data-v=p]');await p.click('[data-a=dkstart][data-v="2.2|2|5"]');
 ok(await p.locator('.dkq .opt').count()>=2,w+' question shown');
 // answer wrong deliberately via reading q
 for(let i=0;i<5;i++){
  const info=await p.evaluate(()=>{const r=U.dkr,sp=r.specs[r.i],q=DKC.gen(sp[0],sp[1],sp[2]);return {k:q.k,a:q.a,o:q.o}});
  if(info.k==='mc'){const idx=i%2===0?info.o.indexOf(info.a):(info.o.indexOf(info.a)+1)%info.o.length;await p.locator('.dkq .opt').nth(idx).click()}
  else if(info.k==='tf'){await p.locator('.dkq .opt').nth(i%2===0?(info.a?0:1):(info.a?1:0)).click()}
  else {await p.fill('#dkin',i%2===0?info.a[0]:'zzz');await p.click('[data-a=dkans]')}
  const rs=await p.locator('main').innerText();ok(/Correct\.|Not correct\./.test(rs),w+' feedback q'+i);
  if(info.k==='mc')ok(await p.locator('.whl li').count()===info.o.length,w+' reasons list for all options q'+i);
  await p.click('[data-a=dknext]');}
 ok(/of 5 correct/.test(await p.locator('main').innerText()),w+' summary');
 const st=await p.evaluate(()=>({a:S.dk.tp['2.2'].a,w:S.dk.wrong.length,day:S.dk.day[td()][0],min:S.log[td()].min}));
 ok(st.a===5&&st.day===5&&st.min>0,w+' stats recorded '+JSON.stringify(st));
 ok(st.w===2,w+' wrong list '+st.w);
 await p.click('[data-a=dkretry]');ok(await p.evaluate(()=>U.dkr.specs.length)===2,w+' retry mistakes');
 await p.evaluate(()=>{U.dkr=null;render()});
 await p.click('[data-a=dkread][data-v="2.2"]');ok(await p.evaluate(()=>!!S.dk.read['2.2']),w+' mark completed');
 // practice page
 await p.click('[data-a=go][data-v=dkp]');ok(/Practice/.test(await p.locator('h1').innerText()),w+' practice page via tab');
 await p.selectOption('#dkch','4');await p.selectOption('#dklv','3');await p.selectOption('#dkn','5');await p.click('[data-a=dkgo]');
 console.log(JSON.stringify(await p.evaluate(()=>U.dkr&&U.dkr.specs)));ok(await p.evaluate(()=>U.dkr&&U.dkr.specs.length===5&&U.dkr.specs.every(s=>s[0].startsWith('4.')&&s[1]===3)),w+' filters applied');
 await p.keyboard.press('1');ok(/Correct\.|Not correct\./.test(await p.locator('main').innerText()),w+' key 1 answers');
 await p.evaluate(()=>{U.dkr=null});
 // exam
 await p.click('[data-a=go][data-v=dkx]');await p.selectOption('#dkxn','10');await p.click('[data-a=dkxstart]');
 ok(await p.evaluate(()=>S.dk.cur&&S.dk.cur.specs.length===10&&S.dk.cur.lim===900),w+' exam started');
 ok(/time left/i.test(await p.locator('main').innerText()),w+' timer shown');
 if(await p.locator('.dkq .opt').count())await p.locator('.dkq .opt').first().click();else await p.fill('#dkin','der');await p.click('[data-a=dkxgo][data-v="1"].btn');
 await p.reload();await p.waitForTimeout(400);await p.evaluate(()=>{pg='dkx';render()});
 ok(await p.evaluate(()=>S.dk.cur&&S.dk.cur.i===1&&S.dk.cur.a[0]!==undefined),w+' exam survives reload');
 ok(/Question 2 of 10/.test(await p.locator('main').innerText()),w+' resumes at question 2');
 await p.click('[data-a=dkxfin][data-v=""]');ok(/not answered/i.test(await p.locator('main').innerText()),w+' warns about unanswered');
 await p.click('[data-a=dkxfin][data-v="1"]');
 ok(/\d+ of 10 correct/.test(await p.locator('h1').innerText()),w+' exam result');
 ok(await p.locator('.dksol').count()===10,w+' 10 solutions');
 await p.locator('.dksol summary').first().click();ok(await p.locator('.dksol[open] .whl li, .dksol[open] p').count()>0,w+' solution opens with reasons');
 ok(await p.evaluate(()=>S.dk.ex.length===1&&!S.dk.cur),w+' exam stored');
 // expiry
 await p.evaluate(()=>{U.dkres=null;S.dk.cur={specs:[['1.2',2,5],['1.2',2,6]],a:{0:'der'},t0:Date.now()-2000000,lim:900,i:0,c:'0'};pg='dkx';render()});
 ok(/of 2 correct/.test(await p.locator('h1').innerText()),w+' expired exam is finished');
 // notes + reset
 await p.click('[data-a=go][data-v=dkn]');ok(/not covered/i.test(await p.locator('main').innerText()),w+' notes page');
 await p.click('[data-a=dkreset][data-v=ask]');ok(/really remove/i.test(await p.locator('main').innerText()),w+' reset asks');
 await p.click('[data-a=dkreset][data-v="1"]');ok(await p.evaluate(()=>Object.keys(S.dk.tp).length===0&&S.dk.ex.length===0),w+' reset clears');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' no hscroll');
 if(w===1280)ok(await p.locator('aside').innerText().then(x=>/German course/.test(x)),w+' nav entry');
 ok(er.length===0,w+' no errors '+er.slice(0,3));
 await p.evaluate(()=>{S.dk.tp['2.2']={a:12,ok:3,l:[0,0,1,0,0,1,0,0,0,1]};S.dk.tp['1.2']={a:12,ok:12,l:[1,1,1,1,1,1,1,1,1,1]};S.dk.read['1.1']=1;S.dk.day[td()]=[8,6];S.dk.day[td(1)]=[12,9];nav('dk')});
 await p.screenshot({path:`/home/claude/proposal/dk_${w}.png`,fullPage:true});
 await ctx.close()}
await b.close();console.log('FAIL count',fail)})()
