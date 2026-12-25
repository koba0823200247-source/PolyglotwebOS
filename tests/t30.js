const {chromium}=require('playwright');
let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
const lum=c=>{const a=c.match(/\d+(\.\d+)?/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
(async()=>{const b=await chromium.launch();
for(const [w,cs] of [[1280,'dark'],[390,'light']]){
 const ctx=await b.newContext({viewport:{width:w,height:900},colorScheme:cs});const p=await ctx.newPage();const er=[];
 p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|index.json|Fetch API|Failed to load resource/.test(m.text()))er.push(m.text())});
 await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(400);
 ok(await p.locator('.cmt').count()>5,w+' course map tiles '+await p.locator('.cmt').count());
 const t=await p.evaluate(()=>{const e=document.querySelector('.cmt .t'),c=getComputedStyle(e),bg=getComputedStyle(e.parentElement).backgroundColor;return {c:c.color,bg,fs:c.fontSize,ff:c.fontFamily}});
 ok(cr(t.c,t.bg)>=7,w+' tile text contrast '+cr(t.c,t.bg).toFixed(1)+' '+t.fs);ok(/Bricolage/.test(t.ff),w+' tile font '+t.ff.slice(0,30));
 const st=await p.evaluate(()=>[...document.querySelectorAll('.cmt .s')].map(e=>cr2(getComputedStyle(e).color,getComputedStyle(e.parentElement).backgroundColor)).reduce((a,b)=>Math.min(a,b),99),).catch(()=>null);
 ok(await p.evaluate(()=>/Bricolage/.test(getComputedStyle(document.querySelector('h1')).fontFamily)),w+' h1 font Bricolage');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' home no hscroll');
 // daily log
 await p.evaluate(()=>{S.log={};S.lm={};S.dl=[];S.dlt=0;save();nav('dlog')});await p.waitForTimeout(200);
 ok(await p.locator('h1').innerText().then(x=>/studied/i.test(x)),w+' dlog page');
 await p.fill('#dl-m','25');await p.selectOption('#dl-l','it');await p.fill('#dl-n','test note');await p.click('#dlform button[type=submit]');
 const s1=await p.evaluate(()=>({t:S.log[td()].min,lm:S.lm[td()].it,n:S.dl.length,st:streak()}));
 ok(s1.t===25&&s1.lm===25&&s1.n===1&&s1.st===1,w+' add entry '+JSON.stringify(s1));
 ok(/Added 25 min/.test(await p.locator('[role=status]').first().innerText()),w+' status text');
 await p.fill('#dl-m','0');await p.click('#dlform button[type=submit]');
 ok(/1 to 600/.test(await p.locator('[role=status]').first().innerText())&&await p.evaluate(()=>S.dl.length)===1,w+' invalid minutes rejected');
 // backdate
 const y=await p.evaluate(()=>td(1));await p.fill('#dl-m','30');await p.fill('#dl-d',y);await p.click('#dlform button[type=submit]');
 const s2=await p.evaluate(y=>({y:S.log[y].min,st:streak()}),y);ok(s2.y===30&&s2.st===2,w+' backdate and streak '+JSON.stringify(s2));
 await p.fill('#dl-d',await p.evaluate(()=>{const d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)}));await p.fill('#dl-m','5');await p.click('#dlform button[type=submit]');
 ok(await p.evaluate(()=>S.dl.length)===2,w+' future date rejected');
 // calendar cell
 ok((await p.locator('.hmc.tdy b').innerText())==='25',w+' today cell shows 25');
 await p.click('.hmc.tdy');ok(await p.locator('.dle li').count()===1,w+' day detail list');
 // remove
 await p.click('.dle li button');ok(await p.evaluate(()=>!S.log[td()]&&S.dl.length===1),w+' remove restores log');
 // reload persistence
 await p.reload();await p.waitForTimeout(300);await p.evaluate(()=>{pg='dlog';render()});
 ok(await p.evaluate(()=>S.dl.length===1&&S.log[td(1)].min===30),w+' persists');
 // timer
 await p.evaluate(()=>{S.dlt=Date.now()-125000;save();render()});await p.waitForTimeout(1200);
 ok(/0?2:0\d/.test(await p.locator('#dltv').innerText()),w+' timer display '+await p.locator('#dltv').innerText());
 await p.click('[data-a=dltgl]');ok(await p.inputValue('#dl-m')==='2'&&await p.evaluate(()=>S.dlt===0),w+' timer stop fills 2 min');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),w+' dlog no hscroll');
 await p.screenshot({path:`/home/claude/proposal/n_dlog_${w}.png`,fullPage:true});
 await p.evaluate(()=>{nav('home')});await p.waitForTimeout(200);await p.screenshot({path:`/home/claude/proposal/n_home_${w}.png`,fullPage:true});
 ok(await p.locator('nav, aside').first().innerText().then(x=>/Daily log/.test(x)&&/Audio Lab/.test(x)),w+' nav has Daily log and keeps other entries');
 ok(er.length===0,w+' no errors '+er.slice(0,3));
 await ctx.close()}
await b.close();console.log('FAIL count',fail)})()
