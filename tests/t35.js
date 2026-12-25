const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');
await p.evaluate(()=>{const k='polyglot-os-v3';const s=JSON.parse(localStorage.getItem(k)||'{}');s.set=Object.assign(s.set||{},{engine:'browser'});delete s.set.engineChosen;localStorage.setItem(k,JSON.stringify(s))});
await p.reload();await p.waitForTimeout(800);
ok(await p.evaluate(()=>!S.set.engine),'forced browser default from the earlier fix is removed');
await p.evaluate(()=>{TTSNS={speak:()=>Promise.resolve(),stop(){}}});await p.waitForTimeout(1400);
ok(await p.evaluate(()=>S.set.engine==='claude'),'Claude voice becomes the default when available');
await p.evaluate(()=>{A.aeng('browser');save()});await p.reload();await p.waitForTimeout(900);
await p.evaluate(()=>{TTSNS={speak:()=>Promise.resolve(),stop(){}}});await p.waitForTimeout(1400);
ok(await p.evaluate(()=>S.set.engine==='browser'&&S.set.engineChosen===1),'explicit browser choice is kept');
await p.evaluate(()=>{A.aeng('claude');save()});await p.reload();await p.waitForTimeout(800);
ok(await p.evaluate(()=>S.set.engine==='claude'),'explicit Claude choice is kept');
await b.close();console.log('FAIL count',fail)})()
