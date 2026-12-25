const {chromium}=require('playwright');let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');
// simulate old state: claude engine auto-set earlier
await p.evaluate(()=>{const k='polyglot-os-v3';const s=JSON.parse(localStorage.getItem(k)||'{}');s.set=Object.assign(s.set||{},{engine:'claude'});delete s.set.engineChosen;localStorage.setItem(k,JSON.stringify(s))});
await p.reload();await p.waitForTimeout(1200);
ok(await p.evaluate(()=>S.set.engine==='browser'),'old auto-claude state migrated to browser');
// a TTS stub appearing later must not flip it back
await p.evaluate(()=>{TTSNS={speak:()=>Promise.resolve(),stop(){}}});await p.waitForTimeout(1200);
ok(await p.evaluate(()=>S.set.engine==='browser'),'stays browser when Claude voice becomes available');
// explicit choice is kept
await p.evaluate(()=>{A.aeng('claude');save()});await p.reload();await p.waitForTimeout(800);
ok(await p.evaluate(()=>S.set.engine==='claude'&&S.set.engineChosen===1),'explicit Claude choice survives reload');
await p.evaluate(()=>{A.aeng('browser');save()});await p.reload();await p.waitForTimeout(800);
ok(await p.evaluate(()=>S.set.engine==='browser'),'explicit browser choice survives reload');
await b.close();console.log('FAIL count',fail)})()
