const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();
async function fresh(w){const ctx=await b.newContext({viewport:{width:w||1280,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(700);p.errs=errs;return p}
let p=await fresh();
const N=await p.evaluate(()=>LTK.reg().length);ok(N>=60,'registry has lessons: '+N);
ok(await p.evaluate(()=>{const ids=LTK.reg().map(x=>x.id);return new Set(ids).size===ids.length}),'lesson ids unique');
ok(await p.evaluate(()=>LTK.reg().every(x=>x.t&&x.l&&x.o&&x.o[1]!==undefined)),'every lesson has title, language and open target');
ok(await p.evaluate(()=>!LTK.reg().some(x=>/core$|news$|video$/.test(x.id))),'tools are not listed as lessons');
// menu and Today (empty state)
ok(await p.evaluate(()=>/data-p="les"/.test(navHTML())),'menu has Lessons');
await p.evaluate(()=>{pg='home';render()});await p.waitForTimeout(300);
ok(/Track your lessons/.test(await p.innerText('main, #main, body')),'Today empty state');
// lessons page, record
await p.evaluate(()=>{pg='les';render()});await p.waitForTimeout(500);
await p.click('button[data-a=lsv][data-v=all]');
ok((await p.$$('.les-r')).length===N,'All view lists every lesson');
await p.click('.les-r [data-a=lsask]');ok(await p.isVisible('[data-a=lsrec][data-v$="|1"]'),'grade buttons appear');
await p.click('[data-a=lsrec][data-v$="|1"]');
const id0=await p.evaluate(()=>Object.keys(S.lt)[0]);let e=await p.evaluate(()=>S.lt[Object.keys(S.lt)[0]]);
ok(e.n===1&&e.s===0,'first OK: count 1, step 0');
const today=await p.evaluate(()=>td(0)),tom=await p.evaluate(()=>td(-1));
ok(e.last===today&&e.due===tom,'first OK: due tomorrow ('+e.due+')');
ok(/session 1 recorded/.test(await p.innerText('.les-msg')),'confirmation message');
// early study: count up, date stays
await p.evaluate(id=>LTK.rec(id,1),id0);e=await p.evaluate(id=>S.lt[id],id0);
ok(e.n===2&&e.s===0&&e.due===tom,'studied early: count 2, date unchanged');
// simulate due and walk the ladder
const walk=await p.evaluate(id=>{const o=[];for(let i=0;i<9;i++){const e=S.lt[id];e.due=td(1);LTK.rec(id,1);const x=S.lt[id];o.push(Math.round((new Date(x.due)-new Date(x.last))/864e5))}return o},id0);
ok(JSON.stringify(walk)==='[3,7,14,30,60,120,120,120,120]','OK ladder 3,7,14,30,60,120 then capped: '+walk);
const hard=await p.evaluate(id=>{const e=S.lt[id];e.due=td(1);LTK.rec(id,0);const x=S.lt[id];return[x.s,Math.round((new Date(x.due)-new Date(x.last))/864e5)]},id0);
ok(hard[0]===5&&hard[1]===60,'Hard goes one step back (60 d): '+hard);
const easy=await p.evaluate(id=>{const e=S.lt[id];e.due=td(1);LTK.rec(id,2);const x=S.lt[id];return[x.s,Math.round((new Date(x.due)-new Date(x.last))/864e5)]},id0);
ok(easy[0]===6&&easy[1]===120,'Easy goes two steps (capped 120 d): '+easy);
// undo
await p.evaluate(id=>{S.lt[id].due=td(1)},id0);
const before=await p.evaluate(id=>{const e=S.lt[id];return JSON.stringify([e.n,e.s,e.due,e.last,e.h.length])},id0);
await p.evaluate(id=>LTK.rec(id,1),id0);
ok(await p.evaluate(id=>JSON.stringify([S.lt[id].n,S.lt[id].s,S.lt[id].due,S.lt[id].last,S.lt[id].h.length]),id0)!==before,'record changed the state');
await p.evaluate(id=>LTK.undo(id),id0);
ok(await p.evaluate(id=>{const e=S.lt[id];return JSON.stringify([e.n,e.s,e.due,e.last,e.h.length])},id0)===before,'undo restores count, step, dates and history');
// fresh lesson: easy first = 3 days; hard first = 1 day
const f=await p.evaluate(()=>{const ids=LTK.reg().map(x=>x.id);LTK.rec(ids[5],2);LTK.rec(ids[6],0);const d=i=>{const x=S.lt[ids[i]];return Math.round((new Date(x.due)-new Date(x.last))/864e5)};return[d(5),d(6)]});
ok(f[0]===3&&f[1]===1,'first session: Easy 3 d, Hard 1 d: '+f);
// undo of first session removes the record
await p.evaluate(()=>{const ids=LTK.reg().map(x=>x.id);LTK.rec(ids[9],1);LTK.undo(ids[9])});
ok(await p.evaluate(()=>{const ids=LTK.reg().map(x=>x.id);return!S.lt[ids[9]]}),'undo of a first session removes the record');
// due list, Today card, menu badge
await p.evaluate(()=>{const ids=LTK.reg().map(x=>x.id);[1,2,3,4].forEach((k,i)=>{S.lt[ids[10+i]]={n:i+1,s:2,last:td(8),due:td(i),h:[td(8)]}});save()});
const nd=await p.evaluate(()=>LTK.due());ok(nd>=4,'due count '+nd);
await p.evaluate(()=>{pg='home';render()});await p.waitForTimeout(300);
const home=await p.innerText('body');ok(/Lessons to review/.test(home)&&/\d+ due/.test(home),'Today shows lessons to review');
ok((await p.$$('.les-r')).length===3,'Today shows at most 3 lessons');
ok(await p.evaluate(()=>{const m=document.querySelector('button[data-p=les] .nr');return m&&+m.textContent===LTK.due()}),'menu badge equals due count');
await p.evaluate(()=>{pg='review';render()});await p.waitForTimeout(300);
ok(/Lessons/.test(await p.innerText('body'))&&await p.isVisible('button[data-a=lsopen]'),'Review page links to lessons');
await p.click('button[data-a=lsopen]');await p.waitForTimeout(300);
ok(await p.evaluate(()=>pg==='les'&&U.lsv==='due'),'link opens Due tab');
// due tab order: most overdue first
ok(await p.evaluate(()=>{const want=LTK.dueRows().map(r=>r.x.t),got=[...document.querySelectorAll('.les-r .sp > b')].map(b=>b.textContent);const d=LTK.dueRows();for(let i=1;i<d.length;i++)if(d[i-1].s.d>d[i].s.d)return false;return JSON.stringify(want)===JSON.stringify(got)}),'due tab is sorted, most overdue first, and matches the screen');
// language filter
await p.click('button[data-a=lsl][data-v=de]');ok(await p.evaluate(()=>[...document.querySelectorAll('.les-r .dotc')].every(i=>i.style.background.length>0)),'filter renders');
// German topic read hook
await p.evaluate(()=>{U.dkt='1.1';pg='dkt';render()});await p.waitForTimeout(300);
ok(/Lesson tracker/.test(await p.innerText('body')),'German topic page has tracker strip');
await p.evaluate(()=>{const d=S.dk;if(d&&d.read)delete d.read['1.2'];A.dkread('1.2');});
ok(await p.evaluate(()=>!!S.lt['dk.1.2']&&S.lt['dk.1.2'].n===1),'marking a topic read records a session');
await p.evaluate(()=>{A.dkread('1.2');A.dkread('1.2')});
ok(await p.evaluate(()=>S.lt['dk.1.2'].n===1),'toggle read again the same day does not double count');
// persistence
await p.evaluate(()=>save());const keep=await p.evaluate(()=>JSON.stringify(S.lt));await p.reload();await p.waitForTimeout(700);
ok(await p.evaluate(()=>JSON.stringify(S.lt))===keep,'records survive reload');
ok(await p.evaluate(()=>JSON.parse(bkMake()).data.lt!==undefined),'backup contains lesson records');
// clear
await p.evaluate(()=>{pg='les';render()});await p.click('button[data-a=lsclr][data-v=ask]');await p.click('button[data-a=lsclr][data-v="1"]');
ok(await p.evaluate(()=>Object.keys(S.lt).length===0),'clear removes all records');
ok(p.errs.length===0,'no page errors '+p.errs.join('|'));
// layout
for(const w of [1280,390]){const q=await fresh(w);await q.evaluate(()=>{const ids=LTK.reg().map(x=>x.id);[0,1,2].forEach((k,i)=>{S.lt[ids[k]]={n:i+2,s:2,last:td(9),due:td(i),h:[td(9)]}});save();pg='les';U.lsv='all';U.lsa=LTK.reg()[0].id;render()});await q.waitForTimeout(900);
 ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal scroll at '+w+' (scrollWidth '+await q.evaluate(()=>document.documentElement.scrollWidth)+')');
 await q.screenshot({path:'g36_'+w+'.png'});
 await q.evaluate(()=>{U.lsv='due';U.lsa=null;render()});await q.waitForTimeout(500);await q.screenshot({path:'g36d_'+w+'.png'});
 await q.evaluate(()=>{pg='home';render()});await q.waitForTimeout(800);await q.screenshot({path:'g36h_'+w+'.png'});
 ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Today no horizontal scroll at '+w)}
await b.close();console.log('FAIL count',fail)})()
